import Link from 'next/link'
import { ArrowRight, Scale } from 'lucide-react'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import { comparisons } from '@/data/comparisons'
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'

export const metadata = buildPageMetadata({
  title: 'Compare Slateduo — Objective Commerce Platform Comparisons',
  description:
    'Objective, technically accurate comparisons between Slateduo and Shopify, Dukaan, Mysto, and manual WhatsApp/spreadsheet selling.',
  path: '/compare',
  keywords: ['Slateduo vs Shopify', 'Slateduo vs Dukaan', 'Slateduo vs Mysto', 'Shopify alternative India 0% commission'],
})

export default function CompareHubPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Compare', path: '/compare' },
  ])

  return (
    <div className="min-h-screen bg-[#060608] text-white">
      <JsonLd data={breadcrumb} />
      <Navbar />

      <main className="pt-24 pb-20">
        <section className="pb-14 border-b border-white/[0.08]">
          <div className="container-k max-w-4xl space-y-4">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#C9B38C]">
              ARCHITECTURAL COMPARISONS
            </p>
            <h1 className="display-lg font-apple-display font-semibold text-white">
              How Slateduo compares — honestly and transparently.
            </h1>
            <p className="lead-k text-[#A6A39C]">
              Compare commissions, WhatsApp &amp; DM workflows, real-time profit tracking, and headless scalability side by side.
            </p>
          </div>
        </section>

        <section className="py-14">
          <div className="container-k grid grid-cols-1 md:grid-cols-2 gap-5">
            {comparisons.map((item) => (
              <Link
                key={item.slug}
                href={`/compare/${item.slug}`}
                className="group rounded-2xl border border-white/[0.08] bg-[#0B0B0E] hover:border-[#DFC191]/40 p-6 flex flex-col justify-between transition-all"
              >
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] text-[#DFC191]">
                    <Scale className="w-3.5 h-3.5" />
                    <span>SLATEDUO VS. {item.competitorName.toUpperCase()}</span>
                  </div>
                  <h2 className="text-base sm:text-lg font-semibold text-white group-hover:text-[#F8EAD0] leading-snug">
                    {item.headline}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#9E9A92] leading-relaxed">{item.summary}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center gap-1.5 text-xs font-semibold text-[#DFC191]">
                  <span>View full breakdown</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
