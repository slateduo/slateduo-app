'use client'

import { useState } from 'react'
import {
  MessageSquare,
  CheckCircle2,
  Copy,
  Package,
  BarChart3,
  ArrowRight,
  PlayCircle,
  Check,
  UserPlus,
  Clock,
  Send,
  TrendingUp,
  Truck,
  DollarSign
} from 'lucide-react'
import type { LucideProps } from 'lucide-react'
import Link from 'next/link'
import type { ComponentType } from 'react'
import { AnimatedDemoModal } from '@/components/demo/AnimatedDemoModal'
import { LuxurySilkBackdrop } from './LuxurySilkBackdrop'

interface StepCardProps {
  number: number
  icon: ComponentType<LucideProps>
  title: string
  description: string
  details: string[]
  index: number
}

function StepPreview({ number }: { number: number }) {
  if (number === 1) {
    return (
      <div className="bg-[#0B0B0E] border border-white/[0.08] rounded-xl p-3.5 sm:p-4 text-white space-y-3 font-sans">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-xs font-medium text-[#E4E0D8]">WhatsApp Live Chat</span>
          </div>
          <span className="text-[10px] bg-[#DFC191]/15 text-[#F8EAD0] border border-[#DFC191]/25 px-2 py-0.5 rounded-full font-medium">New Lead</span>
        </div>

        <div className="bg-white/[0.03] border border-white/[0.06] rounded-lg p-2.5 text-xs text-[#E4E0D8] space-y-1">
          <div className="flex justify-between text-[10px] text-[#8E8A82]">
            <span className="font-semibold text-white">Rohan Verma</span>
            <span>10:42 AM</span>
          </div>
          <p className="text-[11px] leading-relaxed">&ldquo;Hi, is the Handloom Silk Saree set available in M size? Need delivery by Friday.&rdquo;</p>
        </div>

        <div className="flex items-center justify-between bg-white/[0.04] border border-white/[0.08] rounded-lg p-2 text-xs">
          <div className="flex items-center gap-2">
            <UserPlus className="w-3.5 h-3.5 text-[#DFC191]" />
            <span className="text-[11px] font-medium text-[#E4E0D8]">Auto-saved to Lead Pipeline</span>
          </div>
          <span className="text-[10px] font-semibold text-[#F8EAD0] bg-[#DFC191]/15 px-2 py-0.5 rounded">#1042</span>
        </div>
      </div>
    )
  }

  if (number === 2) {
    return (
      <div className="bg-[#0B0B0E] border border-white/[0.08] rounded-xl p-3.5 sm:p-4 text-white space-y-3 font-sans">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
          <span className="text-xs font-medium text-[#E4E0D8]">Pipeline Stage Tracker</span>
          <span className="text-[10px] bg-[#DFC191]/15 text-[#F8EAD0] border border-[#DFC191]/25 px-2 py-0.5 rounded-full font-medium">3 Active Stages</span>
        </div>

        <div className="grid grid-cols-3 gap-1.5 text-center">
          <div className="bg-white/[0.03] border border-white/[0.08] rounded-lg p-2">
            <div className="text-[10px] text-[#8E8A82] font-semibold uppercase">Enquiry</div>
            <div className="text-sm font-semibold text-white">12</div>
          </div>
          <div className="bg-white/[0.03] border border-white/[0.08] rounded-lg p-2">
            <div className="text-[10px] text-[#8E8A82] font-semibold uppercase">Negotiating</div>
            <div className="text-sm font-semibold text-white">5</div>
          </div>
          <div className="bg-gradient-to-br from-[#F8EAD0] to-[#C49E66] text-[#09090B] rounded-lg p-2">
            <div className="text-[10px] text-[#3A3022] font-semibold uppercase">Converted</div>
            <div className="text-sm font-bold text-[#09090B]">28</div>
          </div>
        </div>

        <div className="flex items-center justify-between bg-white/[0.03] border border-white/[0.06] rounded-lg p-2 text-xs">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-[#DFC191]" />
            <span className="text-[11px] text-[#D8D4CC]">Follow-up alert sent for 2 leads</span>
          </div>
          <span className="text-[10px] font-medium text-[#F8EAD0]">Just now</span>
        </div>
      </div>
    )
  }

  if (number === 3) {
    return (
      <div className="bg-[#0B0B0E] border border-white/[0.08] rounded-xl p-3.5 sm:p-4 text-white space-y-2.5 font-sans">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
          <span className="text-xs font-medium text-[#E4E0D8] font-sans">1-Click Order Generation</span>
          <span className="text-[10px] bg-[#DFC191]/15 text-[#F8EAD0] border border-[#DFC191]/25 px-2 py-0.5 rounded-full font-medium">Smart Paste</span>
        </div>

        <div className="space-y-1.5 text-xs">
          <div className="flex justify-between bg-white/[0.03] p-2 rounded-md border border-white/[0.05]">
            <span className="text-[#8E8A82] text-[11px]">Customer:</span>
            <span className="text-white font-medium text-[11px]">Priya Sharma (Mumbai)</span>
          </div>
          <div className="flex justify-between bg-white/[0.03] p-2 rounded-md border border-white/[0.05]">
            <span className="text-[#8E8A82] text-[11px]">Product:</span>
            <span className="text-white font-medium text-[11px]">Designer Silk Saree (M)</span>
          </div>
          <div className="flex justify-between bg-gradient-to-r from-[#F8EAD0] to-[#DFC191] text-[#09090B] p-2 rounded-md items-center">
            <span className="font-semibold text-xs">Total Amount:</span>
            <span className="font-bold text-sm">₹1,499</span>
          </div>
        </div>
      </div>
    )
  }

  if (number === 4) {
    return (
      <div className="bg-[#0B0B0E] border border-white/[0.08] rounded-xl p-3.5 sm:p-4 text-white space-y-3 font-sans">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
          <div className="flex items-center gap-2">
            <Truck className="w-3.5 h-3.5 text-[#DFC191]" />
            <span className="text-xs font-medium text-[#E4E0D8]">Shipment Dispatch</span>
          </div>
          <span className="text-[10px] bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 px-2 py-0.5 rounded-full font-medium">In Transit</span>
        </div>

        <div className="bg-white/[0.03] border border-white/[0.06] rounded-lg p-2.5 text-xs space-y-2">
          <div className="flex justify-between text-[11px]">
            <span className="text-[#8E8A82]">AWB: <strong className="text-white">BLUEDART-9042</strong></span>
            <span className="text-[#F8EAD0] font-medium">Out for Delivery</span>
          </div>
          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
            <div className="bg-gradient-to-r from-[#C49E66] to-[#F8EAD0] h-full w-4/5 rounded-full" />
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 bg-white/[0.04] border border-white/[0.08] rounded-lg p-2 text-[#F5F2EB] text-xs font-medium">
          <Send className="w-3.5 h-3.5 text-[#DFC191]" />
          <span>Auto WhatsApp Tracking Link Sent</span>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-[#0B0B0E] border border-white/[0.08] rounded-xl p-3.5 sm:p-4 text-white space-y-3 font-sans">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-3.5 h-3.5 text-[#DFC191]" />
          <span className="text-xs font-medium text-[#E4E0D8]">Profit Analytics</span>
        </div>
        <span className="text-[10px] bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 px-2 py-0.5 rounded-full font-medium">+24% This Month</span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="bg-white/[0.03] border border-white/[0.06] p-2.5 rounded-lg">
          <div className="text-[10px] text-[#8E8A82] flex items-center gap-1">
            <DollarSign className="w-3 h-3 text-[#DFC191]" /> Net Profit
          </div>
          <div className="text-base font-semibold text-white">₹42,850</div>
        </div>
        <div className="bg-white/[0.03] border border-white/[0.06] p-2.5 rounded-lg">
          <div className="text-[10px] text-[#8E8A82]">Total Orders</div>
          <div className="text-base font-semibold text-white">142</div>
        </div>
      </div>

      <div className="bg-white/[0.04] border border-white/[0.08] rounded-lg p-2 text-[11px] text-[#D8D4CC] flex justify-between items-center">
        <span>Top Selling Product:</span>
        <strong className="text-[#F8EAD0]">Anarkali Suits (42 sold)</strong>
      </div>
    </div>
  )
}

function StepCard({
  number,
  icon: Icon,
  title,
  description,
  details,
  index
}: StepCardProps) {
  return (
    <div
      className="sticky luxury-glass-card rounded-[24px] p-3.5 sm:p-5 mb-8 sm:mb-14 group min-h-[340px] flex flex-col justify-center"
      style={{
        top: `calc(90px + ${index * 28}px)`,
        zIndex: index + 1
      }}
    >
      {/* Outer Box containing 2 Inner Boxes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">

        {/* Left Inner Box (Dark Smoked Content Container) */}
        <div className="lg:col-span-7 bg-[#0E0E11]/95 border border-white/[0.07] rounded-[16px] p-5 sm:p-6 flex flex-col justify-between space-y-4">
          {/* Header & Step Badge */}
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#DFC191]/12 border border-[#DFC191]/28 text-[#DFC191] flex items-center justify-center p-2.5 transition-transform duration-300 group-hover:scale-105">
              <Icon className="w-5 h-5" />
            </div>
            <span className="inline-flex items-center justify-center text-center px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold tracking-[0.14em] leading-none bg-[#DFC191]/14 text-[#F8EAD0] border border-[#DFC191]/30">
              STEP 0{number}
            </span>
          </div>

          {/* Title & Description */}
          <div className="space-y-2">
            <h3 className="text-base sm:text-xl font-semibold text-white leading-snug tracking-tight">
              {title}
            </h3>
            <p className="text-xs sm:text-[13px] text-[#9E9A92] leading-relaxed font-normal">
              {description}
            </p>
          </div>

          {/* Key Details Checklist */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3.5 border-t border-white/[0.08]">
            {details.map((detail, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs text-[#E4E0D8] font-medium">
                <div className="w-4 h-4 rounded-full border border-[#DFC191]/35 bg-[#DFC191]/12 text-[#F8EAD0] flex items-center justify-center flex-shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </div>
                <span className="text-xs truncate">{detail}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Inner Box (Visual Preview Graphic Container) */}
        <div className="lg:col-span-5 bg-[#08080A] rounded-[16px] border border-white/[0.08] p-4 sm:p-5 flex flex-col justify-center shadow-inner overflow-hidden relative">
          <div
            className="absolute inset-0 pointer-events-none opacity-45"
            style={{ background: 'radial-gradient(ellipse at top right, rgba(223, 193, 145, 0.16) 0%, transparent 68%)' }}
          />
          <div className="relative z-10">
            <StepPreview number={number} />
          </div>
        </div>

      </div>
    </div>
  )
}

export default function HowItWorksSection() {
  const [showDemo, setShowDemo] = useState(false)

  const steps = [
    {
      number: 1,
      icon: MessageSquare,
      title: 'Capture & Organize WhatsApp Enquiries',
      description: 'When customer leads message you on WhatsApp or Instagram, capture their details instantly into your central sales pipeline. Stop letting inquiries get lost in endless chat histories or forgotten in daily message chaos.',
      details: [
        'Auto-Save Name & Phone',
        'Organized Lead Pipeline',
        'Follow-up Notifications',
        'Categorize Lead Urgency'
      ],
    },
    {
      number: 2,
      icon: CheckCircle2,
      title: 'Track & Manage Pipeline Status',
      description: 'Effortlessly track every customer through your sales funnel. Move leads seamlessly from "New Enquiry" to "Negotiating" to "Converted" with a single tap, ensuring clear visibility over all pending sales opportunities.',
      details: [
        'Visual Kanban Pipeline',
        'Filter Leads by Stage',
        'Automated Activity Logs',
        'Smart Follow-up Reminders'
      ],
    },
    {
      number: 3,
      icon: Copy,
      title: '1-Click Order Conversion via AI Smart Paste',
      description: 'When a customer confirms their purchase, copy-paste their raw WhatsApp address directly into Slateduo. Our AI Smart Paste extracts Name, Phone, Delivery Address, PIN Code, and Items in seconds with zero manual typing.',
      details: [
        'AI Address & PIN Extraction',
        'Zero Typing Error Rate',
        'Auto Product & Cost Sync',
        'Instant Invoice & GST Billing'
      ],
    },
    {
      number: 4,
      icon: Package,
      title: 'Streamline Packaging, Shipping & Delivery',
      description: 'Keep full control over every order from packaging to final courier dispatch. Send automated WhatsApp dispatch updates and real-time tracking links directly to your buyers so they stay informed at every step.',
      details: [
        'Courier & AWB Tracking',
        'Auto WhatsApp Updates',
        'One-Click Status Change',
        'Prepaid & COD Verification'
      ],
    },
    {
      number: 5,
      icon: BarChart3,
      title: 'Monitor Real-Time Net Profit & Business Analytics',
      description: 'Gain complete clarity on your financial growth with real-time profit analytics dashboards. Track your exact net profit after product supplier costs, shipping fees, top-selling items, and repeat customer rates.',
      details: [
        'Live Net Profit Tracking',
        'Top Selling Product Stats',
        'Margin & Cost Breakdowns',
        'One-Click Data Exports'
      ],
    },
  ]

  return (
    <>
      <section id="workflow" className="relative py-20 md:py-28 [overflow-x:clip] bg-[#060608] text-white">
        <LuxurySilkBackdrop variant="subtle" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header — Editorial Luxury Serif */}
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18 space-y-3">
            <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] uppercase text-[#C9B38C]">
              BUSINESS FLOW
            </p>

            <h2 className="font-editorial text-3xl md:text-4xl lg:text-[52px] font-medium text-[#F5F2EB] tracking-[-0.02em] leading-[1.1]">
              From Chaos to{' '}
              <span className="italic text-white font-normal">
                Clarity.
              </span>
            </h2>

            <p className="text-xs sm:text-sm text-[#9E9A92] max-w-2xl mx-auto leading-relaxed">
              A simple 5-step workflow built for online sellers, D2C brands, and boutiques.<br className="hidden sm:inline" />
              Start with a clean slate. Run as a Duo.
            </p>
          </div>

          {/* Sticky Stacked Cards Container (5 Boxes coming bottom to top over each other) */}
          <div className="max-w-5xl mx-auto relative mb-20 sm:mb-28">
            {steps.map((step, idx) => (
              <StepCard
                key={step.number}
                {...step}
                index={idx}
              />
            ))}
          </div>

          {/* Bottom Wide CTA Banner — Draped Champagne Gold Silk on Obsidian */}
          <div id="cta-banner" className="relative rounded-[28px] overflow-hidden border border-[#DFC191]/28 p-8 sm:p-16 text-center bg-[#08080A] text-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.95)]">
            <LuxurySilkBackdrop variant="banner" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] uppercase text-[#C9B38C]">
                GET STARTED TODAY
              </p>

              <h3 className="font-editorial text-2xl sm:text-4xl font-medium text-[#F5F2EB] leading-tight tracking-[-0.02em]">
                Stop Running Your Business on a Notepad.
              </h3>

              <p className="text-xs sm:text-sm text-[#A3A09A] max-w-xl mx-auto leading-relaxed">
                Less operating. More growing. Launch your autonomous Slateduo workspace in under 2 minutes.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
                <Link href="/signup" className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto px-7 py-3.5 luxury-gold-btn rounded-full font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 group/btn cursor-pointer">
                    <span>Start for free</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </Link>

                <button
                  onClick={() => setShowDemo(true)}
                  className="w-full sm:w-auto px-7 py-3.5 luxury-glass-btn rounded-full font-medium text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <PlayCircle className="w-4 h-4 text-[#DFC191]" />
                  <span>Watch Demo</span>
                </button>
              </div>

              <div className="flex items-center justify-center gap-5 sm:gap-7 pt-3 text-[11px] font-medium text-[#A3A09A]">
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#DFC191]" /> Free Forever Plan</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#DFC191]" /> No Credit Card Required</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      <AnimatedDemoModal open={showDemo} onClose={() => setShowDemo(false)} />
    </>
  )
}
