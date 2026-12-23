'use client'

import { useState } from 'react'
import {
  Zap,
  ShieldCheck,
  TrendingUp,
  Star,
  Tag,
  Mail,
  Building2,
  FileText,
  Phone,
  Headphones,
  Linkedin,
  Instagram,
  Github,
  ArrowRight,
  ChevronDown,
  BookOpen,
  Calculator,
  Plug,
  Scale,
  History,
  Globe2,
} from 'lucide-react'
import Link from 'next/link'
import NextImage from 'next/image'
import { SlateduoWordmark } from '@/components/shared/SlateduoWordmark'
import { site } from '@/lib/site'
import { regionalHubs } from '@/data/locations'

export default function Footer() {
  const [openNavMobile, setOpenNavMobile] = useState(false)
  const [openCompanyMobile, setOpenCompanyMobile] = useState(false)

  return (
    <footer className="w-full bg-[#050507] border-t border-white/[0.08] pt-16 pb-24 md:py-16 px-5 sm:px-10 lg:px-16 relative text-white overflow-x-clip">
      <div className="w-full max-w-[1600px] mx-auto">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-white/[0.08]">
          {/* Column 1: Brand, Description, CTA, Trust Bullet Points */}
          <div className="lg:col-span-4 space-y-5 min-w-0">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <NextImage
                src="/logo-mark.svg"
                alt="Slateduo"
                width={30}
                height={30}
                className="w-[30px] h-[30px] object-contain"
              />
              <SlateduoWordmark size="lg" inverted />
            </Link>

            <p className="text-xs sm:text-sm text-[#9A968E] leading-relaxed max-w-sm">
              You bring the customers. Slateduo runs the business. The autonomous commerce operations platform engineered by{' '}
              <span className="text-[#E4E0D8] font-medium">{site.legalParent}</span>.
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
                <span className="text-xs font-medium text-[#D8D4CC]">0% Order Commission · Direct Bank Settlement</span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-[#DFC191]/12 border border-[#DFC191]/25 text-[#DFC191] flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-3 h-3" />
                </div>
                <span className="text-xs font-medium text-[#D8D4CC]">PostgreSQL Row-Level Security &amp; Automated SSL</span>
              </div>
            </div>
          </div>

          {/* Column 2: Product Silo */}
          <div className="lg:col-span-2 lg:pl-6 lg:border-l lg:border-white/[0.08] space-y-3 min-w-0">
            <button
              type="button"
              onClick={() => setOpenNavMobile(!openNavMobile)}
              className="w-full flex items-center justify-between text-left lg:cursor-default cursor-pointer py-1"
            >
              <h4 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C9B38C]">PRODUCT</h4>
              <ChevronDown
                className={`w-4 h-4 text-[#8E8A82] lg:hidden transition-transform duration-300 ${
                  openNavMobile ? 'rotate-180 text-[#F8EAD0]' : ''
                }`}
              />
            </button>

            <ul
              className={`space-y-3 text-xs font-medium text-[#9A968E] transition-all duration-300 ${
                openNavMobile ? 'block pt-2' : 'hidden lg:block'
              }`}
            >
              <li>
                <Link href="/features" className="flex items-center gap-2.5 hover:text-white transition-colors group">
                  <Star className="w-3.5 h-3.5 text-[#75716A] group-hover:text-[#DFC191]" />
                  <span>Features</span>
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="flex items-center gap-2.5 hover:text-white transition-colors group">
                  <Tag className="w-3.5 h-3.5 text-[#75716A] group-hover:text-[#DFC191]" />
                  <span>Pricing</span>
                </Link>
              </li>
              <li>
                <Link href="/integrations" className="flex items-center gap-2.5 hover:text-white transition-colors group">
                  <Plug className="w-3.5 h-3.5 text-[#75716A] group-hover:text-[#DFC191]" />
                  <span>Integrations</span>
                </Link>
              </li>
              <li>
                <Link href="/compare" className="flex items-center gap-2.5 hover:text-white transition-colors group">
                  <Scale className="w-3.5 h-3.5 text-[#75716A] group-hover:text-[#DFC191]" />
                  <span>Compare</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/commerce-friction-calculator"
                  className="flex items-center gap-2.5 hover:text-white transition-colors group"
                >
                  <Calculator className="w-3.5 h-3.5 text-[#75716A] group-hover:text-[#DFC191]" />
                  <span>Savings Calculator</span>
                </Link>
              </li>
              <li>
                <Link href="/changelog" className="flex items-center gap-2.5 hover:text-white transition-colors group">
                  <History className="w-3.5 h-3.5 text-[#75716A] group-hover:text-[#DFC191]" />
                  <span>Changelog</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company & Resources */}
          <div className="lg:col-span-2 lg:pl-6 lg:border-l lg:border-white/[0.08] space-y-3 min-w-0">
            <button
              type="button"
              onClick={() => setOpenCompanyMobile(!openCompanyMobile)}
              className="w-full flex items-center justify-between text-left lg:cursor-default cursor-pointer py-1"
            >
              <h4 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C9B38C]">COMPANY</h4>
              <ChevronDown
                className={`w-4 h-4 text-[#8E8A82] lg:hidden transition-transform duration-300 ${
                  openCompanyMobile ? 'rotate-180 text-[#F8EAD0]' : ''
                }`}
              />
            </button>

            <ul
              className={`space-y-3 text-xs font-medium text-[#9A968E] transition-all duration-300 ${
                openCompanyMobile ? 'block pt-2' : 'hidden lg:block'
              }`}
            >
              <li>
                <Link href="/about" className="flex items-center gap-2.5 hover:text-white transition-colors group">
                  <Building2 className="w-3.5 h-3.5 text-[#75716A] group-hover:text-[#DFC191]" />
                  <span>About &amp; Leadership</span>
                </Link>
              </li>
              <li>
                <Link href="/insights" className="flex items-center gap-2.5 hover:text-white transition-colors group">
                  <BookOpen className="w-3.5 h-3.5 text-[#75716A] group-hover:text-[#DFC191]" />
                  <span>Insights &amp; Guides</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="flex items-center gap-2.5 hover:text-white transition-colors group">
                  <Mail className="w-3.5 h-3.5 text-[#75716A] group-hover:text-[#DFC191]" />
                  <span>Contact</span>
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="flex items-center gap-2.5 hover:text-white transition-colors group">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#75716A] group-hover:text-[#DFC191]" />
                  <span>Privacy Policy</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="flex items-center gap-2.5 hover:text-white transition-colors group"
                >
                  <FileText className="w-3.5 h-3.5 text-[#75716A] group-hover:text-[#DFC191]" />
                  <span>Terms &amp; Conditions</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Direct Support */}
          <div className="lg:col-span-4 lg:pl-6 lg:border-l lg:border-white/[0.08] space-y-4 min-w-0">
            <h4 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C9B38C]">CONTACT</h4>

            <div className="space-y-3 text-xs font-medium text-[#9A968E]">
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 hover:text-white transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/[0.10] text-[#DFC191] flex items-center justify-center flex-shrink-0 group-hover:bg-[#DFC191] group-hover:text-[#09090B] group-hover:border-[#DFC191] transition-colors">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span className="break-all">{site.email}</span>
              </a>

              <a
                href={`tel:${site.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 hover:text-white transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/[0.10] text-[#DFC191] flex items-center justify-center flex-shrink-0 group-hover:bg-[#DFC191] group-hover:text-[#09090B] group-hover:border-[#DFC191] transition-colors">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <span>{site.phone}</span>
              </a>
            </div>

            <div className="luxury-glass-card rounded-2xl p-4 flex items-center gap-3.5 mt-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F8EAD0] to-[#C49E66] text-[#09090B] flex items-center justify-center flex-shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div className="space-y-0.5 min-w-0">
                <div className="text-xs font-semibold text-white">Direct Founder Onboarding</div>
                <div className="text-[11px] text-[#9A968E]">
                  Custom domain, Razorpay &amp; catalog migration guidance.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Multi-Region SEO Authority Silo Bar */}
        <div className="py-6 border-b border-white/[0.08] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C9B38C]">
              <Globe2 className="w-3.5 h-3.5" />
              <span>Regions We Serve</span>
            </div>
            <Link
              href="/locations"
              className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#8E8A82] hover:text-[#F8EAD0]"
            >
              View All Regions →
            </Link>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#8E8A82]">
            {regionalHubs.map((region) => (
              <Link
                key={region.slug}
                href={`/locations/${region.slug}`}
                className="hover:text-[#F8EAD0] transition-colors"
              >
                {region.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#75716A]">
          <div className="flex items-center gap-3">
            <a href="/llms.txt" className="font-mono-tech text-[11px] hover:text-[#DFC191] transition-colors">
              llms.txt
            </a>
            <span className="text-white/15">•</span>
            <a href="/sitemap.xml" className="font-mono-tech text-[11px] hover:text-[#DFC191] transition-colors">
              sitemap.xml
            </a>
          </div>

          <div className="text-center">
            © {new Date().getFullYear()} {site.name} · Engineered by {site.legalParent}.
          </div>

          <div className="flex items-center justify-center sm:justify-end gap-2">
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Slateduo Instagram"
              className="w-8 h-8 rounded-full bg-white/[0.03] border border-white/[0.10] text-[#9A968E] flex items-center justify-center hover:bg-[#DFC191] hover:text-[#09090B] hover:border-[#DFC191] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="Slateduo LinkedIn"
              className="w-8 h-8 rounded-full bg-white/[0.03] border border-white/[0.10] text-[#9A968E] flex items-center justify-center hover:bg-[#DFC191] hover:text-[#09090B] hover:border-[#DFC191] transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
            <a
              href={site.social.github}
              target="_blank"
              rel="noreferrer"
              aria-label="Slateduo GitHub"
              className="w-8 h-8 rounded-full bg-white/[0.03] border border-white/[0.10] text-[#9A968E] flex items-center justify-center hover:bg-[#DFC191] hover:text-[#09090B] hover:border-[#DFC191] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
