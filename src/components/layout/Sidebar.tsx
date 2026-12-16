'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import NextImage from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { cn } from '@/lib/utils/cn'
import {
  LayoutDashboard,
  Package,
  Users,
  ShoppingCart,
  BarChart3,
  Settings,
  Menu,
  X,
  ChevronDown,
  User,
  MessageSquare,
  Store,
  CreditCard,
} from 'lucide-react'
import { SlateduoWordmark } from '@/components/shared/SlateduoWordmark'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { LogoutButton } from './LogoutButton'
import { useRealtimeOrders } from '@/components/providers/RealtimeOrdersProvider'

type NavItem = {
  name: string
  href: string
  icon: any
  badge?: string | number
}

type NavGroup = {
  label: string
  items: NavItem[]
}

const navGroups: NavGroup[] = [
  {
    label: 'Workspace',
    items: [
      { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { name: 'Orders', href: '/orders', icon: ShoppingCart },
      { name: 'Products', href: '/products', icon: Package },
      { name: 'Customers', href: '/customers', icon: Users },
      { name: 'Enquiries', href: '/enquiries', icon: MessageSquare },
    ],
  },
  {
    label: 'Storefront',
    items: [
      { name: 'My Store', href: '/my-store', icon: Store, badge: 'LIVE' },
      { name: 'Analytics', href: '/analytics', icon: BarChart3 },
    ],
  },
  {
    label: 'Account',
    items: [
      { name: 'Billing', href: '/billing', icon: CreditCard },
      { name: 'Settings', href: '/settings', icon: Settings },
    ],
  },
]

type UserData = {
  name?: string | null
  email?: string | null
  avatarUrl?: string | null
  businessName?: string | null
  planName?: string | null
  storeMode?: 'standard' | 'headless'
} | null

export default function Sidebar({ user }: { user: UserData }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { unreadOrderCount, clearUnreadOrders } = useRealtimeOrders()

  const getInitials = (name?: string | null) => {
    if (!name) return 'U'
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const displayName = user?.name || user?.email?.split('@')[0] || 'User'
  const planName = user?.planName || 'Free Plan'
  const initials = getInitials(user?.name)

  useEffect(() => {
    const bottomNav = document.querySelector('nav.fixed.bottom-0')
    if (bottomNav) {
      if (mobileMenuOpen) bottomNav.classList.add('hide-mobile-nav')
      else bottomNav.classList.remove('hide-mobile-nav')
    }
  }, [mobileMenuOpen])

  return (
    <>
      {/* Menu button (top-left on mobile) */}
      <div className="lg:hidden fixed top-3 left-3 z-50">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setMobileMenuOpen(true)}
          className="relative h-9 w-9 rounded-full bg-white/90 dark:bg-[#111115]/90 backdrop-blur-md border-black/[0.08] dark:border-white/[0.10] text-foreground shadow-sm hover:bg-white dark:hover:bg-[#18181D] active:scale-95 transition-all"
        >
          <Menu className="h-4 w-4" />
          {unreadOrderCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DFC191] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 dark:bg-[#DFC191]" />
            </span>
          )}
        </Button>
      </div>

      {/* Mobile backdrop */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/55 z-40 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed lg:sticky top-0 left-0 z-50 h-screen w-[256px] shrink-0',
          'border-r border-black/[0.06] dark:border-white/[0.07]',
          'bg-white/95 dark:bg-[#08080A]/95 backdrop-blur-xl',
          'transition-transform duration-300 ease-out flex flex-col',
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Header / Brand Wordmark */}
        <div className="relative flex h-16 items-center gap-2.5 border-b border-black/[0.06] dark:border-white/[0.07] px-5">
          <Link href="/dashboard" className="flex items-center gap-2.5 group">
            <NextImage
              src="/logo.svg"
              alt="Slateduo"
              width={30}
              height={30}
              className="w-[30px] h-[30px] rounded-lg object-contain shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
            />
            <SlateduoWordmark size="md" subtitle="Run as a Duo" />
          </Link>

          {/* Close (X) button – top-right inside sidebar */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden absolute top-3.5 right-3.5 h-8 w-8 rounded-full border border-black/[0.08] dark:border-white/[0.10]"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Grouped Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto scrollbar-custom">
          {navGroups.map((group) => (
            <div key={group.label} className="space-y-1">
              <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/70 dark:text-[#7E7B74]">
                {group.label}
              </p>
              {group.items.map((item) => {
                const isActive = pathname === item.href || pathname?.startsWith(item.href + '/')
                const isStore = item.name === 'My Store'
                const isOrders = item.href === '/orders'
                const badgeText = isStore && user?.storeMode === 'headless' ? 'HEADLESS' : item.badge
                const showOrderCount = isOrders && unreadOrderCount > 0
                const orderBadgeLabel = unreadOrderCount > 99 ? '99+' : String(unreadOrderCount)

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => {
                      setMobileMenuOpen(false)
                      if (isOrders) {
                        clearUnreadOrders()
                      }
                    }}
                    className={cn(
                      'relative flex items-center gap-3 rounded-xl px-3 py-2 text-[13px] font-medium transition-all duration-150 group',
                      isActive
                        ? 'bg-[#09090B] text-white dark:bg-white/[0.08] dark:text-[#F8F5EE] dark:border dark:border-white/[0.09] shadow-sm font-semibold'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-black/[0.035] dark:hover:bg-white/[0.04]'
                    )}
                  >
                    {isActive && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-[3px] rounded-r-full bg-[#DFC191]" />
                    )}
                    <item.icon
                      className={cn(
                        'h-4 w-4 shrink-0 transition-colors',
                        isActive
                          ? 'text-[#DFC191]'
                          : 'text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-200'
                      )}
                    />
                    <span className="flex-1 tracking-[-0.01em]">{item.name}</span>
                    {showOrderCount && (
                      <span
                        aria-label={`${unreadOrderCount} new orders`}
                        className="relative inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-gradient-to-r from-[#F8EAD0] via-[#DFC191] to-[#C9A66E] text-[#09090B] text-[10px] font-bold tabular-nums leading-none shadow-[0_0_12px_rgba(223,193,145,0.45)] animate-in zoom-in-75 duration-200"
                      >
                        <span className="animate-ping absolute inset-0 rounded-full bg-[#DFC191]/50 opacity-60 pointer-events-none" />
                        <span className="relative">{orderBadgeLabel}</span>
                      </span>
                    )}
                    {!showOrderCount && badgeText && (
                      <span
                        className={cn(
                          'inline-flex items-center gap-1 text-[9px] font-semibold tracking-[0.12em] uppercase px-2 py-0.5 rounded-full leading-none',
                          user?.storeMode === 'headless' && isStore
                            ? 'bg-zinc-200 text-zinc-900 dark:bg-white/15 dark:text-white'
                            : isStore
                            ? isActive
                              ? 'bg-[#DFC191]/20 text-[#F5E4C3]'
                              : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                            : 'bg-black/5 dark:bg-white/10 text-foreground'
                        )}
                      >
                        {isStore && user?.storeMode !== 'headless' && (
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        )}
                        {badgeText}
                      </span>
                    )}
                  </Link>
                )
              })}
            </div>
          ))}
        </nav>

        {/* User section */}
        <div className="border-t border-black/[0.06] dark:border-white/[0.07] p-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex w-full items-center gap-2.5 rounded-xl p-2 text-sm hover:bg-black/[0.035] dark:hover:bg-white/[0.05] transition-colors">
                <Avatar className="h-9 w-9 ring-1 ring-black/10 dark:ring-[#DFC191]/35">
                  <AvatarImage src={user?.avatarUrl || undefined} alt={displayName} />
                  <AvatarFallback className="bg-[#09090B] text-[#F5E4C3] dark:bg-[#1A1814] dark:text-[#DFC191] text-xs font-semibold">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-1 flex-col items-start text-left min-w-0">
                  <span className="text-[13px] font-semibold truncate w-full text-foreground tracking-[-0.01em]">
                    {displayName}
                  </span>
                  <span className="text-[11px] font-medium text-[#9A7844] dark:text-[#C9B38C] truncate w-full">
                    {planName}
                  </span>
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/settings/profile">
                  <User className="mr-2 h-4 w-4" />
                  Profile Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/billing">
                  <CreditCard className="mr-2 h-4 w-4" />
                  Billing & Plans
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <LogoutButton />
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>
    </>
  )
}
