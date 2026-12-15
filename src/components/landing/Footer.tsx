'use client'

import { useState } from 'react'
import {
  Zap,
  ShieldCheck,
  TrendingUp,
  Star,
  Tag,
  Mail,
  HelpCircle,
  Building2,
  FileText,
  Phone,
  Headphones,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  ArrowRight,
  ChevronDown
} from 'lucide-react'
import Link from 'next/link'
import NextImage from 'next/image'
import { SlateduoWordmark } from '@/components/shared/SlateduoWordmark'

export default function Footer() {
  const [openNavMobile, setOpenNavMobile] = useState(false)
  const [openCompanyMobile, setOpenCompanyMobile] = useState(false)

  return (
    <footer className="w-full bg-[#050507] border-t border-white/[0.08] pt-16 pb-24 md:py-16 px-6 sm:px-12 lg:px-16 relative text-white">
      <div className="w-full max-w-[1600px] mx-auto">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-white/[0.08]">

          {/* Column 1: Brand, Description, CTA, Trust Bullet Points */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <NextImage src="/logo-mark.svg" alt="Slateduo" width={30} height={30} className="w-[30px] h-[30px] object-contain" />
              <SlateduoWordmark size="lg" inverted />
            </Link>

            <p className="text-xs sm:text-sm text-[#9A968E] leading-relaxed max-w-sm">
              You bring the customers. Slateduo runs the business. The autonomous business operations platform built for online sellers, D2C brands, boutiques, and growing businesses.
            </p>

            <div>
              <Link href="/signup">
                <button className="px-6 py-2.5 luxury-gold-btn rounded-full font-semibold text-xs sm:text-sm flex items-center gap-2 group cursor-pointer">
                  <span>Start for free</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </div>

            <div className="space-y-2.5 pt-2">
              <div className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-[#DFC191]/12 border border-[#DFC191]/25 text-[#DFC191] flex items-center justify-center flex-shrink-0">
                  <Zap className="w-3 h-3" />
                </div>
                <span className="text-xs font-medium text-[#D8D4CC]">Start with a clean slate. Run as a Duo.</span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-[#DFC191]/12 border border-[#DFC191]/25 text-[#DFC191] flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-3 h-3" />
                </div>
                <span className="text-xs font-medium text-[#D8D4CC]">Secure &amp; Reliable Operations</span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-[#DFC191]/12 border border-[#DFC191]/25 text-[#DFC191] flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-3 h-3" />
                </div>
                <span className="text-xs font-medium text-[#D8D4CC]">Less operating. More growing.</span>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2 lg:pl-6 lg:border-l lg:border-white/[0.08] space-y-3">
            <button
              type="button"
              onClick={() => setOpenNavMobile(!openNavMobile)}
              className="w-full flex items-center justify-between text-left lg:cursor-default cursor-pointer py-1"
            >
              <div>
                <h4 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C9B38C]">NAVIGATION</h4>
              </div>
              <ChevronDown className={`w-4 h-4 text-[#8E8A82] lg:hidden transition-transform duration-300 ${openNavMobile ? 'rotate-180 text-[#F8EAD0]' : ''}`} />
            </button>

            <ul className={`space-y-3.5 text-xs font-medium text-[#9A968E] transition-all duration-300 ${
              openNavMobile ? 'block pt-2' : 'hidden lg:block'
            }`}>
              <li>
                <Link href="/features" className="flex items-center gap-2.5 hover:text-white transition-colors group">
                  <Star className="w-3.5 h-3.5 text-[#75716A] group-hover:text-[#DFC191] transition-colors" />
                  <span>Features</span>
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="flex items-center gap-2.5 hover:text-white transition-colors group">
                  <Tag className="w-3.5 h-3.5 text-[#75716A] group-hover:text-[#DFC191] transition-colors" />
                  <span>Pricing</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="flex items-center gap-2.5 hover:text-white transition-colors group">
                  <Mail className="w-3.5 h-3.5 text-[#75716A] group-hover:text-[#DFC191] transition-colors" />
                  <span>Contact</span>
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="flex items-center gap-2.5 hover:text-white transition-colors group">
                  <HelpCircle className="w-3.5 h-3.5 text-[#75716A] group-hover:text-[#DFC191] transition-colors" />
                  <span>FAQ</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="lg:col-span-2 lg:pl-6 lg:border-l lg:border-white/[0.08] space-y-3">
            <button
              type="button"
              onClick={() => setOpenCompanyMobile(!openCompanyMobile)}
              className="w-full flex items-center justify-between text-left lg:cursor-default cursor-pointer py-1"
            >
              <div>
                <h4 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C9B38C]">COMPANY</h4>
              </div>
              <ChevronDown className={`w-4 h-4 text-[#8E8A82] lg:hidden transition-transform duration-300 ${openCompanyMobile ? 'rotate-180 text-[#F8EAD0]' : ''}`} />
            </button>

            <ul className={`space-y-3.5 text-xs font-medium text-[#9A968E] transition-all duration-300 ${
              openCompanyMobile ? 'block pt-2' : 'hidden lg:block'
            }`}>
              <li>
                <Link href="/about" className="flex items-center gap-2.5 hover:text-white transition-colors group">
                  <Building2 className="w-3.5 h-3.5 text-[#75716A] group-hover:text-[#DFC191] transition-colors" />
                  <span>About Us</span>
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="flex items-center gap-2.5 hover:text-white transition-colors group">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#75716A] group-hover:text-[#DFC191] transition-colors" />
                  <span>Privacy Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="flex items-center gap-2.5 hover:text-white transition-colors group">
                  <FileText className="w-3.5 h-3.5 text-[#75716A] group-hover:text-[#DFC191] transition-colors" />
                  <span>Terms &amp; Conditions</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Need Help Box */}
          <div className="lg:col-span-4 lg:pl-6 lg:border-l lg:border-white/[0.08] space-y-4">
            <div>
              <h4 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C9B38C]">CONTACT</h4>
            </div>

            <div className="space-y-3 text-xs font-medium text-[#9A968E]">
              <a href="mailto:info.slateduo@gmail.com" className="flex items-center gap-3 hover:text-white transition-colors group">
                <div className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/[0.10] text-[#DFC191] flex items-center justify-center flex-shrink-0 group-hover:bg-[#DFC191] group-hover:text-[#09090B] group-hover:border-[#DFC191] transition-colors">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span>info.slateduo@gmail.com</span>
              </a>

              <a href="tel:+917736767759" className="flex items-center gap-3 hover:text-white transition-colors group">
                <div className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/[0.10] text-[#DFC191] flex items-center justify-center flex-shrink-0 group-hover:bg-[#DFC191] group-hover:text-[#09090B] group-hover:border-[#DFC191] transition-colors">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <span>+91 7736767759</span>
              </a>
            </div>

            {/* Need Help? Box */}
            <div className="luxury-glass-card rounded-2xl p-4 flex items-center gap-3.5 mt-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F8EAD0] to-[#C49E66] text-[#09090B] flex items-center justify-center flex-shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <div className="text-xs font-semibold text-white">Need Help?</div>
                <div className="text-[11px] text-[#9A968E]">
                  We&apos;re here to support you <span className="text-[#F8EAD0] font-semibold">24/7.</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#75716A]">
          <div className="hidden sm:block flex-1" />

          <div className="text-center flex-1">
            © {new Date().getFullYear()} Slateduo. All rights reserved.
          </div>

          <div className="flex items-center justify-center sm:justify-end gap-2 flex-1">
            <a href="#" aria-label="Slateduo Facebook" className="w-8 h-8 rounded-full bg-white/[0.03] border border-white/[0.10] text-[#9A968E] flex items-center justify-center hover:bg-[#DFC191] hover:text-[#09090B] hover:border-[#DFC191] transition-colors">
              <Facebook className="w-3.5 h-3.5" />
            </a>
            <a href="#" aria-label="Slateduo Twitter" className="w-8 h-8 rounded-full bg-white/[0.03] border border-white/[0.10] text-[#9A968E] flex items-center justify-center hover:bg-[#DFC191] hover:text-[#09090B] hover:border-[#DFC191] transition-colors">
              <Twitter className="w-3.5 h-3.5" />
            </a>
            <a href="#" aria-label="Slateduo LinkedIn" className="w-8 h-8 rounded-full bg-white/[0.03] border border-white/[0.10] text-[#9A968E] flex items-center justify-center hover:bg-[#DFC191] hover:text-[#09090B] hover:border-[#DFC191] transition-colors">
              <Linkedin className="w-3.5 h-3.5" />
            </a>
            <a href="#" aria-label="Slateduo Instagram" className="w-8 h-8 rounded-full bg-white/[0.03] border border-white/[0.10] text-[#9A968E] flex items-center justify-center hover:bg-[#DFC191] hover:text-[#09090B] hover:border-[#DFC191] transition-colors">
              <Instagram className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  )
}
