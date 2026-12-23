'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronDown, ShieldCheck } from 'lucide-react'

interface StackLayer {
  index: string
  name: string
  tagline: string
  description: string
  modules: string[]
  href: string
}

const LAYERS: StackLayer[] = [
  {
    index: 'L1',
    name: 'Edge Storefront & Custom Domain Layer',
    tagline: 'Hostname rewrites + automatic HTTPS/SSL',
    description:
      'Incoming requests on your own domain or subdomain resolve at the edge directly to your isolated storefront with companion www redirection and Cloudinary responsive media.',
    modules: ['Custom Domains', 'Automated SSL', 'Cloudinary CDN', 'Guest Checkout'],
    href: '/features/branded-storefronts',
  },
  {
    index: 'L2',
    name: 'Real-Time Order & Net Profit Desk',
    tagline: 'WebSockets + Harmonic Audio Chime + Profit Ledger',
    description:
      'Every storefront and Smart Paste order streams live into your Orders desk, plays a Web Audio chime, updates your unread navigation badge, and computes net profit against wholesale cost.',
    modules: ['Supabase Realtime', 'Order Chime', 'Unread Tab Badge', 'Profit Ledger'],
    href: '/features/order-operations',
  },
  {
    index: 'L3',
    name: 'Direct Merchant Payments Layer',
    tagline: '0% Commission · Server-Side HMAC-SHA256',
    description:
      'Buyers pay through your own Razorpay keys, direct UPI, or COD. Server Actions verify cryptographic signatures before confirming paid orders while funds settle straight to your bank.',
    modules: ['Razorpay Direct', 'HMAC-SHA256', 'Direct UPI', 'COD Rules'],
    href: '/features/payments-and-razorpay',
  },
  {
    index: 'L4',
    name: 'WhatsApp CRM & Shiprocket Logistics',
    tagline: 'Smart Paste Parsing + AES-256-GCM Shipping',
    description:
      'Extract raw DM addresses into CRM records in two seconds, track enquiries across stages, and hand confirmed orders straight to your encrypted Shiprocket courier account.',
    modules: ['Smart Paste', 'Enquiry CRM', 'Shiprocket API', 'Branded Invoices'],
    href: '/features/shiprocket-dispatch',
  },
  {
    index: 'L5',
    name: 'Headless API & PostgreSQL RLS Core',
    tagline: 'Column-Level Security + Scoped API Keys',
    description:
      'Every merchant is isolated by strict PostgreSQL Row-Level Security and column-level anonymous grants. Graduate to bespoke Next.js or mobile frontends anytime via /api/v1/headless.',
    modules: ['Row-Level Security', 'Hashed API Keys', 'REST + CORS', 'Dual Mode'],
    href: '/features/headless-commerce-api',
  },
]

export default function ArchitectureStack() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = LAYERS[activeIndex]

  return (
    <section
      id="architecture"
      className="relative py-16 lg:py-24 bg-[#070709] text-white border-b border-white/[0.08] overflow-x-clip"
    >
      <div className="container-k">
        <div className="max-w-2xl mb-10 space-y-3">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#C9B38C]">
            02 · CONNECTED PLATFORM ARCHITECTURE
          </p>
          <h2 className="display-lg font-apple-display font-semibold text-[#F5F5F7]">
            Five engineered layers. One operational surface.
          </h2>
          <p className="hidden md:block lead-k text-[#9E9A92]">
            Tap any layer to inspect how Slateduo connects presentation, payments, logistics, and database security without plugin sprawl.
          </p>
        </div>

        {/* Mobile Tap-to-Reveal Accordion (< lg) */}
        <div className="space-y-2.5 lg:hidden">
          {LAYERS.map((layer, idx) => {
            const isOpen = idx === activeIndex
            return (
              <div
                key={layer.index}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-[#DFC191]/40 bg-[#101014]'
                    : 'border-white/[0.08] bg-[#0B0B0E]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-3 px-4 py-4 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono-tech text-[11px] px-2 py-0.5 rounded-md bg-white/[0.06] text-[#DFC191] shrink-0">
                      {layer.index}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-white truncate">{layer.name}</div>
                      <div className="text-[11px] text-[#8E8A82] truncate">{layer.tagline}</div>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[#A6A39C] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#DFC191]' : ''
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 pb-4 pt-1 space-y-3.5 border-t border-white/[0.06]">
                      <p className="text-xs text-[#B5B2AA] leading-relaxed">{layer.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {layer.modules.map((mod) => (
                          <span
                            key={mod}
                            className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.09] text-[#E4E0D8]"
                          >
                            {mod}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={layer.href}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFC191] hover:text-[#F8EAD0]"
                      >
                        <span>Explore {layer.index} specifications</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Desktop Interactive 12-Column Explorer (>= lg) */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 space-y-2.5">
            {LAYERS.map((layer, idx) => {
              const isSelected = idx === activeIndex
              return (
                <button
                  key={layer.index}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left rounded-2xl p-4 border transition-all cursor-pointer flex items-center gap-3.5 ${
                    isSelected
                      ? 'bg-[#121216] border-[#DFC191]/45 shadow-[0_12px_36px_-18px_rgba(223,193,145,0.3)]'
                      : 'bg-[#0B0B0E] border-white/[0.07] hover:border-white/[0.16]'
                  }`}
                >
                  <span
                    className={`font-mono-tech text-xs px-2.5 py-1 rounded-lg shrink-0 ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#F8EAD0] to-[#C49E66] text-[#09090B] font-bold'
                        : 'bg-white/[0.05] text-[#A6A39C]'
                    }`}
                  >
                    {layer.index}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-white truncate">{layer.name}</div>
                    <div className="text-xs text-[#8E8A82] truncate">{layer.tagline}</div>
                  </div>
                </button>
              )
            })}
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-white/[0.10] bg-[#0B0B0E] p-8 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#DFC191]">
                  {active.index} · SYSTEM SPECIFICATION
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Production Active
                </span>
              </div>

              <h3 className="display-md font-apple-display font-semibold text-white">{active.name}</h3>
              <p className="lead-k text-[#A6A39C]">{active.description}</p>

              <div className="grid grid-cols-2 gap-3 pt-2">
                {active.modules.map((mod, idx) => (
                  <div
                    key={mod}
                    className="rounded-xl bg-white/[0.03] border border-white/[0.08] px-4 py-3 flex items-center justify-between"
                  >
                    <span className="text-xs font-medium text-[#E4E0D8]">{mod}</span>
                    <span className="font-mono-tech text-[10px] text-[#8E8A82]">0{idx + 1}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/[0.08] flex items-center justify-between">
              <Link
                href={active.href}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full luxury-gold-btn text-xs font-semibold"
              >
                <span>Read Full {active.index} Specs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/tools/commerce-friction-calculator"
                className="text-xs text-[#A6A39C] hover:text-[#F8EAD0] transition-colors"
              >
                Calculate hours &amp; fees saved →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
