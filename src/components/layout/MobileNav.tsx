'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils/cn'
import { LayoutDashboard, Package, ShoppingCart, Store, Settings } from 'lucide-react'


const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Store', href: '/my-store', icon: Store },
  { name: 'Products', href: '/products', icon: Package },
  { name: 'Orders', href: '/orders', icon: ShoppingCart },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export default function MobileNav() {
  const pathname = usePathname()

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-black/[0.07] dark:border-white/[0.08] bg-white/90 dark:bg-[#08080A]/92 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-5 h-16 px-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href || pathname?.startsWith(item.href + '/')

          return (
            <Link
              key={item.name}
              href={item.href}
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
              <item.icon className={cn('h-[19px] w-[19px]', isActive && 'dark:text-[#DFC191]')} />
              <span className="text-[10px] font-semibold tracking-tight">{item.name}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}