'use client'

import { useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { Search, Bell, Plus, Sun, Moon, WifiOff, Volume2, VolumeX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { useTheme } from 'next-themes'
import { NotificationDrawer } from '@/components/notifications/NotificationDrawer'
import { GlobalSearch } from '@/components/layout/GlobalSearch'
import { useOfflineQueue } from '@/lib/hooks/useOfflineQueue'
import { RequireVerification } from '../shared/RequireVerification'
import { usePlanLimits } from '@/hooks/usePlanLimits'
import { LimitReachedModal } from '../subscription/LimitReachedModal'
import { ThemeToggleToast } from './ThemeToggleToast'
import { useRealtimeOrders } from '@/components/providers/RealtimeOrdersProvider'

export default function Header() {
  const router = useRouter()
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const { checkLimit, limitModalProps } = usePlanLimits()
  const { isOnline } = useOfflineQueue() // ✅ Initialize hook globally
  const { soundEnabled, toggleSound } = useRealtimeOrders()

  const sectionLabel = (() => {
    const seg = (pathname || '/dashboard').split('/').filter(Boolean)[0] || 'dashboard'
    const map: Record<string, string> = {
      dashboard: 'Overview',
      orders: 'Orders',
      products: 'Products',
      customers: 'Customers',
      enquiries: 'Enquiries',
      'my-store': 'Storefront',
      analytics: 'Analytics',
      billing: 'Billing & Plans',
      settings: 'Settings',
    }
    return map[seg] || seg.replace(/-/g, ' ')
  })()

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between pl-14 pr-3.5 lg:px-8 h-16 border-b border-black/[0.06] dark:border-white/[0.07] gap-3 min-w-0 bg-white/80 dark:bg-[#060608]/80 backdrop-blur-xl transition-colors">
      {/* Left Side: Contextual Section Breadcrumb & Offline Indicator */}
      <div className="hidden sm:flex items-center gap-2.5 min-w-0">
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A7844] dark:text-[#C9B38C]">
          Slateduo
        </span>
        <span className="text-muted-foreground/40 text-xs">/</span>
        <span className="text-[13px] font-semibold text-foreground tracking-[-0.01em] capitalize truncate">
          {sectionLabel}
        </span>
        {!isOnline && (
          <Badge variant="destructive" className="items-center gap-1 flex rounded-full ml-1">
            <WifiOff className="h-3 w-3" />
            <span className="text-xs">Offline</span>
          </Badge>
        )}
      </div>

      {/* Right Side: Search, Quick Add, Theme Toggle, Notifications */}
      <div className="flex items-center gap-2 sm:gap-2.5 justify-end flex-1 min-w-0 max-w-2xl">
        <GlobalSearch />

        {/* Quick Add — Pill Luxury CTA */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              size="sm"
              className="gap-1.5 h-9 w-9 sm:w-auto p-0 sm:px-4 text-xs font-semibold shrink-0 rounded-full bg-[#09090B] hover:bg-zinc-800 text-white dark:bg-gradient-to-r dark:from-[#F8EAD0] dark:via-[#DFC191] dark:to-[#C9A66E] dark:text-[#09090B] dark:hover:brightness-105 shadow-sm active:scale-95 transition-all"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline tracking-[-0.01em]">New</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48 rounded-xl border-black/[0.08] dark:border-white/[0.10]">
            <DropdownMenuLabel className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Create New</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <RequireVerification>
              <DropdownMenuItem onClick={() => checkLimit('orders') && router.push('/orders/new')}>
                New Order
              </DropdownMenuItem>
            </RequireVerification>
            <RequireVerification>
              <DropdownMenuItem onClick={() => checkLimit('products') && router.push('/products/new')}>
                New Product
              </DropdownMenuItem>
            </RequireVerification>
            <RequireVerification>
              <DropdownMenuItem onClick={() => checkLimit('enquiries') && router.push('/enquiries/new')}>
                New Enquiry
              </DropdownMenuItem>
            </RequireVerification>
            <RequireVerification>
              <DropdownMenuItem onClick={() => checkLimit('customers') && router.push('/customers/new')}>
                New Customer
              </DropdownMenuItem>
            </RequireVerification>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Order Alert Sound Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSound}
          title={soundEnabled ? 'Order alert chime: On (click to mute)' : 'Order alert chime: Muted (click to enable & preview)'}
          className="h-9 w-9 shrink-0 flex items-center justify-center rounded-full border border-black/[0.07] dark:border-white/[0.09] bg-white/60 dark:bg-white/[0.03] hover:bg-black/[0.04] dark:hover:bg-white/[0.08] text-zinc-600 dark:text-[#DFC191] transition-all active:scale-95"
        >
          {soundEnabled ? (
            <Volume2 className="h-4 w-4" />
          ) : (
            <VolumeX className="h-4 w-4 text-zinc-400 dark:text-zinc-500" />
          )}
          <span className="sr-only">{soundEnabled ? 'Mute order chime' : 'Enable order chime'}</span>
        </Button>

        {/* Theme Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="h-9 w-9 shrink-0 flex items-center justify-center rounded-full border border-black/[0.07] dark:border-white/[0.09] bg-white/60 dark:bg-white/[0.03] hover:bg-black/[0.04] dark:hover:bg-white/[0.08] text-zinc-600 dark:text-[#DFC191] transition-all active:scale-95"
        >
          <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
        <ThemeToggleToast />

        {/* Notifications */}
        <div className="shrink-0 flex items-center">
          <NotificationDrawer />
        </div>
      </div>
      <LimitReachedModal {...limitModalProps} />
    </header>
  )
}

function NotificationItem({
  title,
  description,
  time,
  unread,
}: {
  title: string
  description: string
  time: string
  unread?: boolean
}) {
  return (
    <div className="flex gap-3 p-3 hover:bg-accent cursor-pointer transition-colors border-b last:border-0">
      <div className="flex-1 space-y-1">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium">{title}</p>
          {unread && <div className="h-2 w-2 rounded-full bg-primary" />}
        </div>
        <p className="text-xs text-muted-foreground">{description}</p>
        <p className="text-xs text-muted-foreground">{time}</p>
      </div>
    </div>
  )
}
