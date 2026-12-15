"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Users,
  ShoppingBag,
  Play,
  Star,
  Zap,
  ShieldCheck,
  Bell,
  Search,
  Home,
  PieChart,
  MessageSquare,
  User,
  Wallet,
  LayoutDashboard,
  Package,
  BarChart3,
  Settings
} from 'lucide-react'
import { AnimatedDemoModal } from '@/components/demo/AnimatedDemoModal'
import NextImage from 'next/image'
import { motion } from 'framer-motion'
import { IosSpinner } from '@/components/ui/ios-spinner'
import { LuxurySilkBackdrop } from './LuxurySilkBackdrop'

export default function HeroSection() {
  const router = useRouter()
  const [showDemo, setShowDemo] = useState(false)
  const [navigating, setNavigating] = useState(false)

  const handleStartFree = () => {
    setNavigating(true)
    router.push('/signup')
  }

  return (
    <>
      {/* iOS Spinner overlay — shown centered on page while navigating */}
      {navigating && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
          <IosSpinner size="xl" className="text-[#F5E4C3]" />
        </div>
      )}

      <section className="relative pt-16 pb-0 lg:pt-28 lg:pb-24 overflow-hidden bg-[#060608] text-white border-b border-white/[0.08]">
        {/* Sweeping Champagne Silk Lighting */}
        <LuxurySilkBackdrop variant="hero" />

        {/* Mobile Block — full width, outside container */}
        <div className="relative z-10 block lg:hidden">

          {/* TOP: Text content — padded */}
          <div className="px-5 pt-10 pb-8 space-y-5">
            <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#C9B38C]">
              BUSINESS OPERATING SYSTEM
            </p>

            <h1 className="font-apple-display text-[36px] sm:text-[42px] md:text-5xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#F5F5F7]">
              You bring the customers.
              <span className="block mt-1.5 bg-gradient-to-r from-white via-[#F5E4C3] to-[#C9B38C] bg-clip-text text-transparent">
                Slateduo runs the business.
              </span>
            </h1>

            <p className="font-apple-display text-[13px] md:text-sm max-w-xl leading-relaxed tracking-[-0.01em] text-[#A1A1A6] pr-2">
              Start with a clean slate. Run as a Duo. The autonomous business operations platform built for online sellers, D2C brands, boutiques, and growing businesses.
            </p>

            <div className="flex flex-wrap gap-1.5">
              {[
                { icon: Zap, text: 'Set Up in 2 Mins' },
                { icon: ShieldCheck, text: 'Encrypted & Secure' },
                { icon: Users, text: '24/7 Autopilot' },
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.10] text-[10px] text-[#D8D4CC]">
                  <feature.icon className="w-2.5 h-2.5 text-[#DFC191]" />
                  <span>{feature.text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1 w-full">
              <button
                onClick={handleStartFree}
                disabled={navigating}
                className="px-6 py-3 w-full justify-center luxury-gold-btn rounded-full font-semibold text-sm flex items-center gap-2 group/btn cursor-pointer disabled:opacity-80"
              >
                {navigating ? (
                  <IosSpinner size="sm" className="text-[#09090B]" />
                ) : (
                  <span className="flex items-center gap-1.5">
                    Start for free
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                  </span>
                )}
              </button>
              <button
                onClick={() => setShowDemo(true)}
                className="px-5 py-3 luxury-glass-btn rounded-full font-medium text-sm flex items-center justify-center gap-2 group w-full cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 text-[#DFC191] fill-[#DFC191]" />
                Watch Demo
              </button>
            </div>
          </div>

          {/* BOTTOM: Dark Luxury Phone section */}
          <div className="relative overflow-hidden rounded-t-[32px] bg-[#0B0B0D]/90 border-t border-[#DFC191]/20" style={{ height: '450px' }}>
            <div
              className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-[320px] h-[200px] rounded-full opacity-50"
              style={{ background: 'radial-gradient(ellipse at center, rgba(223, 193, 145, 0.22) 0%, transparent 70%)' }}
            />

            {/* Floating: Sales Up */}
            <motion.div
              className="absolute top-6 right-5 z-30"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="luxury-glass-card px-3 py-2 rounded-2xl">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-[#F7E8CC] to-[#C49E66] flex items-center justify-center">
                    <TrendingUp className="w-3.5 h-3.5 text-[#09090B]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-white">Sales Up</p>
                    <p className="text-[9px] text-[#DFC191] font-medium">+24% today</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating: Order Confirmed */}
            <motion.div
              className="absolute bottom-8 left-5 z-30"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <div className="luxury-glass-card px-3 py-2 rounded-2xl">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#F7E8CC] to-[#C49E66] flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-[#09090B]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-white">Order Confirmed</p>
                    <p className="text-[9px] text-[#A8A49C]">₹2,450 received</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Phone mockup — obsidian champagne titanium frame */}
            <div className="absolute inset-x-0 top-0 flex justify-center pt-8">
              <div className="relative" style={{ transform: 'scale(0.88)', transformOrigin: 'top center' }}>
                <div
                  className="relative bg-gradient-to-br from-[#D4B483]/50 via-[#423D35] to-[#1D1B18] p-[2.5px] rounded-[54px] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.9),0_0_40px_-15px_rgba(212,180,131,0.25)]"
                  style={{ width: '280px', height: '590px' }}
                >
                  <div className="w-full h-full rounded-[51.5px] bg-[#141416] p-[2px]">
                    <div className="w-full h-full rounded-[49.5px] bg-black p-[1px]">
                      <div className="relative w-full h-full rounded-[48.5px] overflow-hidden bg-[#0A0A0C]">
                        {/* Dynamic Island */}
                        <div className="absolute top-0 left-0 right-0 z-50 pt-[11px]">
                          <div className="relative flex items-center justify-between px-4">
                            <span className="text-[13px] font-semibold text-[#F5F2EB] tracking-tight">9:41</span>
                            <div className="absolute left-1/2 -translate-x-1/2">
                              <div className="w-[82px] h-[26px] bg-black rounded-[20px] border border-white/10 flex items-center gap-2 px-3">
                                <div className="w-[10px] h-[10px] rounded-full bg-[#1a1a1a] ring-[1.5px] ring-[#2a2a2a]" />
                                <div className="w-[6px] h-[6px] rounded-full bg-[#111]" />
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              <span className="text-[11px] font-semibold text-[#F5F2EB]">5G</span>
                              <div className="flex items-center">
                                <div className="w-[22px] h-[11px] border-[1.5px] border-[#F5F2EB] rounded-[3px] flex items-center p-[1.5px]">
                                  <div className="h-full w-[80%] bg-[#DFC191] rounded-[1.5px]" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Dark Luxury Screen Content */}
                        <div className="h-full w-full bg-gradient-to-b from-[#111114] via-[#0A0A0C] to-[#08080A] flex flex-col text-white">
                          <div className="h-[48px]" />
                          <div className="px-4 pt-3 pb-2 flex justify-between items-center">
                            <div className="flex items-center gap-2.5">
                              <div className="w-[38px] h-[38px] rounded-[12px] bg-[#161513] flex items-center justify-center overflow-hidden border border-[#DFC191]/30">
                                <NextImage src="/logo-mark.svg" alt="Slateduo" width={22} height={22} className="w-[22px] h-[22px] object-contain" />
                              </div>
                              <div>
                                <p className="text-[10px] text-[#9A968E] leading-tight">Welcome back</p>
                                <p className="text-[13px] font-semibold text-[#F5F2EB] leading-tight">Rahul Krishnan</p>
                              </div>
                            </div>
                            <div className="relative w-[34px] h-[34px] rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center">
                              <Bell className="w-[15px] h-[15px] text-[#DFC191]" />
                              <div className="absolute -top-0.5 -right-0.5 w-[15px] h-[15px] bg-[#DFC191] rounded-full flex items-center justify-center border border-[#0A0A0C]">
                                <span className="text-[8px] font-bold text-[#09090B]">3</span>
                              </div>
                            </div>
                          </div>

                          <div className="px-4 py-2">
                            <div className="flex items-center gap-2 px-3 py-[9px] bg-white/[0.04] border border-white/[0.08] rounded-[12px]">
                              <Search className="w-[14px] h-[14px] text-[#8E8A82]" />
                              <span className="text-[11px] text-[#8E8A82]">Search orders, customers...</span>
                            </div>
                          </div>

                          <div className="mx-4 mt-1 p-4 rounded-[18px] bg-gradient-to-br from-[#231D15] via-[#131210] to-[#0D0D0F] border border-[#DFC191]/35 text-white shadow-lg relative overflow-hidden">
                            <div className="relative z-10">
                              <div className="flex items-center justify-between">
                                <span className="text-[#C8B99D] text-[10px] font-medium">Total Revenue</span>
                                <span className="text-[9px] font-semibold text-[#09090B] bg-[#DFC191] px-2 py-0.5 rounded-full">+24.5%</span>
                              </div>
                              <h3 className="text-[26px] font-semibold tracking-tight leading-none mt-1.5 text-white">₹48,500</h3>
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-2 px-4 py-3">
                            {[
                              { icon: ShoppingBag, value: '156', label: 'Orders' },
                              { icon: Users, value: '847', label: 'Customers' },
                              { icon: Wallet, value: '₹18K', label: 'Profit' },
                            ].map((stat, i) => (
                              <div key={i} className="bg-white/[0.04] p-2.5 rounded-[12px] border border-white/[0.08]">
                                <div className="w-[26px] h-[26px] rounded-[8px] bg-[#DFC191]/12 border border-[#DFC191]/25 flex items-center justify-center mb-1.5">
                                  <stat.icon className="w-[13px] h-[13px] text-[#DFC191]" />
                                </div>
                                <div className="text-[14px] font-semibold text-white leading-none">{stat.value}</div>
                                <div className="text-[9px] text-[#8E8A82] mt-0.5">{stat.label}</div>
                              </div>
                            ))}
                          </div>

                          {/* Bottom nav bar inside mobile mockup */}
                          <div className="mt-auto px-4 pb-3">
                            <div className="flex items-center justify-around py-2 bg-white/[0.04] rounded-[16px] border border-white/[0.08]">
                              {[
                                { icon: Home, label: 'Home', active: true },
                                { icon: ShoppingBag, label: 'Orders', active: false },
                                { icon: PieChart, label: 'Stats', active: false },
                                { icon: MessageSquare, label: 'Chat', active: false },
                                { icon: User, label: 'Profile', active: false },
                              ].map((item, i) => (
                                <div key={i} className={`flex flex-col items-center gap-[2px] ${item.active ? 'text-[#DFC191]' : 'text-[#6F6C66]'}`}>
                                  <item.icon className="w-[15px] h-[15px]" />
                                  <span className="text-[7px] font-medium">{item.label}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>{/* end mobile-only block */}

        {/* Desktop container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hidden lg:grid lg:grid-cols-12 lg:gap-10 items-center min-h-[600px]">

            {/* LEFT: Editorial Luxury Copy */}
            <div className="lg:col-span-6 space-y-7 text-left">
              <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#C9B38C]">
                BUSINESS OPERATING SYSTEM
              </p>

              <h1 className="font-apple-display text-[48px] xl:text-[58px] font-semibold tracking-[-0.038em] text-[#F5F5F7] leading-[1.05]">
                You bring the customers.
                <span className="block mt-1.5 bg-gradient-to-r from-white via-[#F5E4C3] to-[#C9B38C] bg-clip-text text-transparent">
                  Slateduo runs the business.
                </span>
              </h1>

              <p className="font-apple-display text-[15px] xl:text-base max-w-lg leading-relaxed tracking-[-0.01em] text-[#A1A1A6]">
                Start with a clean slate. Run as a Duo. The autonomous business operations platform built for online sellers, D2C brands, boutiques, and growing businesses.
              </p>

              <div className="flex flex-wrap items-center justify-start gap-2.5">
                {[
                  { icon: Zap, text: 'Set Up in 2 Mins' },
                  { icon: ShieldCheck, text: 'Encrypted & Secure' },
                  { icon: Users, text: '24/7 Autopilot' },
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.10] text-[11px] font-medium text-[#D8D4CC]">
                    <feature.icon className="w-3.5 h-3.5 text-[#DFC191]" />
                    <span>{feature.text}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-start gap-3.5 pt-2">
                <button
                  onClick={handleStartFree}
                  disabled={navigating}
                  className="px-7 py-3.5 luxury-gold-btn rounded-full font-semibold text-sm flex items-center justify-center gap-2 group/btn cursor-pointer disabled:opacity-80"
                >
                  {navigating ? (
                    <IosSpinner size="sm" className="text-[#09090B]" />
                  ) : (
                    <span className="flex items-center gap-2">
                      Start for free
                      <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                    </span>
                  )}
                </button>
                <button
                  onClick={() => setShowDemo(true)}
                  className="px-6 py-3.5 luxury-glass-btn rounded-full font-medium text-sm flex items-center justify-center gap-2.5 group cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 text-[#DFC191] fill-[#DFC191]" />
                  Watch Demo
                </button>
              </div>

              <div className="pt-4 flex items-center justify-start gap-6">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-9 h-9 rounded-full border-2 border-[#060608] ring-1 ring-[#DFC191]/35 overflow-hidden transition-transform hover:scale-110 hover:z-10">
                        <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Business Owner" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 text-[#DFC191] fill-[#DFC191]" />
                      ))}
                    </div>
                    <p className="text-xs text-[#9A968E] mt-0.5">
                      <span className="font-semibold text-[#F5F2EB]">12,000+</span> online brands &amp; sellers
                    </p>
                  </div>
                </div>
                <div className="h-8 w-px bg-white/[0.12]" />
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.03] border border-white/[0.10]">
                  <CheckCircle className="w-3.5 h-3.5 text-[#DFC191]" />
                  <span className="text-xs font-medium text-[#D8D4CC]">No credit card required</span>
                </div>
              </div>
            </div>

            {/* RIGHT: True 3D-Perspective Studio Laptop + Companion 3D Mobile Showcase */}
            <div className="lg:col-span-6 relative flex items-center justify-center py-6">
              <div className="relative w-full max-w-[620px]" style={{ perspective: '1400px' }}>

                {/* Subtle warm studio rim spotlight behind 3D devices */}
                <div
                  className="pointer-events-none absolute -top-14 -right-6 w-[420px] h-[420px] rounded-full opacity-60"
                  style={{ background: 'radial-gradient(circle, rgba(223, 193, 145, 0.30) 0%, rgba(164, 129, 80, 0.08) 45%, transparent 72%)' }}
                />

                {/* 3D Tilted Studio Laptop — Always visible (no initial opacity:0) */}
                <motion.div
                  animate={{ y: [0, -7, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10 pr-8"
                >
                  <div
                    className="relative transition-transform duration-700 ease-out hover:[transform:rotateY(-6deg)_rotateX(2deg)]"
                    style={{
                      transform: 'rotateY(-11deg) rotateX(4deg)',
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    {/* Machined 3D Titanium Side Edge Thickness */}
                    <div className="relative rounded-[20px] p-[2.5px] bg-gradient-to-br from-[#F8EAD0]/75 via-[#8B7A62]/55 to-[#25221E] shadow-[22px_38px_80px_-14px_rgba(0,0,0,0.96),0_0_55px_-14px_rgba(212,180,131,0.28)]">
                      <div className="relative rounded-[18px] bg-[#0B0B0D] p-2.5 sm:p-3 overflow-hidden">
                        {/* Realistic Diagonal Studio Glass Specular Glare */}
                        <div
                          className="pointer-events-none absolute inset-0 z-20"
                          style={{
                            background:
                              'linear-gradient(128deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.03) 26%, transparent 46%, transparent 78%, rgba(223,193,145,0.07) 100%)',
                          }}
                        />

                        {/* Camera notch dot */}
                        <div className="flex justify-center mb-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-white/20 ring-1 ring-white/10" />
                        </div>

                        {/* Dark Glass Slateduo Workspace Screen */}
                        <div className="relative rounded-[12px] bg-gradient-to-br from-[#151417] via-[#0B0B0D] to-[#08080A] border border-white/[0.08] overflow-hidden">
                          <div className="grid grid-cols-12 min-h-[320px]">

                            {/* Mini Dark Sidebar */}
                            <div className="col-span-3 bg-[#09090B]/95 border-r border-white/[0.07] p-3 flex flex-col justify-between">
                              <div className="space-y-3.5">
                                <div className="flex items-center gap-2 px-1">
                                  <div className="w-6 h-6 rounded-md bg-[#181613] border border-[#DFC191]/35 flex items-center justify-center overflow-hidden">
                                    <NextImage src="/logo-mark.svg" alt="Slateduo" width={14} height={14} className="w-3.5 h-3.5 object-contain" />
                                  </div>
                                  <span className="text-[11px] font-semibold tracking-tight text-white">Slateduo</span>
                                </div>

                                <div className="space-y-1">
                                  {[
                                    { icon: LayoutDashboard, label: 'Home', active: true },
                                    { icon: ShoppingBag, label: 'Orders', active: false },
                                    { icon: Package, label: 'Products', active: false },
                                    { icon: Users, label: 'Customers', active: false },
                                    { icon: BarChart3, label: 'Stats', active: false },
                                    { icon: Settings, label: 'Settings', active: false },
                                  ].map((nav, idx) => (
                                    <div
                                      key={idx}
                                      className={`flex items-center gap-2 px-2 py-1.5 rounded-lg text-[10px] font-medium ${
                                        nav.active
                                          ? 'bg-[#DFC191]/16 text-[#F8EAD0] border border-[#DFC191]/30'
                                          : 'text-[#848078]'
                                      }`}
                                    >
                                      <nav.icon className="w-3 h-3" />
                                      <span>{nav.label}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="px-2 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.07] flex items-center gap-2">
                                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#F7E8CC] to-[#B8935E] text-[#09090B] text-[9px] font-bold flex items-center justify-center">
                                  RK
                                </div>
                                <div className="min-w-0">
                                  <p className="text-[9px] font-semibold text-white truncate">Rahul K.</p>
                                  <p className="text-[7px] text-[#8E8A82] truncate">Autopilot Live</p>
                                </div>
                              </div>
                            </div>

                            {/* Main Dashboard Screen Area */}
                            <div className="col-span-9 p-4 space-y-3">
                              {/* Top Greeting Bar */}
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="text-[10px] text-[#9A968E]">Welcome back</p>
                                  <p className="text-xs font-semibold text-[#F5F2EB]">Rahul Krishnan</p>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[9px] text-[#9A968E]">
                                    <Search className="w-2.5 h-2.5" />
                                    <span>Search orders...</span>
                                  </div>
                                  <div className="relative w-6 h-6 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center">
                                    <Bell className="w-3 h-3 text-[#DFC191]" />
                                    <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#DFC191]" />
                                  </div>
                                </div>
                              </div>

                              {/* KPI Row */}
                              <div className="grid grid-cols-12 gap-2">
                                {/* Primary Revenue Highlight */}
                                <div className="col-span-5 p-2.5 rounded-xl bg-gradient-to-br from-[#272016] via-[#151311] to-[#0E0E10] border border-[#DFC191]/40">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[9px] text-[#C8B99D]">Total Revenue</span>
                                    <span className="text-[8px] font-semibold text-emerald-400 bg-emerald-500/12 border border-emerald-500/25 px-1.5 py-0.5 rounded-full">+24.5%</span>
                                  </div>
                                  <div className="text-lg font-semibold tracking-tight text-white mt-1">₹48,500</div>
                                  <div className="mt-2">
                                    <div className="flex justify-between text-[8px] text-[#9A968E] mb-1">
                                      <span>Monthly Goal</span>
                                      <span className="text-[#F8EAD0]">75%</span>
                                    </div>
                                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                                      <div className="h-full w-3/4 bg-gradient-to-r from-[#C49E66] to-[#F8EAD0] rounded-full" />
                                    </div>
                                  </div>
                                </div>

                                {/* 3 Mini Metric Cards */}
                                <div className="col-span-7 grid grid-cols-3 gap-1.5">
                                  {[
                                    { icon: ShoppingBag, value: '156', label: 'Orders' },
                                    { icon: Users, value: '847', label: 'Customers' },
                                    { icon: Wallet, value: '₹18K', label: 'Profit' },
                                  ].map((stat, i) => (
                                    <div key={i} className="p-2 rounded-xl bg-white/[0.035] border border-white/[0.08] flex flex-col justify-between">
                                      <div className="w-5 h-5 rounded-lg bg-[#DFC191]/12 border border-[#DFC191]/25 flex items-center justify-center">
                                        <stat.icon className="w-2.5 h-2.5 text-[#DFC191]" />
                                      </div>
                                      <div className="mt-2">
                                        <div className="text-xs font-semibold text-white leading-none">{stat.value}</div>
                                        <div className="text-[8px] text-[#8E8A82] mt-1">{stat.label}</div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Live Champagne Spline Chart */}
                              <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-[10px] font-medium text-[#D8D4CC]">Revenue Growth</span>
                                  <span className="text-[8px] px-2 py-0.5 rounded-full bg-[#DFC191]/15 text-[#F8EAD0] border border-[#DFC191]/25">Live</span>
                                </div>
                                <svg className="w-full h-14 overflow-visible" viewBox="0 0 320 65" preserveAspectRatio="none">
                                  <defs>
                                    <linearGradient id="heroLaptopChart" x1="0" y1="0" x2="0" y2="1">
                                      <stop offset="0%" stopColor="#DFC191" stopOpacity="0.38" />
                                      <stop offset="100%" stopColor="#DFC191" stopOpacity="0" />
                                    </linearGradient>
                                  </defs>
                                  <line x1="0" y1="18" x2="320" y2="18" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                                  <line x1="0" y1="42" x2="320" y2="42" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                                  <path
                                    d="M 0 56 C 38 50, 62 42, 95 44 C 132 46, 158 28, 195 30 C 235 32, 268 16, 320 8 L 320 65 L 0 65 Z"
                                    fill="url(#heroLaptopChart)"
                                  />
                                  <path
                                    d="M 0 56 C 38 50, 62 42, 95 44 C 132 46, 158 28, 195 30 C 235 32, 268 16, 320 8"
                                    fill="none"
                                    stroke="#F8EAD0"
                                    strokeWidth="2.2"
                                    strokeLinecap="round"
                                  />
                                  <circle cx="320" cy="8" r="3" fill="#F8EAD0" />
                                </svg>
                              </div>

                              {/* Recent Orders Compact Strip */}
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between text-[9px]">
                                  <span className="font-semibold text-[#D8D4CC]">Recent Orders</span>
                                  <span className="text-[#9A968E]">View All</span>
                                </div>
                                <div className="grid grid-cols-3 gap-1.5">
                                  {[
                                    { name: 'Sports Jersey', customer: 'Amit K.', amount: '+₹1,450', status: 'new' },
                                    { name: 'Running Shoes', customer: 'Sanjay N.', amount: '+₹2,890', status: 'paid' },
                                    { name: 'Fitness Band', customer: 'Rahul M.', amount: '+₹799', status: 'shipped' },
                                  ].map((order, i) => (
                                    <div key={i} className="p-1.5 rounded-lg bg-white/[0.03] border border-white/[0.07]">
                                      <div className="flex items-center justify-between gap-1">
                                        <span className="text-[8.5px] font-semibold text-white truncate">{order.name}</span>
                                        <span className="text-[8px] font-semibold text-[#DFC191]">{order.amount}</span>
                                      </div>
                                      <div className="flex items-center justify-between mt-1">
                                        <span className="text-[7.5px] text-[#848078]">{order.customer}</span>
                                        <span className="text-[7px] px-1.5 py-0.5 rounded-full bg-white/[0.07] text-[#C8C3B8] uppercase">{order.status}</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Machined Champagne-Titanium Laptop Base Deck */}
                    <div className="relative mx-auto w-[108%] -ml-[4%] h-[16px] rounded-b-[16px] rounded-t-[3px] bg-gradient-to-b from-[#8A7D69] via-[#3A352E] to-[#141312] border-t border-[#F8EAD0]/55 shadow-[0_24px_50px_rgba(0,0,0,0.98)] flex justify-center">
                      <div className="w-24 h-[5px] bg-[#0B0B0D]/85 rounded-b-lg border-x border-b border-white/10" />
                    </div>

                    {/* Sculpted Dark Basalt Stone Pedestal Base */}
                    <div className="relative mx-auto w-[104%] -ml-[2%] h-10 -mt-1.5 rounded-[14px] bg-gradient-to-b from-[#1E1C19] via-[#100F0E] to-[#060608] border-t border-[#DFC191]/28 shadow-[0_28px_55px_rgba(0,0,0,0.95)] overflow-hidden">
                      <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#F8EAD0]/45 to-transparent" />
                    </div>
                  </div>
                </motion.div>

                {/* Companion 3D Obsidian iPhone Floating Front-Right */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                  className="absolute -bottom-3 -right-2 z-20"
                >
                  <div
                    className="w-[146px] rounded-[28px] p-[2px] bg-gradient-to-br from-[#F8EAD0]/70 via-[#6F624E]/50 to-[#1B1917] shadow-[0_28px_60px_-10px_rgba(0,0,0,0.98),0_0_32px_-10px_rgba(212,180,131,0.3)]"
                    style={{ transform: 'rotateY(12deg) rotateX(4deg)' }}
                  >
                    <div className="rounded-[26px] bg-[#09090B] p-2 overflow-hidden relative">
                      {/* Dynamic Island */}
                      <div className="mx-auto w-12 h-3 bg-black rounded-full border border-white/10 mb-2" />

                      {/* Phone Mini Dashboard */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between px-1">
                          <div className="flex items-center gap-1">
                            <NextImage src="/logo-mark.svg" alt="Slateduo" width={12} height={12} className="w-3 h-3 object-contain" />
                            <span className="text-[8px] font-semibold text-white">Slateduo</span>
                          </div>
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        </div>

                        <div className="p-2 rounded-xl bg-gradient-to-br from-[#261F15] to-[#11100E] border border-[#DFC191]/35">
                          <p className="text-[7px] text-[#C8B99D]">Total Sales</p>
                          <div className="flex items-baseline justify-between mt-0.5">
                            <span className="text-xs font-bold text-white">₹48,500</span>
                            <span className="text-[7px] font-semibold text-emerald-400">+24%</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5">
                          <div className="p-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-center">
                            <div className="text-[10px] font-semibold text-white">156</div>
                            <div className="text-[7px] text-[#8E8A82]">Orders</div>
                          </div>
                          <div className="p-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-center">
                            <div className="text-[10px] font-semibold text-[#F8EAD0]">₹18K</div>
                            <div className="text-[7px] text-[#8E8A82]">Profit</div>
                          </div>
                        </div>

                        <div className="p-1.5 rounded-lg bg-white/[0.03] border border-white/[0.07] flex items-center justify-between">
                          <span className="text-[7.5px] text-[#D8D4CC] truncate">New Order</span>
                          <span className="text-[7.5px] font-semibold text-[#DFC191]">+₹2,450</span>
                        </div>
                      </div>

                      {/* Home Bar */}
                      <div className="mx-auto mt-2.5 w-10 h-[3px] rounded-full bg-white/30" />
                    </div>
                  </div>
                </motion.div>

                {/* Floating Smoked-Glass Notification — Top Right */}
                <motion.div
                  className="absolute -top-6 right-4 z-30"
                  animate={{ y: [0, -9, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <div className="luxury-glass-card px-3.5 py-2.5 rounded-2xl">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#F7E8CC] to-[#C49E66] flex items-center justify-center">
                        <TrendingUp className="w-4 h-4 text-[#09090B]" />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold text-white">Sales Up</p>
                        <p className="text-[10px] text-[#DFC191] font-medium">+24% today</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Floating Smoked-Glass Notification — Bottom Left */}
                <motion.div
                  className="absolute -bottom-5 -left-4 z-30"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                >
                  <div className="luxury-glass-card px-3.5 py-2.5 rounded-2xl">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F7E8CC] to-[#C49E66] flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-[#09090B]" />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold text-white">Order Confirmed</p>
                        <p className="text-[10px] text-[#A6A39C]">₹2,450 received</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

              </div>
            </div>

          </div>
        </div>

        {/* Animated Demo Modal */}
        <AnimatedDemoModal open={showDemo} onClose={() => setShowDemo(false)} />
      </section>
    </>
  )
}
