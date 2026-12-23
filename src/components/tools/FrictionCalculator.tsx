'use client'

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Calculator, Clock, IndianRupee, Layers, Sparkles } from 'lucide-react'

const FEE_PRESETS = [
  { label: '0% (WhatsApp / Manual)', rate: 0 },
  { label: '2% (Third-Party Surcharge)', rate: 2 },
  { label: '3.99% (Per-Order Fee Builder)', rate: 3.99 },
  { label: '5% (Marketplace Cut)', rate: 5 },
]

export function FrictionCalculator() {
  const [monthlyOrders, setMonthlyOrders] = useState(120)
  const [avgOrderValue, setAvgOrderValue] = useState(1450)
  const [manualMinutesPerOrder, setManualMinutesPerOrder] = useState(8)
  const [platformFeeRate, setPlatformFeeRate] = useState(2)

  const results = useMemo(() => {
    const monthlyGmv = monthlyOrders * avgOrderValue
    const annualGmv = monthlyGmv * 12

    // Automated storefront + Smart Paste trims ~75% of manual DM/sheet/courier typing
    const manualHoursPerMonth = (monthlyOrders * manualMinutesPerOrder) / 60
    const hoursSavedPerMonth = Math.round(manualHoursPerMonth * 0.75 * 10) / 10
    const hoursSavedPerYear = Math.round(hoursSavedPerMonth * 12)

    const monthlyCommissionLost = Math.round((monthlyGmv * platformFeeRate) / 100)
    const annualCommissionSaved = monthlyCommissionLost * 12

    // Average 6 manual steps per DM order eliminated (price reply, UPI proof, address re-type, sheet, invoice, courier)
    const manualStepsEliminated = monthlyOrders * 6

    let recommendedTier = {
      name: 'Slateduo Starter',
      price: '₹0 / mo',
      reason: 'Covers up to 25 monthly orders free forever with storefront, CRM & invoicing.',
    }
    if (monthlyOrders > 25 && monthlyOrders <= 50) {
      recommendedTier = {
        name: 'Slateduo Booster',
        price: '₹299 / mo',
        reason: 'Ideal for 26–50 monthly orders with variants, CRM, and 0% order commission.',
      }
    } else if (monthlyOrders > 50 && monthlyOrders <= 400) {
      recommendedTier = {
        name: 'Slateduo Growth Pro',
        price: '₹699 / mo',
        reason: 'Unlimited orders & products, own custom domain + SSL, Razorpay direct & Shiprocket.',
      }
    } else if (monthlyOrders > 400) {
      recommendedTier = {
        name: 'Slateduo Autopilot AI',
        price: '₹1,999 / mo',
        reason: 'Built for high-volume brands needing Headless APIs, automation, and priority support.',
      }
    }

    return {
      monthlyGmv,
      annualGmv,
      hoursSavedPerMonth,
      hoursSavedPerYear,
      monthlyCommissionLost,
      annualCommissionSaved,
      manualStepsEliminated,
      recommendedTier,
    }
  }, [monthlyOrders, avgOrderValue, manualMinutesPerOrder, platformFeeRate])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Controls Column */}
      <div className="lg:col-span-6 rounded-2xl border border-white/[0.09] bg-[#0B0B0E] p-5 sm:p-7 space-y-6">
        <div className="flex items-center gap-2.5 pb-4 border-b border-white/[0.08]">
          <div className="w-9 h-9 rounded-xl bg-[#DFC191]/15 border border-[#DFC191]/30 flex items-center justify-center text-[#DFC191]">
            <Calculator className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-white">Your Current Operations Profile</h2>
            <p className="text-xs text-[#8E8A82]">Adjust sliders to model your monthly store volume</p>
          </div>
        </div>

        {/* Monthly Orders */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="calc-orders" className="font-medium text-[#D8D4CC]">
              Monthly Orders
            </label>
            <span className="font-mono-tech text-sm font-semibold text-[#F8EAD0] tabular-nums shrink-0 whitespace-nowrap">
              {monthlyOrders.toLocaleString('en-IN')} orders/mo
            </span>
          </div>
          <input
            id="calc-orders"
            type="range"
            min={10}
            max={1500}
            step={10}
            value={monthlyOrders}
            onChange={(e) => setMonthlyOrders(Number(e.target.value))}
            className="w-full accent-[#DFC191] cursor-pointer"
          />
          <div className="flex justify-between font-mono-tech text-[10px] text-[#75716A]">
            <span>10</span>
            <span>500</span>
            <span>1,500+</span>
          </div>
        </div>

        {/* Average Order Value */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="calc-aov" className="font-medium text-[#D8D4CC]">
              Average Order Value (INR)
            </label>
            <span className="font-mono-tech text-sm font-semibold text-[#F8EAD0] tabular-nums">
              ₹{avgOrderValue.toLocaleString('en-IN')}
            </span>
          </div>
          <input
            id="calc-aov"
            type="range"
            min={300}
            max={10000}
            step={50}
            value={avgOrderValue}
            onChange={(e) => setAvgOrderValue(Number(e.target.value))}
            className="w-full accent-[#DFC191] cursor-pointer"
          />
          <div className="flex justify-between font-mono-tech text-[10px] text-[#75716A]">
            <span>₹300</span>
            <span>₹5,000</span>
            <span>₹10,000</span>
          </div>
        </div>

        {/* Manual Minutes per Order */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="calc-mins" className="font-medium text-[#D8D4CC]">
              Manual Minutes Spent per Order (DMs, sheets, shipping)
            </label>
            <span className="font-mono-tech text-sm font-semibold text-[#F8EAD0] tabular-nums shrink-0 whitespace-nowrap">
              {manualMinutesPerOrder} mins
            </span>
          </div>
          <input
            id="calc-mins"
            type="range"
            min={2}
            max={20}
            step={1}
            value={manualMinutesPerOrder}
            onChange={(e) => setManualMinutesPerOrder(Number(e.target.value))}
            className="w-full accent-[#DFC191] cursor-pointer"
          />
          <div className="flex justify-between font-mono-tech text-[10px] text-[#75716A]">
            <span>2 min</span>
            <span>10 min</span>
            <span>20 min</span>
          </div>
        </div>

        {/* Platform Commission Rate */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[#D8D4CC]">Current Platform Per-Order Cut</span>
            <span className="font-mono-tech text-sm font-semibold text-[#F8EAD0] tabular-nums">
              {platformFeeRate}%
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {FEE_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setPlatformFeeRate(preset.rate)}
                className={`px-3 py-2 rounded-xl border text-left text-[11px] font-medium transition-all cursor-pointer ${
                  platformFeeRate === preset.rate
                    ? 'border-[#DFC191]/60 bg-[#DFC191]/12 text-[#F8EAD0]'
                    : 'border-white/[0.08] bg-white/[0.02] text-[#A6A39C] hover:border-white/[0.18]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Output Column */}
      <div className="lg:col-span-6 space-y-4">
        <div className="rounded-2xl border border-[#DFC191]/30 bg-gradient-to-b from-[#13120F] to-[#0A0A0D] p-5 sm:p-7 space-y-5">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#DFC191]">
              ESTIMATED ANNUAL IMPACT
            </span>
            <span className="font-mono-tech text-[11px] text-[#8E8A82]">
              GMV ₹{results.monthlyGmv.toLocaleString('en-IN')}/mo
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[11px] text-[#A6A39C]">
                <IndianRupee className="w-3.5 h-3.5 text-[#DFC191]" />
                <span>Commission Saved / Year</span>
              </div>
              <div className="font-mono-tech text-2xl sm:text-3xl font-bold text-white tabular-nums">
                ₹{results.annualCommissionSaved.toLocaleString('en-IN')}
              </div>
              <p className="text-[11px] text-[#8E8A82]">
                ₹{results.monthlyCommissionLost.toLocaleString('en-IN')}/mo kept at 0% Slateduo fee
              </p>
            </div>

            <div className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[11px] text-[#A6A39C]">
                <Clock className="w-3.5 h-3.5 text-[#DFC191]" />
                <span>Hours Reclaimed / Year</span>
              </div>
              <div className="font-mono-tech text-2xl sm:text-3xl font-bold text-white tabular-nums">
                {results.hoursSavedPerYear.toLocaleString('en-IN')} hrs
              </div>
              <p className="text-[11px] text-[#8E8A82]">
                ~{results.hoursSavedPerMonth} hrs/month freed from manual DM &amp; sheet work
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 min-w-0">
              <Layers className="w-4 h-4 text-[#DFC191] shrink-0" />
              <span className="text-xs text-[#D8D4CC]">Manual copy-paste &amp; proof-check steps eliminated</span>
            </div>
            <span className="font-mono-tech text-sm font-semibold text-[#F8EAD0] shrink-0 tabular-nums">
              {results.manualStepsEliminated.toLocaleString('en-IN')}/mo
            </span>
          </div>

          {/* Recommended Plan Card */}
          <div className="rounded-xl border border-[#DFC191]/35 bg-[#DFC191]/[0.07] p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F8EAD0]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Recommended Tier: {results.recommendedTier.name}</span>
              </div>
              <span className="font-mono-tech text-xs font-bold text-white">
                {results.recommendedTier.price}
              </span>
            </div>
            <p className="text-xs text-[#C9C5BC] leading-relaxed">{results.recommendedTier.reason}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <Link
              href="/signup"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full luxury-gold-btn text-xs font-semibold"
            >
              <span>Launch Free Storefront</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full luxury-glass-btn text-xs font-medium"
            >
              <span>Compare All Plans</span>
            </Link>
          </div>
        </div>

        <p className="text-[11px] text-[#75716A] leading-relaxed px-1">
          * Estimates model standard 0% platform order commission on Slateduo (standard payment gateway charges from your own Razorpay account still apply for online card/UPI transactions). Time savings estimate assumes 75% reduction in manual DM typing, screenshot checks, and courier re-entry.
        </p>
      </div>
    </div>
  )
}
