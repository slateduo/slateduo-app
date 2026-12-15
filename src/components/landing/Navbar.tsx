'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import NextImage from 'next/image'
import { usePathname } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { SlateduoWordmark } from '@/components/shared/SlateduoWordmark'

export default function Navbar() {
  const pathname = usePathname()
  const [isPopupOpen, setIsPopupOpen] = useState(false)

  useEffect(() => {
    const handlePopupVisibility = (e: CustomEvent<{ isVisible: boolean }>) => {
      setIsPopupOpen(!!e.detail?.isVisible)
    }

    if (typeof window !== 'undefined') {
      setIsPopupOpen(document.body.getAttribute('data-popup-open') === 'true')
    }

    window.addEventListener('enquiry-popup-visibility' as any, handlePopupVisibility)
    return () => {
      window.removeEventListener('enquiry-popup-visibility' as any, handlePopupVisibility)
    }
  }, [])

  const isAuthOrDashboardPage =
    pathname === '/signup' ||
    pathname === '/signin' ||
    pathname?.startsWith('/dashboard') ||
    pathname?.startsWith('/admin') ||
    pathname?.startsWith('/onboarding') ||
    pathname?.startsWith('/store')

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#060608]/80 backdrop-blur-xl border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link
              href="/"
              className="flex items-center gap-2.5 cursor-pointer group"
              aria-label="Slateduo Home"
            >
              <NextImage src="/logo-mark.svg" alt="Slateduo" width={28} height={28} className="w-7 h-7 object-contain" priority />
              <SlateduoWordmark size="md" inverted className="group-hover:opacity-85 transition-opacity" />
            </Link>

            {/* Center Links */}
            <div className="hidden md:flex items-center space-x-8">
              {['Features', 'Pricing', 'About', 'Contact'].map((item) => {
                const href = `/${item.toLowerCase()}`
                const isActive = pathname === href
                return (
                  <Link
                    key={item}
                    href={href}
                    className={`text-[13px] font-medium tracking-wide transition-colors ${
                      isActive ? 'text-[#F8EAD0]' : 'text-[#A6A39C] hover:text-white'
                    }`}
                  >
                    {item}
                  </Link>
                )
              })}
            </div>

            {/* Right Buttons — Luxury Obsidian & Ivory Pill */}
            <div className="flex items-center gap-4">
              <Link href="/signin">
                <button className="bg-[#F5EFE6] sm:bg-transparent text-xs sm:text-[13px] px-4 sm:px-3 py-2 font-medium text-[#09090B] sm:text-[#D5D1C8] sm:hover:text-white transition-colors rounded-full sm:rounded-none cursor-pointer">
                  Log in
                </button>
              </Link>
              <Link href="/signup">
                <button className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2 bg-[#F7F1E5] hover:bg-white text-[#09090B] rounded-full text-[13px] font-semibold transition-all cursor-pointer shadow-[0_0_24px_rgba(223,193,145,0.22)]">
                  <span>Start for free</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Fixed Bottom Sticky Bar */}
      {!isAuthOrDashboardPage && !isPopupOpen && (
        <div className="mobile-bottom-cta fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#060608]/95 backdrop-blur-xl border-t border-white/[0.08] p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
          <Link href="/signup" className="w-full block">
            <button className="w-full luxury-gold-btn active:scale-[0.99] font-semibold rounded-full py-3 px-4 flex items-center justify-center gap-2 cursor-pointer">
              <span className="text-sm font-semibold tracking-tight">Start for free</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      )}
    </>
  )
}
