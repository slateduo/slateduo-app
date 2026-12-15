'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Copy, ExternalLink, MessageCircle, Globe, Clock, Lock } from 'lucide-react'
import { toast } from '@/lib/toast'
import { cn } from '@/lib/utils'

interface StoreShareWidgetProps {
  shopSlug: string
  storeStatus?: string
}

export function StoreShareWidget({ shopSlug, storeStatus = 'open' }: StoreShareWidgetProps) {

  
  const displayHost = typeof window !== 'undefined' ? window.location.host : 'slateduo.com'
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : (process.env.NEXT_PUBLIC_APP_URL || 'https://slateduo.com')
  
  const displayUrl = `${displayHost}/store/${shopSlug}`
  const fullUrl = `${baseUrl}/store/${shopSlug}`

  const handleCopy = () => {
    navigator.clipboard.writeText(fullUrl)
    toast.success('Store link copied to clipboard')
    if (typeof window !== 'undefined') {
      localStorage.setItem('rp_store_shared', '1')
      window.dispatchEvent(new Event('rp_store_shared_updated'))
    }
  }

  const handleShare = () => {
    window.open(`https://wa.me/?text=Check%20out%20my%20store:%20${fullUrl}`, '_blank')
    if (typeof window !== 'undefined') {
      localStorage.setItem('rp_store_shared', '1')
      window.dispatchEvent(new Event('rp_store_shared_updated'))
    }
  }

  const isLive = storeStatus === 'open'
  const isVacation = storeStatus === 'vacation'

  return (
    <div className="slateduo-card relative overflow-hidden p-4 sm:px-5 sm:py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      {/* Subtle top champagne hairline shimmer */}
      <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#DFC191]/50 to-transparent" />

      <div className="flex items-center gap-3.5 min-w-0">
        <div
          className={cn(
            'relative h-10 w-10 rounded-xl flex items-center justify-center shrink-0 border',
            isLive
              ? 'bg-[#09090B] text-[#DFC191] border-black/10 dark:bg-white/[0.06] dark:border-[#DFC191]/25'
              : isVacation
              ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25'
              : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/25'
          )}
        >
          {isLive ? <Globe className="w-4 h-4" /> : isVacation ? <Clock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
          {isLive && (
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 ring-2 ring-white dark:ring-[#0B0B0E]" />
            </span>
          )}
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[13px] sm:text-sm font-semibold tracking-[-0.01em] text-foreground">
              {isLive ? 'Storefront Live' : isVacation ? 'Store on Vacation' : 'Store Closed'}
            </span>
            <span
              className={cn(
                'text-[10px] font-semibold uppercase tracking-[0.14em] px-2 py-0.5 rounded-full border',
                isLive
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                  : isVacation
                  ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
                  : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
              )}
            >
              {isLive ? 'Active' : isVacation ? 'Paused' : 'Offline'}
            </span>
          </div>
          <p className="text-xs font-mono mt-0.5 select-all text-muted-foreground truncate">
            {displayUrl}
          </p>
        </div>
      </div>

      <div className="flex w-full md:w-auto items-center gap-2 shrink-0">
        <Button
          variant="outline"
          size="sm"
          onClick={handleCopy}
          className="flex-1 md:flex-none gap-1.5 h-9 px-3.5 rounded-full text-xs font-medium bg-transparent border-black/[0.09] dark:border-white/[0.12] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
        >
          <Copy className="w-3.5 h-3.5" />
          Copy Link
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleShare}
          className="flex-1 md:flex-none gap-1.5 h-9 px-3.5 rounded-full text-xs font-medium bg-transparent border-black/[0.09] dark:border-white/[0.12] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
        >
          <MessageCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          Share
        </Button>
        <Button
          size="sm"
          onClick={() => window.open(`/store/${shopSlug}`, '_blank')}
          className="gap-1.5 flex-shrink-0 h-9 px-4 rounded-full text-xs font-semibold bg-[#09090B] hover:bg-zinc-800 text-white dark:bg-gradient-to-r dark:from-[#F8EAD0] dark:via-[#DFC191] dark:to-[#C9A66E] dark:text-[#09090B] dark:hover:brightness-105 shadow-sm transition-all"
        >
          Visit Store
          <ExternalLink className="w-3.5 h-3.5" />
        </Button>
      </div>
    </div>
  )
}
