import Link from 'next/link'
import { ArrowRight, Calculator } from 'lucide-react'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'

export const metadata = buildPageMetadata({
  title: 'Free Commerce Operations Tools & Calculators',
  description:
    'Zero-login interactive tools engineered by Slateduo to measure operational DM friction, monthly order workload, and annual platform commission savings.',
  path: '/tools',
  keywords: ['ecommerce commission calculator', 'D2C operational friction tool', 'free SaaS calculator India'],
})

export default function ToolsHubPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Tools', path: '/tools' },
  ])

  return (
    <div className="min-h-screen bg-[#060608] text-white">
      <JsonLd data={breadcrumb} />
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="container-k max-w-5xl space-y-10">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#C9B38C]">
              FREE INTERACTIVE UTILITIES · ZERO LOGIN
            </p>
            <h1 className="display-lg font-apple-display font-semibold text-white">
              Diagnostic tools for independent commerce founders.
            </h1>
            <p className="lead-k text-[#A6A39C]">
              Model real numbers before paying commissions or spending another month buried in manual DM orders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Link
              href="/tools/commerce-friction-calculator"
              className="group rounded-2xl border border-[#DFC191]/35 bg-[#100F0C] hover:border-[#DFC191]/60 p-6 flex flex-col justify-between transition-all"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#DFC191]/15 border border-[#DFC191]/30 flex items-center justify-center text-[#DFC191]">
                  <Calculator className="w-5 h-5" />
                </div>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#DFC191] block">
                  INTERACTIVE DIAGNOSTIC
                </span>
                <h2 className="text-lg font-semibold text-white group-hover:text-[#F8EAD0]">
                  Operational Friction &amp; Commission Savings Calculator
                </h2>
                <p className="text-xs sm:text-sm text-[#9E9A92] leading-relaxed">
                  Calculate exactly how many hours per year you lose to manual DM processing and how much annual revenue a 2%–5% per-order cut drains from your store.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center gap-1.5 text-xs font-semibold text-[#DFC191]">
                <span>Open Calculator</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
