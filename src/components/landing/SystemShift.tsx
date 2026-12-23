'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, AlertTriangle, Layers, Sparkles } from 'lucide-react'
import { Rail, RailItem } from '@/components/ui/Rail'

type Mode = 'before' | 'after'

const SHIFT_CARDS = [
  {
    index: '01',
    beforeTitle: 'Manual "Price?" DM Loops',
    afterTitle: '24/7 Self-Service Checkout',
    detail: 'Buyers pick variants and pay over HTTPS on your own domain — even at 2 AM.',
    href: '/features/branded-storefronts',
  },
  {
    index: '02',
    beforeTitle: 'Unverified GPay Screenshots',
    afterTitle: 'Server-Verified Razorpay & UPI',
    detail: 'HMAC-SHA256 verification confirms genuine payments automatically with 0% Slateduo cut.',
    href: '/features/payments-and-razorpay',
  },
  {
    index: '03',
    beforeTitle: 'Copy-Pasting Addresses to Sheets',
    afterTitle: 'Smart Paste + One-Click Shiprocket',
    detail: 'Extract chat addresses in 2 seconds and push directly to courier dispatch.',
    href: '/features/whatsapp-smart-paste',
  },
  {
    index: '04',
    beforeTitle: 'Guessing Monthly Profit',
    afterTitle: 'Live Net Profit & Chime Desk',
    detail: 'Hear every new order chime instantly with real cost-vs-selling margin per item.',
    href: '/features/order-operations',
  },
]

export default function SystemShift() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const hasAutoSwitchedRef = useRef(false)
  const userToggledRef = useRef(false)
  const [mode, setMode] = useState<Mode>('before')

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setMode('after')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAutoSwitchedRef.current && !userToggledRef.current) {
          hasAutoSwitchedRef.current = true
          const timer = window.setTimeout(() => {
            if (!userToggledRef.current) {
              setMode('after')
            }
          }, 1500)
          return () => window.clearTimeout(timer)
        }
      },
      { threshold: 0.35 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleToggle = (next: Mode) => {
    userToggledRef.current = true
    setMode(next)
  }

  return (
    <section
      ref={sectionRef}
      id="system-shift"
      className="relative py-16 lg:py-24 bg-[#060608] text-white border-b border-white/[0.08] overflow-x-clip"
    >
      <div className="container-k">
        {/* Header + Segmented Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3 min-w-0">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#C9B38C]">
              01 · THE OPERATIONAL SHIFT
            </p>
            <h2 className="display-lg font-apple-display font-semibold text-[#F5F5F7]">
              Stop stitching 6 disconnected tools together.
            </h2>
            <p className="hidden md:block lead-k text-[#9E9A92]">
              Toggle between fragmented DM selling and a unified Slateduo operations core to see how orders, payments, and fulfillment collapse into one automated loop.
            </p>
          </div>

          {/* Segmented Control */}
          <div
            role="tablist"
            aria-label="Compare fragmented workflow vs Slateduo"
            className="inline-flex self-start lg:self-auto rounded-full bg-white/[0.04] border border-white/[0.10] p-1 shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'before'}
              onClick={() => handleToggle('before')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                mode === 'before'
                  ? 'bg-white text-[#09090B] shadow-sm'
                  : 'text-[#A6A39C] hover:text-white'
              }`}
            >
              Today · Fragmented
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'after'}
              onClick={() => handleToggle('after')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                mode === 'after'
                  ? 'bg-gradient-to-r from-[#F8EAD0] via-[#DFC191] to-[#C49E66] text-[#09090B] shadow-[0_0_20px_rgba(223,193,145,0.35)]'
                  : 'text-[#A6A39C] hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              With Slateduo
            </button>
          </div>
        </div>

        {/* Interactive Visual Diagram Surface */}
        <div className="rounded-2xl border border-white/[0.09] bg-[#0A0A0D] p-4 sm:p-6 lg:p-8 mb-8 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-white/[0.07]">
            <div className="flex items-center gap-2 text-xs font-medium">
              {mode === 'before' ? (
                <>
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="text-amber-200">Manual DM Handoff · High Drop-Off &amp; Re-Typing</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4 text-[#DFC191] shrink-0" />
                  <span className="text-[#F8EAD0]">Connected Slateduo Core · Single Source of Truth</span>
                </>
              )}
            </div>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#8E8A82]">
              {mode === 'before' ? '6 MANUAL HOPS / ORDER' : '1 AUTOMATED LOOP · 0% FEE'}
            </span>
          </div>

          {/* Safe Responsive SVG Architecture Diagram (ViewBox strictly bounded, zero text collision at 360px) */}
          <div className="w-full overflow-hidden rounded-xl bg-[#060608] border border-white/[0.06] p-3 sm:p-5">
            <svg
              viewBox="0 0 680 230"
              className="w-full h-auto block"
              role="img"
              aria-label={
                mode === 'before'
                  ? 'Fragmented commerce workflow showing disconnected DMs, payment screenshots, spreadsheets, and courier portals'
                  : 'Unified Slateduo architecture connecting storefront, Razorpay verification, real-time profit ledger, and Shiprocket dispatch'
              }
            >
              <defs>
                <linearGradient id="slateduoGold" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#F8EAD0" />
                  <stop offset="100%" stopColor="#C49E66" />
                </linearGradient>
              </defs>

              {mode === 'before' ? (
                <g>
                  {/* Chaotic dashed disconnected paths */}
                  <path d="M168 58 C230 58, 220 148, 272 152" fill="none" stroke="rgba(251,191,36,0.35)" strokeWidth="1.5" strokeDasharray="4 4" />
                  <path d="M168 172 C230 172, 225 78, 272 78" fill="none" stroke="rgba(251,191,36,0.35)" strokeWidth="1.5" strokeDasharray="4 4" />
                  <path d="M408 78 C460 78, 460 152, 512 152" fill="none" stroke="rgba(251,191,36,0.35)" strokeWidth="1.5" strokeDasharray="4 4" />
                  <path d="M408 152 C460 152, 460 78, 512 78" fill="none" stroke="rgba(251,191,36,0.35)" strokeWidth="1.5" strokeDasharray="4 4" />

                  {/* Column 1 */}
                  <rect x="20" y="30" width="148" height="56" rx="12" fill="#121216" stroke="rgba(255,255,255,0.12)" />
                  <circle cx="38" cy="58" r="4" fill="#F59E0B" />
                  <text x="52" y="54" fill="#F5F5F7" fontSize="12" fontWeight="600">Instagram DMs</text>
                  <text x="52" y="71" fill="#8E8A82" fontSize="10">&ldquo;Price?&rdquo; replies</text>

                  <rect x="20" y="144" width="148" height="56" rx="12" fill="#121216" stroke="rgba(255,255,255,0.12)" />
                  <circle cx="38" cy="172" r="4" fill="#F59E0B" />
                  <text x="52" y="168" fill="#F5F5F7" fontSize="12" fontWeight="600">WhatsApp Chats</text>
                  <text x="52" y="185" fill="#8E8A82" fontSize="10">Buried addresses</text>

                  {/* Column 2 */}
                  <rect x="272" y="50" width="136" height="56" rx="12" fill="#121216" stroke="rgba(251,191,36,0.3)" />
                  <text x="290" y="74" fill="#FDE68A" fontSize="12" fontWeight="600">GPay Proofs</text>
                  <text x="290" y="91" fill="#8E8A82" fontSize="10">Manual checks</text>

                  <rect x="272" y="124" width="136" height="56" rx="12" fill="#121216" stroke="rgba(251,191,36,0.3)" />
                  <text x="290" y="148" fill="#FDE68A" fontSize="12" fontWeight="600">Spreadsheets</text>
                  <text x="290" y="165" fill="#8E8A82" fontSize="10">Stale stock</text>

                  {/* Column 3 */}
                  <rect x="512" y="50" width="148" height="56" rx="12" fill="#121216" stroke="rgba(255,255,255,0.12)" />
                  <text x="530" y="74" fill="#F5F5F7" fontSize="12" fontWeight="600">Courier Portal</text>
                  <text x="530" y="91" fill="#8E8A82" fontSize="10">Re-typed pincodes</text>

                  <rect x="512" y="124" width="148" height="56" rx="12" fill="#121216" stroke="rgba(255,255,255,0.12)" />
                  <text x="530" y="148" fill="#F5F5F7" fontSize="12" fontWeight="600">Unknown Profit</text>
                  <text x="530" y="165" fill="#8E8A82" fontSize="10">No margin view</text>
                </g>
              ) : (
                <g>
                  {/* Clean unified lines into Slateduo Core */}
                  <line x1="168" y1="62" x2="258" y2="115" stroke="url(#slateduoGold)" strokeWidth="2" />
                  <line x1="168" y1="168" x2="258" y2="115" stroke="url(#slateduoGold)" strokeWidth="2" />
                  <line x1="422" y1="115" x2="512" y2="62" stroke="url(#slateduoGold)" strokeWidth="2" />
                  <line x1="422" y1="115" x2="512" y2="168" stroke="url(#slateduoGold)" strokeWidth="2" />

                  {/* Inputs */}
                  <rect x="20" y="34" width="148" height="56" rx="12" fill="#111115" stroke="rgba(223,193,145,0.35)" />
                  <circle cx="38" cy="62" r="4" fill="#34D399" />
                  <text x="52" y="58" fill="#F5F5F7" fontSize="12" fontWeight="600">Custom Domain</text>
                  <text x="52" y="75" fill="#A6A39C" fontSize="10">Auto HTTPS store</text>

                  <rect x="20" y="140" width="148" height="56" rx="12" fill="#111115" stroke="rgba(223,193,145,0.35)" />
                  <circle cx="38" cy="168" r="4" fill="#34D399" />
                  <text x="52" y="164" fill="#F5F5F7" fontSize="12" fontWeight="600">Smart Paste</text>
                  <text x="52" y="181" fill="#A6A39C" fontSize="10">DM to order in 2s</text>

                  {/* Center Hub */}
                  <rect x="258" y="68" width="164" height="94" rx="16" fill="#141310" stroke="url(#slateduoGold)" strokeWidth="1.5" />
                  <text x="340" y="102" textAnchor="middle" fill="#F8EAD0" fontSize="15" fontWeight="700">SLATEDUO OS</text>
                  <text x="340" y="122" textAnchor="middle" fill="#C9B38C" fontSize="10.5">Live Orders · CRM · Profit</text>
                  <text x="340" y="142" textAnchor="middle" fill="#8E8A82" fontSize="9.5">0% Commission · Direct Bank</text>

                  {/* Outputs */}
                  <rect x="512" y="34" width="148" height="56" rx="12" fill="#111115" stroke="rgba(223,193,145,0.35)" />
                  <circle cx="530" cy="62" r="4" fill="#DFC191" />
                  <text x="544" y="58" fill="#F5F5F7" fontSize="12" fontWeight="600">Razorpay HMAC</text>
                  <text x="544" y="75" fill="#A6A39C" fontSize="10">Verified &amp; paid</text>

                  <rect x="512" y="140" width="148" height="56" rx="12" fill="#111115" stroke="rgba(223,193,145,0.35)" />
                  <circle cx="530" cy="168" r="4" fill="#DFC191" />
                  <text x="544" y="164" fill="#F5F5F7" fontSize="12" fontWeight="600">Shiprocket + Chime</text>
                  <text x="544" y="181" fill="#A6A39C" fontSize="10">Dispatch &amp; profit</text>
                </g>
              )}
            </svg>
          </div>
        </div>

        {/* Mobile Swipe Rail -> Desktop 4-Column Grid */}
        <Rail itemCount={SHIFT_CARDS.length} desktopColsClassName="md:grid-cols-2 lg:grid-cols-4" label="SWIPE SHIFTS">
          {SHIFT_CARDS.map((card) => (
            <RailItem key={card.index}>
              <Link
                href={card.href}
                className="group flex flex-col justify-between h-full rounded-2xl border border-white/[0.08] bg-[#0B0B0E] hover:border-[#DFC191]/40 p-5 transition-all"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[11px] text-[#C9B38C]">{card.index}</span>
                    <Layers className="w-3.5 h-3.5 text-white/30 group-hover:text-[#DFC191] transition-colors" />
                  </div>
                  <h3 className="text-sm font-semibold text-white leading-snug">
                    {mode === 'before' ? card.beforeTitle : card.afterTitle}
                  </h3>
                  <p className="text-xs text-[#9E9A92] leading-relaxed">{card.detail}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center gap-1.5 text-[11px] font-semibold text-[#DFC191]">
                  <span>Inspect capability</span>
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </RailItem>
          ))}
        </Rail>
      </div>
    </section>
  )
}
