"use client"

import React from 'react'
import { motion } from 'framer-motion'
import {
  Search,
  Lock,
  User,
  RotateCw,
  Shield,
  ArrowRight,
  X,
  CheckCircle2,
  ChevronDown,
  MoreHorizontal,
  LayoutGrid,
  Package2,
  DatabaseIcon,
  ShieldAlert,
  ChartNoAxesCombined,
  Copy
} from 'lucide-react'
import { LuxurySilkBackdrop } from './LuxurySilkBackdrop'

export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-20 lg:py-28 overflow-hidden bg-[#060608] text-white border-b border-white/[0.08]">
      {/* Sweeping Champagne Silk Arc */}
      <LuxurySilkBackdrop variant="arc" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header — Editorial Luxury Serif */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3.5">
          <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] uppercase text-[#C9B38C]">
            THE COMPLETE BUSINESS TOOLKIT
          </p>

          <h2 className="font-editorial text-3xl md:text-4xl lg:text-[52px] font-medium text-[#F5F2EB] tracking-[-0.02em] leading-[1.1]">
            Everything you need to run <br className="hidden sm:block" />
            <span className="italic text-white font-normal inline-block pt-1">
              your business on autopilot.
            </span>
          </h2>

          <p className="text-[#9E9A92] text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
            Built for online sellers, D2C brands, boutiques, and growing businesses. Manage storefronts, orders, couriers, and customers in one seamless workspace.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="space-y-5">

          {/* Top Row: 3 Equal-Width Smoked-Glass Bento Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

            {/* Card 1: Custom Store Creation */}
            <div className="luxury-glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between group">
              <div>
                <div className="flex items-center gap-2.5 text-[#F5F2EB] mb-2">
                  <div className="w-8 h-8 rounded-xl bg-[#DFC191]/10 border border-[#DFC191]/25 flex items-center justify-center text-[#DFC191]">
                    <Package2 className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg font-semibold text-white tracking-tight">
                    Custom Store Creation
                  </h3>
                </div>
                <p className="text-xs text-[#9E9A92] leading-relaxed mb-4">
                  Create your own branded online store in minutes. Fully customizable templates, your domain, your brand.
                </p>

                {/* Features Check List */}
                <ul className="space-y-2 mb-4">
                  {[
                    'Custom domains & branding',
                    'Mobile responsive design',
                    'SEO optimized pages',
                    'Select your favorite theme & color palette',
                    'Customize fonts, buttons & style'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-[11px] text-[#D8D4CC]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DFC191] flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Store Mockup Card (Dark Browser Chrome) */}
              <div className="bg-[#0B0B0D]/90 border border-white/[0.08] rounded-xl p-2.5 shadow-inner overflow-hidden">
                {/* Window Header */}
                <div className="flex items-center justify-between pb-2 border-b border-white/[0.07] mb-2">
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DFC191]/70" />
                  </div>
                  <div className="bg-white/[0.05] border border-white/[0.09] rounded-md px-2.5 py-0.5 text-[8px] font-medium text-[#D8D4CC] flex items-center gap-1">
                    <Lock className="w-2 h-2 text-[#DFC191]" />
                    <span className="truncate max-w-[140px]">yourstore.slateduo.com</span>
                  </div>
                  <div className="flex items-center gap-1 text-[#8E8A82]">
                    <Search className="w-2.5 h-2.5" />
                    <LayoutGrid className="w-2.5 h-2.5" />
                  </div>
                </div>

                {/* Real Website Store Image Preview with Auto-Scroll Animation */}
                <div className="relative rounded-lg overflow-hidden border border-white/[0.08] h-32 sm:h-36 bg-[#0F0F12]">
                  <motion.img
                    src="/images/custom_store_website_mockup.png"
                    alt="Custom Store Website Mockup"
                    className="w-full min-h-[160%] object-cover object-top opacity-90"
                    animate={{
                      y: ["0%", "-35%", "0%"]
                    }}
                    transition={{
                      duration: 7,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80"
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#0B0B0D] to-transparent pointer-events-none z-10" />
                </div>
              </div>
            </div>

            {/* Card 2: CRM Database — Center Focal Illuminated Edge */}
            <div className="luxury-glass-card relative rounded-2xl p-5 sm:p-6 flex flex-col justify-between group border-[#DFC191]/35 shadow-[0_24px_65px_-20px_rgba(0,0,0,0.95),0_0_45px_-14px_rgba(212,180,131,0.22)]">
              {/* Bottom specular champagne glow line */}
              <div className="pointer-events-none absolute inset-x-8 -bottom-px h-px bg-gradient-to-r from-transparent via-[#F8EAD0]/85 to-transparent" />

              <div>
                <div className="flex items-center gap-2.5 text-[#F5F2EB] mb-2">
                  <div className="w-8 h-8 rounded-xl bg-[#DFC191]/15 border border-[#DFC191]/35 flex items-center justify-center text-[#F5E4C3]">
                    <DatabaseIcon className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg font-semibold text-white tracking-tight">
                    CRM Database
                  </h3>
                </div>

                <p className="text-xs text-[#9E9A92] leading-relaxed mb-4">
                  All your customer data organized in one place. Track order history, preferences, and build lasting relationships.
                </p>

                {/* Customer List Mockup Widget — Dark Obsidian Glass */}
                <div className="bg-[#0B0B0D]/90 border border-white/[0.08] rounded-xl p-2.5 space-y-2 mb-4">
                  <div className="flex items-center justify-between text-[10px] font-semibold text-[#F5F2EB] px-0.5">
                    <span>Customers</span>
                    <span className="text-[8px] text-[#DFC191]">Live Sync</span>
                  </div>

                  {/* Search Bar */}
                  <div className="bg-white/[0.04] border border-white/[0.08] rounded-lg px-2 py-1 text-[11px] text-[#8E8A82] flex items-center gap-1.5">
                    <Search className="w-3 h-3 text-[#8E8A82]" />
                    <span className="text-[10px]">Search customers...</span>
                  </div>

                  {/* Customer Rows */}
                  <div className="space-y-1.5">
                    {[
                      { name: 'Rahul Krishnan', email: 'rahul@example.com', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80' },
                      { name: 'Priya Sharma', email: 'priya@example.com', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&auto=format&fit=crop&q=80' },
                      { name: 'Amit Verma', email: 'amit@example.com', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80' },
                      { name: 'Neha Patel', email: 'neha@example.com', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&auto=format&fit=crop&q=80' }
                    ].map((cust, i) => (
                      <div key={i} className="flex items-center justify-between bg-white/[0.03] p-1.5 rounded-lg border border-white/[0.06]">
                        <div className="flex items-center gap-2 min-w-0">
                          <img src={cust.img} alt={cust.name} className="w-5 h-5 rounded-full object-cover flex-shrink-0 ring-1 ring-[#DFC191]/30" />
                          <div className="min-w-0">
                            <p className="text-[10px] font-semibold text-white truncate leading-tight">
                              {cust.name}
                            </p>
                            <p className="text-[8px] text-[#8E8A82] truncate leading-tight">
                              {cust.email}
                            </p>
                          </div>
                        </div>
                        <MoreHorizontal className="w-3 h-3 text-[#7E7B74] flex-shrink-0 mr-0.5" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Stat Badges */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-2.5 text-center">
                  <div className="text-base font-semibold text-[#F8EAD0]">10K+</div>
                  <div className="text-[9px] font-medium text-[#8E8A82]">Customers</div>
                </div>
                <div className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-2.5 text-center">
                  <div className="text-base font-semibold text-[#F8EAD0]">50K+</div>
                  <div className="text-[9px] font-medium text-[#8E8A82]">Orders</div>
                </div>
              </div>
            </div>

            {/* Card 3: Security by Design */}
            <div className="luxury-glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between group">
              <div>
                {/* Top Section: Title, Description & Pill Tags */}
                <div className="space-y-2 mb-3">
                  <div className="flex items-center gap-2.5 text-[#F5F2EB]">
                    <div className="w-8 h-8 rounded-xl bg-[#DFC191]/10 border border-[#DFC191]/25 flex items-center justify-center text-[#DFC191]">
                      <ShieldAlert className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-semibold text-white tracking-tight">
                      Security by Design
                    </h3>
                  </div>

                  <p className="text-xs text-[#9E9A92] leading-relaxed">
                    Industry-standard security measures to protect your business and customer information.
                  </p>

                  {/* Security Pill Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {[
                      { icon: Lock, label: 'Data Encryption' },
                      { icon: User, label: 'Secure Access' },
                      { icon: RotateCw, label: 'Regular Backups' },
                      { icon: Shield, label: 'Privacy Focused' }
                    ].map((tag, idx) => (
                      <div key={idx} className="bg-white/[0.04] border border-white/[0.09] rounded-full px-2.5 py-1 text-[10px] font-medium text-[#D8D4CC] flex items-center gap-1">
                        <tag.icon className="w-2.5 h-2.5 text-[#DFC191] flex-shrink-0" />
                        <span>{tag.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Middle Section: Champagne-Obsidian Shield Visual Showcase Container */}
                <div className="bg-[#0B0B0D]/90 border border-white/[0.08] rounded-xl p-3 relative overflow-hidden flex items-center justify-center my-3">
                  <div
                    className="pointer-events-none absolute inset-0 opacity-45"
                    style={{ background: 'radial-gradient(circle at center, rgba(223, 193, 145, 0.20) 0%, transparent 65%)' }}
                  />
                  <svg className="w-28 h-28 overflow-visible relative z-10" viewBox="0 0 100 100" fill="none">
                    <defs>
                      <linearGradient id="shieldOuterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#DFC191" stopOpacity="0.22" />
                        <stop offset="100%" stopColor="#DFC191" stopOpacity="0.03" />
                      </linearGradient>
                      <linearGradient id="shieldInnerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#2A241B" />
                        <stop offset="100%" stopColor="#121110" />
                      </linearGradient>
                      <linearGradient id="pedestalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#DFC191" stopOpacity="0.22" />
                        <stop offset="100%" stopColor="#DFC191" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>

                    {/* Floating Orbital Rings */}
                    <ellipse cx="50" cy="50" rx="44" ry="22" fill="none" stroke="#DFC191" strokeOpacity="0.32" strokeWidth="1" strokeDasharray="3 3" transform="rotate(-20 50 50)" />
                    <ellipse cx="50" cy="50" rx="46" ry="18" fill="none" stroke="#F8EAD0" strokeOpacity="0.22" strokeWidth="1" transform="rotate(15 50 50)" />

                    {/* Orbital Particles */}
                    <circle cx="12" cy="40" r="2" fill="#F8EAD0" opacity="0.7" />
                    <circle cx="90" cy="35" r="2.5" fill="#DFC191" opacity="0.8" />
                    <circle cx="20" cy="70" r="1.5" fill="#DFC191" opacity="0.45" />
                    <circle cx="85" cy="72" r="1.5" fill="#F8EAD0" opacity="0.55" />

                    {/* Elliptical Pedestal Platform */}
                    <ellipse cx="50" cy="80" rx="38" ry="10" fill="url(#pedestalGrad)" stroke="#DFC191" strokeOpacity="0.24" strokeWidth="1" />
                    <ellipse cx="50" cy="77" rx="30" ry="7" fill="url(#pedestalGrad)" stroke="#F8EAD0" strokeOpacity="0.28" strokeWidth="1" />

                    {/* Outer Translucent Shield */}
                    <path
                      d="M 50 12 C 68 12, 82 20, 82 44 C 82 72, 50 90, 50 90 C 50 90, 18 72, 18 44 C 18 20, 32 12, 50 12 Z"
                      fill="url(#shieldOuterGrad)"
                      stroke="#DFC191"
                      strokeOpacity="0.45"
                      strokeWidth="1.4"
                    />

                    {/* Inner Solid Shield */}
                    <path
                      d="M 50 20 C 64 20, 74 27, 74 46 C 74 68, 50 82, 50 82 C 50 82, 26 68, 26 46 C 26 27, 36 20, 50 20 Z"
                      fill="url(#shieldInnerGrad)"
                      stroke="#DFC191"
                      strokeOpacity="0.5"
                      strokeWidth="1"
                    />

                    {/* Lock Icon inside inner shield */}
                    <path
                      d="M 43 45 V 40 C 43 36, 46 33, 50 33 C 54 33, 57 36, 57 40 V 45"
                      fill="none"
                      stroke="#F8EAD0"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <rect x="41" y="44" width="18" height="15" rx="3" fill="#DFC191" />
                    <circle cx="50" cy="50" r="1.5" fill="#09090B" />
                    <path d="M 50 50 V 54" stroke="#09090B" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
              </div>

              {/* Bottom Live Security & Protection Widget */}
              <div className="bg-[#0B0B0D]/90 border border-white/[0.08] rounded-xl p-2.5 space-y-2 mt-auto">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-[10px] font-semibold text-white">Live Security Shield</span>
                  </div>
                  <span className="text-[9px] font-semibold text-[#F8EAD0] bg-[#DFC191]/12 px-1.5 py-0.5 rounded border border-[#DFC191]/25">
                    256-Bit SSL Active
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[10px] text-[#9E9A92] pt-0.5">
                  <div className="bg-white/[0.03] p-2 rounded-lg border border-white/[0.07] flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5 text-[#DFC191] flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-white text-[10px] leading-tight">SOC-2 Ready</p>
                      <p className="text-[8px] text-[#8E8A82] leading-tight">End-to-end protected</p>
                    </div>
                  </div>
                  <div className="bg-white/[0.03] p-2 rounded-lg border border-white/[0.07] flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5 text-[#DFC191] flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-white text-[10px] leading-tight">Auto Backups</p>
                      <p className="text-[8px] text-[#8E8A82] leading-tight">Every 24 Hours</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Bottom Row: 2 Asymmetric Smoked-Glass Bento Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

            {/* Card 4: Real-time Analytics (7 cols on lg) */}
            <div className="lg:col-span-7 luxury-glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">

                {/* Left Info Column */}
                <div className="md:col-span-5 space-y-3">
                  <div className="flex items-center gap-2.5 text-[#F5F2EB]">
                    <div className="w-8 h-8 rounded-xl bg-[#DFC191]/10 border border-[#DFC191]/25 flex items-center justify-center text-[#DFC191]">
                      <ChartNoAxesCombined className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-semibold text-white tracking-tight">
                      Real-time Analytics
                    </h3>
                  </div>

                  <p className="text-xs text-[#9E9A92] leading-relaxed">
                    Track your business performance with detailed analytics. Know your best products, top customers, and revenue trends at a glance.
                  </p>

                  <button className="luxury-glass-btn px-4 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1.5 group cursor-pointer">
                    <span>View Analytics</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#DFC191] group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Right Dashboard Mockup — Dark Obsidian */}
                <div className="md:col-span-7 bg-[#0B0B0D]/90 border border-white/[0.08] rounded-xl p-3 space-y-2.5">

                  {/* 4 Stat Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {[
                      { label: 'Total Revenue', value: '₹48,500', change: '+24%' },
                      { label: 'Total Orders', value: '1,246', change: '+16%' },
                      { label: 'New Customers', value: '847', change: '+22%' },
                      { label: 'Conversion Rate', value: '3.24%', change: '+8%' }
                    ].map((stat, i) => (
                      <div key={i} className="bg-white/[0.03] p-2 rounded-lg border border-white/[0.07]">
                        <span className="text-[8px] text-[#8E8A82] block font-medium truncate">{stat.label}</span>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-[11px] font-semibold text-white truncate">{stat.value}</span>
                          <span className="text-[7px] font-semibold text-[#F8EAD0] bg-[#DFC191]/15 px-1 py-0.5 rounded">
                            {stat.change}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Revenue Overview Chart Box */}
                  <div className="bg-white/[0.03] p-2.5 rounded-lg border border-white/[0.07]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-semibold text-[#F5F2EB]">Revenue Overview</span>
                      <div className="flex items-center gap-0.5 text-[8px] text-[#C8C3B8] bg-white/[0.04] px-1.5 py-0.5 rounded border border-white/[0.08]">
                        <span>This Month</span>
                        <ChevronDown className="w-2 h-2" />
                      </div>
                    </div>

                    {/* SVG Spline Area Chart — Warm Champagne Gold */}
                    <div className="h-20 w-full relative">
                      <svg className="w-full h-full overflow-visible" viewBox="0 0 300 70" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#DFC191" stopOpacity="0.32" />
                            <stop offset="100%" stopColor="#DFC191" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                        {/* Y-axis gridlines */}
                        <line x1="0" y1="12" x2="300" y2="12" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                        <line x1="0" y1="32" x2="300" y2="32" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                        <line x1="0" y1="52" x2="300" y2="52" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />

                        {/* Area */}
                        <path
                          d="M 0 60 Q 30 55, 60 42 T 120 35 T 180 38 T 240 22 T 300 10 L 300 68 L 0 68 Z"
                          fill="url(#chartGrad)"
                        />
                        {/* Spline Path */}
                        <path
                          d="M 0 60 Q 30 55, 60 42 T 120 35 T 180 38 T 240 22 T 300 10"
                          fill="none"
                          stroke="#F5E4C3"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        {/* Data point dot */}
                        <circle cx="300" cy="10" r="3" fill="#DFC191" className="animate-ping" />
                        <circle cx="300" cy="10" r="2.5" fill="#F8EAD0" />
                      </svg>
                    </div>

                    {/* X-axis date labels */}
                    <div className="flex justify-between text-[8px] text-[#7E7B74] pt-1 mt-1 border-t border-white/[0.06]">
                      <span>May 1</span>
                      <span>May 8</span>
                      <span>May 15</span>
                      <span>May 22</span>
                      <span>May 29</span>
                    </div>
                  </div>

                </div>

              </div>
            </div>

            {/* Card 5: Smart Paste (5 cols on lg) */}
            <div className="lg:col-span-5 luxury-glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">

                {/* Left Info Column */}
                <div className="md:col-span-6 space-y-2.5">
                  <div className="flex items-center gap-2.5 text-[#F5F2EB]">
                    <div className="w-8 h-8 rounded-xl bg-[#DFC191]/10 border border-[#DFC191]/25 flex items-center justify-center text-[#DFC191]">
                      <Copy className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-semibold text-white tracking-tight">
                      Smart Paste
                    </h3>
                  </div>

                  <p className="text-xs text-[#9E9A92] leading-relaxed">
                    Simply paste customer details from WhatsApp, emails, or any source and Slateduo automatically detects and organizes every field.
                  </p>

                  <ul className="space-y-1.5 pt-0.5">
                    {[
                      'AI-powered extraction',
                      'Multi-source support',
                      '99% accuracy rate'
                    ].map((label, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-[#D8D4CC] font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#DFC191] flex-shrink-0" />
                        <span>{label}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Floating Smart Paste Card — Dark Smoked Glass */}
                <div className="md:col-span-6 bg-[#0B0B0D]/90 border border-white/[0.08] rounded-xl p-2.5 space-y-2">

                  {/* Header */}
                  <div className="flex items-center justify-between pb-0.5">
                    <span className="text-[11px] font-semibold text-[#F5F2EB]">Smart Paste</span>
                    <X className="w-3 h-3 text-[#7E7B74] cursor-pointer" />
                  </div>

                  {/* Textarea box */}
                  <div className="bg-white/[0.03] border border-white/[0.07] rounded-lg p-2 text-[9px] font-mono leading-relaxed text-[#A6A39C]">
                    <p className="text-[#6F6C66] mb-0.5">Paste customer details here...</p>
                    <p className="font-semibold text-white">Name: Rajesh Kumar</p>
                    <p>Email: rajesh@example.com</p>
                    <p>Phone: +91 98765 43210</p>
                    <p>Address: 123, MG Road,</p>
                    <p>Bangalore, KA 560001</p>
                  </div>

                  {/* Extract Button */}
                  <button className="w-full luxury-gold-btn font-semibold text-[11px] py-1.5 rounded-full text-center cursor-pointer">
                    Extract Information
                  </button>

                  {/* Success Toast */}
                  <div className="bg-white/[0.04] border border-white/[0.08] rounded-lg py-1.5 px-2 flex items-center justify-center gap-1 text-[9px] font-medium text-[#E8E4DC]">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span>Information extracted successfully</span>
                  </div>

                </div>

              </div>
            </div>

          </div>

        </div>

        {/* Footer Trust Banner */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-3 text-[#9E9A92] text-xs sm:text-sm font-medium">
          <span>Trusted by 10,000+ online sellers, D2C brands &amp; boutiques</span>

          <div className="flex items-center -space-x-2 overflow-hidden">
            <img className="inline-block h-6 w-6 rounded-full ring-2 ring-[#060608] object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80" alt="Slateduo Seller" />
            <img className="inline-block h-6 w-6 rounded-full ring-2 ring-[#060608] object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80" alt="Slateduo Seller" />
            <img className="inline-block h-6 w-6 rounded-full ring-2 ring-[#060608] object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&auto=format&fit=crop&q=80" alt="Slateduo Seller" />
            <img className="inline-block h-6 w-6 rounded-full ring-2 ring-[#060608] object-cover" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format&fit=crop&q=80" alt="Slateduo Seller" />
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#DFC191] text-[#09090B] font-bold text-[8px] ring-2 ring-[#060608]">
              10K+
            </span>
          </div>
        </div>

      </div>
    </section>
  )
}
