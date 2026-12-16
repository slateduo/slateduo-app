'use client'

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { useQueryClient } from '@tanstack/react-query'
import { toast } from '@/lib/toast'
import { initOrderAudioUnlock, playEnquiryTune, playNewOrderTune } from '@/lib/sound/orderChime'

interface RealtimeOrdersContextValue {
  unreadOrderCount: number
  clearUnreadOrders: () => void
  soundEnabled: boolean
  toggleSound: () => void
  testOrderTune: () => void
}

const RealtimeOrdersContext = createContext<RealtimeOrdersContextValue>({
  unreadOrderCount: 0,
  clearUnreadOrders: () => {},
  soundEnabled: true,
  toggleSound: () => {},
  testOrderTune: () => {},
})

export function useRealtimeOrders() {
  return useContext(RealtimeOrdersContext)
}

const SOUND_PREF_KEY = 'slateduo_order_sound_enabled'
const lastSeenKey = (uid: string) => `slateduo_orders_last_seen_${uid}`

interface IncomingOrderPayload {
  id: string
  order_number?: string | number | null
  total_amount?: number | string | null
  payment_method?: string | null
  created_at?: string | null
}

export function RealtimeOrdersProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient()
  const router = useRouter()
  const pathname = usePathname()
  const supabase = useMemo(() => createClient(), [])

  const [unreadOrderCount, setUnreadOrderCount] = useState(0)
  const [soundEnabled, setSoundEnabled] = useState(true)

  const userIdRef = useRef<string | null>(null)
  const soundEnabledRef = useRef(true)
  const knownOrderIdsRef = useRef<Set<string>>(new Set())
  const lastPollCursorRef = useRef<string>(new Date().toISOString())
  const isSubscribedRef = useRef(false)

  // Hydrate saved sound preference + register browser audio unlock
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SOUND_PREF_KEY)
      if (saved === 'false') {
        setSoundEnabled(false)
        soundEnabledRef.current = false
      }
    } catch {
      // Ignore storage access errors
    }

    const cleanupAudioUnlock = initOrderAudioUnlock()
    return cleanupAudioUnlock
  }, [])

  const clearUnreadOrders = useCallback(() => {
    setUnreadOrderCount(0)
    const uid = userIdRef.current
    const nowIso = new Date().toISOString()
    if (uid) {
      try {
        window.localStorage.setItem(lastSeenKey(uid), nowIso)
      } catch {
        // Ignore storage errors
      }
    }
    // Refresh orders & stats smoothly when user clicks the Orders tab
    queryClient.invalidateQueries({ queryKey: ['orders'] })
    queryClient.invalidateQueries({ queryKey: ['orders-stats'] })
  }, [queryClient])

  // Also clear unread count if the seller clicks directly into a specific order detail page
  useEffect(() => {
    if (pathname && pathname.startsWith('/orders/') && pathname !== '/orders/new' && unreadOrderCount > 0) {
      clearUnreadOrders()
    }
  }, [pathname, unreadOrderCount, clearUnreadOrders])

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev
      soundEnabledRef.current = next
      try {
        window.localStorage.setItem(SOUND_PREF_KEY, String(next))
      } catch {
        // Ignore storage errors
      }
      if (next) {
        playNewOrderTune()
      }
      return next
    })
  }, [])

  const testOrderTune = useCallback(() => {
    playNewOrderTune()
  }, [])

  // Handle any newly arrived order (deduplicated across Realtime WebSocket + fallback poll)
  const handleNewOrderArrival = useCallback(
    (newOrder: IncomingOrderPayload, playSound = true) => {
      if (!newOrder?.id) return
      if (knownOrderIdsRef.current.has(newOrder.id)) return

      knownOrderIdsRef.current.add(newOrder.id)
      if (newOrder.created_at && newOrder.created_at > lastPollCursorRef.current) {
        lastPollCursorRef.current = newOrder.created_at
      }

      const amountFormatted = Math.round(Number(newOrder.total_amount || 0)).toLocaleString('en-IN')
      const paymentMethodStr = (newOrder.payment_method || 'online').toUpperCase()
      const orderRef = newOrder.order_number ? `#${newOrder.order_number}` : `#${newOrder.id.slice(0, 8)}`

      // 1. Instant unread count bump on the Orders tab (Sidebar + MobileNav)
      setUnreadOrderCount((prev) => prev + 1)

      // 2. Play luxury order tune
      if (playSound && soundEnabledRef.current) {
        playNewOrderTune()
      }

      // 3. Instant toast with 1-click jump to Orders (and clear badge)
      toast.success(`New Order Received · ₹${amountFormatted}`, {
        id: `new-order-${newOrder.id}`,
        description: `Order ${orderRef} • ${paymentMethodStr}`,
        duration: 7000,
        action: {
          label: 'View Order',
          onClick: () => {
            clearUnreadOrders()
            router.push('/orders')
          },
        },
      })

      // 4. Live refresh Orders table, stat cards, customers & analytics
      queryClient.invalidateQueries({ queryKey: ['orders'] })
      queryClient.invalidateQueries({ queryKey: ['orders-stats'] })
      queryClient.invalidateQueries({ queryKey: ['customers'] })
      queryClient.invalidateQueries({ queryKey: ['customers-stats'] })
      queryClient.invalidateQueries({ queryKey: ['stats'] })
      queryClient.invalidateQueries({ queryKey: ['analytics'] })
      router.refresh()
    },
    [clearUnreadOrders, queryClient, router]
  )

  useEffect(() => {
    let channel: ReturnType<typeof supabase.channel> | null = null
    let pollInterval: ReturnType<typeof setInterval> | null = null
    let cancelled = false

    async function syncOrdersSinceCursor(uid: string, notifyAsNew: boolean) {
      try {
        const cursor = lastPollCursorRef.current
        const { data: newerOrders, error } = await supabase
          .from('orders')
          .select('id, order_number, total_amount, payment_method, created_at')
          .eq('user_id', uid)
          .gt('created_at', cursor)
          .order('created_at', { ascending: true })
          .limit(25)

        if (error || !newerOrders || newerOrders.length === 0 || cancelled) return

        const unseen = newerOrders.filter((o) => !knownOrderIdsRef.current.has(o.id))
        if (unseen.length === 0) return

        // Advance cursor to newest returned order
        const newestTs = unseen[unseen.length - 1]?.created_at
        if (newestTs && newestTs > lastPollCursorRef.current) {
          lastPollCursorRef.current = newestTs
        }

        if (notifyAsNew) {
          // Play sound once even if multiple orders arrived in the same batch
          unseen.forEach((ord, idx) => handleNewOrderArrival(ord, idx === 0))
        } else {
          unseen.forEach((ord) => knownOrderIdsRef.current.add(ord.id))
          setUnreadOrderCount((prev) => prev + unseen.length)
        }
      } catch (err) {
        console.warn('[RealtimeOrders] Fallback sync skipped:', err)
      }
    }

    async function initRealtime() {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user || cancelled || isSubscribedRef.current) return

      userIdRef.current = user.id
      isSubscribedRef.current = true

      // Hydrate initial unread count for orders that arrived while seller was away
      let savedLastSeen: string | null = null
      try {
        savedLastSeen = window.localStorage.getItem(lastSeenKey(user.id))
      } catch {
        // Ignore
      }

      if (!savedLastSeen) {
        // First visit on this device: mark baseline as now so historical orders don't badge
        const baseline = new Date().toISOString()
        lastPollCursorRef.current = baseline
        try {
          window.localStorage.setItem(lastSeenKey(user.id), baseline)
        } catch {
          // Ignore
        }
      } else {
        // Load any orders created after the seller last clicked Orders
        lastPollCursorRef.current = savedLastSeen
        await syncOrdersSinceCursor(user.id, false)
      }

      // Also seed latest 20 order IDs so they never double-fire
      const { data: recent } = await supabase
        .from('orders')
        .select('id, created_at')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(20)

      if (recent && !cancelled) {
        recent.forEach((o) => knownOrderIdsRef.current.add(o.id))
        const latestCreatedAt = recent[0]?.created_at
        if (latestCreatedAt && latestCreatedAt > lastPollCursorRef.current) {
          lastPollCursorRef.current = latestCreatedAt
        }
      }

      if (cancelled) return

      // 1. Primary: Instant Supabase Realtime WebSocket subscription
      channel = supabase
        .channel(`slateduo-orders-${user.id}`)
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'orders',
            filter: `user_id=eq.${user.id}`,
          },
          (payload: any) => {
            if (payload.eventType === 'INSERT' && payload.new) {
              handleNewOrderArrival(payload.new as IncomingOrderPayload, true)
            } else if (payload.eventType === 'UPDATE' || payload.eventType === 'DELETE') {
              queryClient.invalidateQueries({ queryKey: ['orders'] })
              queryClient.invalidateQueries({ queryKey: ['orders-stats'] })
              queryClient.invalidateQueries({ queryKey: ['stats'] })
              queryClient.invalidateQueries({ queryKey: ['analytics'] })
            }
          }
        )
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'customers',
            filter: `user_id=eq.${user.id}`,
          },
          () => {
            queryClient.invalidateQueries({ queryKey: ['customers'] })
            queryClient.invalidateQueries({ queryKey: ['customers-stats'] })
          }
        )
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'enquiries',
            filter: `user_id=eq.${user.id}`,
          },
          (payload: any) => {
            if (payload.eventType === 'INSERT') {
              if (soundEnabledRef.current) {
                playEnquiryTune()
              }
              toast.info('New Customer Enquiry Received', {
                description: `${payload.new?.name || 'Store Visitor'} sent a message`,
              })
            }
            queryClient.invalidateQueries({ queryKey: ['enquiries'] })
            queryClient.invalidateQueries({ queryKey: ['enquiries-stats'] })
          }
        )
        .subscribe()

      // 2. Fallback: Lightweight 8-second visibility-aware sync in case WebSocket sleeps/reconnects
      pollInterval = setInterval(() => {
        if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
          syncOrdersSinceCursor(user.id, true)
        }
      }, 8000)

      const onVisibilityChange = () => {
        if (document.visibilityState === 'visible') {
          syncOrdersSinceCursor(user.id, true)
        }
      }

      // Sync badge clearing across multiple open dashboard tabs
      const onStorage = (e: StorageEvent) => {
        if (e.key === lastSeenKey(user.id) && e.newValue) {
          setUnreadOrderCount(0)
        }
        if (e.key === SOUND_PREF_KEY && e.newValue !== null) {
          const enabled = e.newValue !== 'false'
          setSoundEnabled(enabled)
          soundEnabledRef.current = enabled
        }
      }

      document.addEventListener('visibilitychange', onVisibilityChange)
      window.addEventListener('storage', onStorage)

      return () => {
        document.removeEventListener('visibilitychange', onVisibilityChange)
        window.removeEventListener('storage', onStorage)
      }
    }

    let cleanupListeners: (() => void) | undefined
    initRealtime().then((fn) => {
      cleanupListeners = fn
    })

    return () => {
      cancelled = true
      if (pollInterval) clearInterval(pollInterval)
      if (cleanupListeners) cleanupListeners()
      if (channel) {
        supabase.removeChannel(channel)
      }
      isSubscribedRef.current = false
    }
  }, [handleNewOrderArrival, queryClient, supabase])

  const value = useMemo<RealtimeOrdersContextValue>(
    () => ({
      unreadOrderCount,
      clearUnreadOrders,
      soundEnabled,
      toggleSound,
      testOrderTune,
    }),
    [unreadOrderCount, clearUnreadOrders, soundEnabled, toggleSound, testOrderTune]
  )

  return <RealtimeOrdersContext.Provider value={value}>{children}</RealtimeOrdersContext.Provider>
}
