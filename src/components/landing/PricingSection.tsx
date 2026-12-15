'use client'

import { Check, Send, TrendingUp, BotIcon, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { LuxurySilkBackdrop } from './LuxurySilkBackdrop'

interface PricingCardProps {
  name: string
  badge?: string
  launchingSoon?: boolean
  price: string
  period?: string
  subtitle: string
  description?: string
  features: string[]
  popular?: boolean
  note?: string
  icon: React.ReactNode
  buttonText?: string
  planParam?: string
}

function PricingCard({
  name,
  launchingSoon,
  price,
  period = '/mo',
  subtitle,
  description,
  features,
  popular,
  note,
  icon,
  buttonText = 'Get Started',
  planParam,
}: PricingCardProps) {
  return (
    <div
      className={`relative p-6 md:px-8 md:py-11 lg:py-12 rounded-2xl transition-all duration-300 flex flex-col h-full ${
        popular
          ? 'luxury-gold-card text-white lg:scale-[1.03] z-10'
          : 'luxury-glass-card text-white'
      }`}
    >
      {/* Top Badge for Popular */}
      {popular && (
        <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 z-20">
          <div className="bg-gradient-to-r from-[#F8EAD0] via-[#DFC191] to-[#C49E66] text-[#09090B] px-4 py-1 rounded-full text-[10px] font-bold tracking-[0.14em] uppercase flex items-center gap-1.5 shadow-[0_6px_22px_rgba(212,180,131,0.45)]">
            <span>MOST POPULAR</span>
          </div>
        </div>
      )}

      {/* Top Badge for Launching Soon */}
      {launchingSoon && (
        <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 z-20">
          <div className="bg-[#161513] text-[#DFC191] border border-[#DFC191]/30 px-3.5 py-1 rounded-full text-[10px] font-semibold tracking-[0.14em] uppercase flex items-center gap-1.5">
            <span>AUTOPILOT AI</span>
          </div>
        </div>
      )}

      {/* Card Header */}
      <div className="mb-5 md:mb-6">
        <div className="flex items-center gap-3 mb-2.5">
          <div className="inline-flex flex-shrink-0">
            {icon}
          </div>
          <h3 className="text-xl font-semibold tracking-tight text-white">{name}</h3>
        </div>

        <div className="space-y-0.5">
          <p className={`text-xs font-medium ${popular ? 'text-[#F5E4C3]' : 'text-[#E4E0D8]'}`}>{subtitle}</p>
          {description && <p className="text-[11px] text-[#9A968E]">{description}</p>}
        </div>
      </div>

      {/* Price */}
      <div className="mb-5 md:mb-6">
        <div className="flex items-baseline gap-1">
          <span className="text-3xl md:text-4xl font-semibold tracking-tight text-white" style={{ fontFamily: 'sans-serif' }}>
            {price}
          </span>
          <span className="font-medium text-xs ml-1 text-[#9A968E]">
            {period}
          </span>
        </div>
      </div>

      {/* Action Button */}
      <div className="mb-6 md:mb-8">
        <Link href={launchingSoon ? '#notify' : `/signup?plan=${planParam || name.toLowerCase()}`} className="w-full block">
          <button
            className={`w-full py-2.5 px-4 rounded-full font-semibold text-xs transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 ${
              popular
                ? 'luxury-gold-btn'
                : 'bg-[#DFC191]/12 hover:bg-[#DFC191]/22 text-[#F8EAD0] border border-[#DFC191]/28'
            }`}
          >
            <span>{launchingSoon ? 'Join Waitlist' : buttonText}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </Link>
      </div>

      {/* Features Divider */}
      <div className={`border-t mb-5 md:mb-6 ${popular ? 'border-[#DFC191]/25' : 'border-white/[0.09]'}`} />

      {/* Features List */}
      <div className="space-y-2.5 md:space-y-3.5 flex-grow">
        {features.map((feature, idx) => (
          <div key={idx} className="flex items-center gap-2.5 group">
            <div className={`flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center ${
              popular
                ? 'bg-[#DFC191]/20 text-[#F8EAD0] border border-[#DFC191]/40'
                : 'bg-white/[0.08] text-[#DFC191]'
            }`}>
              <Check className="w-2.5 h-2.5" strokeWidth={3} />
            </div>
            <span className="text-xs transition-colors font-medium text-[#D8D4CC] group-hover:text-white">
              {feature}
            </span>
          </div>
        ))}
      </div>

      {/* Footer Note */}
      {note && (
        <div className={`mt-5 md:mt-6 pt-3.5 border-t text-center ${popular ? 'border-[#DFC191]/25' : 'border-white/[0.08]'}`}>
          <small className="text-[11px] font-medium text-[#9A968E]">
            {note}
          </small>
        </div>
      )}
    </div>
  )
}

export default function PricingSection() {
  const plans = [
    {
      name: 'Slateduo Starter',
      planParam: 'free',
      price: '₹0',
      subtitle: 'Perfect for launching online',
      description: 'Launch your business storefront free with 0% commission.',
      note: 'Includes 25 completed orders/month',
      icon: (
        <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.12] text-[#DFC191] flex items-center justify-center">
          <Send className="w-4 h-4" />
        </div>
      ),
      features: [
        'Instant Storefront (yourshop.slateduo.com)',
        'Orders, Products & Customers',
        'WhatsApp Smart Paste',
        'Automated Invoice Generator',
        'Real-Time Analytics',
        'Email Support',
      ],
    },
    {
      name: 'Slateduo Growth Pro',
      planParam: 'professional',
      price: '₹699',
      subtitle: 'For growing brands & boutiques',
      description: 'Connect your custom domain, couriers, and scale without limits.',
      popular: true,
      icon: (
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F8EAD0] to-[#C49E66] text-[#09090B] flex items-center justify-center shadow-[0_0_20px_rgba(223,193,145,0.3)]">
          <TrendingUp className="w-4 h-4" />
        </div>
      ),
      features: [
        'Everything in Starter',
        'Unlimited Orders & Products',
        'Own Custom Domain + Free SSL',
        'Own Razorpay & Direct UPI',
        '1-Click Shiprocket Dispatch',
        'Profit & Expense Tracking',
        'Priority Support',
      ],
    },
    {
      name: 'Slateduo Autopilot AI',
      planParam: 'business',
      price: '₹1,999',
      subtitle: 'You bring the customers. Slateduo runs 24×7.',
      description: 'Automate sales, support, and order operations on autopilot.',
      launchingSoon: true,
      icon: (
        <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.12] text-[#DFC191] flex items-center justify-center">
          <BotIcon className="w-4 h-4" />
        </div>
      ),
      features: [
        '24/7 WhatsApp AI Sales Agent',
        'Live Stock & Variant AI Checks',
        'Natural Multilingual Replies',
        'Auto-CRM Enquiry Follow-Ups',
        'Instant Customer Support',
        'Automated Order Handling',
        'Headless Commerce APIs',
        'Dedicated Priority Support',
      ],
    },
  ]

  return (
    <section id="pricing" className="py-20 md:py-28 bg-[#060608] text-white relative overflow-hidden border-b border-white/[0.08]">
      {/* Draped Champagne Gold Silk Waves */}
      <LuxurySilkBackdrop variant="waves" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header — Editorial Luxury Serif */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] uppercase text-[#C9B38C]">
            PRICING
          </p>
          <h2 className="font-editorial text-3xl md:text-4xl lg:text-[52px] font-medium text-[#F5F2EB] tracking-[-0.02em] leading-[1.1]">
            Simple &amp; <span className="italic text-white font-normal">Transparent Pricing.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#9E9A92]">
            Choose a plan that fits your business stage. 0% order commission, no hidden fees, cancel anytime.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto items-stretch mb-4">
          {plans.map((plan) => (
            <PricingCard
              key={plan.name}
              {...plan}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
