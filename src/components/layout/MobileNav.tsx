'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils/cn'
import { LayoutDashboard, Package, ShoppingCart, Store, Settings } from 'lucide-react'
import { useRealtimeOrders } from '@/components/providers/RealtimeOrdersProvider'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Store', href: '/my-store', icon: Store },
  { name: 'Products', href: '/products', icon: Package },
  { name: 'Orders', href: '/orders', icon: ShoppingCart },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export default function MobileNav() {
  const pathname = usePathname()
  const { unreadOrderCount, clearUnreadOrders } = useRealtimeOrders()

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-black/[0.07] dark:border-white/[0.08] bg-white/90 dark:bg-[#08080A]/92 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-5 h-16 px-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href || pathname?.startsWith(item.href + '/')
          const isOrders = item.href === '/orders'
          const showBadge = isOrders && unreadOrderCount > 0
          const badgeLabel = unreadOrderCount > 99 ? '99+' : String(unreadOrderCount)

          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => {
                if (isOrders) {
                  clearUnreadOrders()
                }
              }}
              className={cn(
                'relative flex flex-col items-center justify-center gap-1 transition-all',
                isActive
                  ? 'text-[#09090B] dark:text-[#F5E4C3]'
                  : 'text-zinc-400 dark:text-zinc-500 hover:text-foreground'
              )}
            >
              {isActive && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-[2.5px] rounded-full bg-[#09090B] dark:bg-[#DFC191]" />
              )}
              <span className="relative inline-flex">
                <item.icon className={cn('h-[19px] w-[19px]', isActive && 'dark:text-[#DFC191]')} />
                {showBadge && (
                  <span
                    aria-label={`${unreadOrderCount} new orders`}
                    className="absolute -top-1.5 -right-2.5 inline-flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full bg-gradient-to-r from-[#F8EAD0] via-[#DFC191] to-[#C9A66E] text-[#09090B] text-[9px] font-bold tabular-nums leading-none shadow-[0_0_10px_rgba(223,193,145,0.55)]"
                  >
                    {badgeLabel}
                  </span>
                )}
              </span>
              <span className="text-[10px] font-semibold tracking-tight">{item.name}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
