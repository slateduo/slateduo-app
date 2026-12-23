'use client'

import React, { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils/cn'

interface RailProps {
  children: React.ReactNode
  itemCount: number
  className?: string
  desktopColsClassName?: string
  label?: string
}

/**
 * Full-bleed horizontal snap-scrolling swipe rail on mobile (< md) with a live
 * monospaced progress readout (01 / 06 ━━──── SWIPE) and ~18% next-card peek.
 * Automatically transforms into an architectural multi-column grid on tablet/desktop.
 */
export function Rail({
  children,
  itemCount,
  className,
  desktopColsClassName = 'md:grid-cols-2 lg:grid-cols-3',
  label = 'SWIPE',
}: RailProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    const handleScroll = () => {
      const maxScroll = el.scrollWidth - el.clientWidth
      if (maxScroll <= 0) {
        setActiveIndex(0)
        return
      }
      const ratio = el.scrollLeft / maxScroll
      const idx = Math.min(itemCount - 1, Math.max(0, Math.round(ratio * (itemCount - 1))))
      setActiveIndex(idx)
    }

    el.addEventListener('scroll', handleScroll, { passive: true })
    return () => el.removeEventListener('scroll', handleScroll)
  }, [itemCount])

  const formattedCurrent = String(activeIndex + 1).padStart(2, '0')
  const formattedTotal = String(itemCount).padStart(2, '0')
  const progressPct = itemCount > 1 ? ((activeIndex + 1) / itemCount) * 100 : 100

  return (
    <div className={cn('min-w-0 w-full', className)}>
      <div
        ref={scrollRef}
        className={cn(
          'flex md:grid gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none no-scrollbar pb-2 md:pb-0 -mx-5 px-5 md:mx-0 md:px-0 min-w-0',
          desktopColsClassName
        )}
      >
        {children}
      </div>

      {/* Live Monospaced Mobile Swipe Progress Readout */}
      {itemCount > 1 && (
        <div className="mt-4 flex items-center gap-3 md:hidden font-mono-tech text-[11px] tracking-[0.14em] text-[#A6A39C]">
          <span className="text-[#F5E4C3] tabular-nums">
            {formattedCurrent} <span className="text-white/30">/</span> {formattedTotal}
          </span>
          <div className="relative h-[2px] flex-1 rounded-full bg-white/10 overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#F8EAD0] to-[#C49E66] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-[10px] uppercase text-[#8E8A82]">{label}</span>
        </div>
      )}
    </div>
  )
}

export function RailItem({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'w-[80vw] max-w-[310px] shrink-0 snap-start md:w-auto md:max-w-none md:shrink min-w-0',
        className
      )}
    >
      {children}
    </div>
  )
}
