import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import { comparisons, getComparisonBySlug } from '@/data/comparisons'
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'

export function generateStaticParams() {
  return comparisons.map((c) => ({ slug: c.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const item = getComparisonBySlug(params.slug)
  if (!item) return {}

  return buildPageMetadata({
    title: `Slateduo vs ${item.competitorName}`,
    description: item.summary,
    path: `/compare/${item.slug}`,
    keywords: [`Slateduo vs ${item.competitorName}`, `${item.competitorName} alternative`, '0% commission ecommerce SaaS'],
  })
}

export default function ComparisonDetailPage({ params }: { params: { slug: string } }) {
  const item = getComparisonBySlug(params.slug)
  if (!item) notFound()

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Compare', path: '/compare' },
    { name: `Slateduo vs ${item.competitorName}`, path: `/compare/${item.slug}` },
  ])
  const faqSchema = buildFaqJsonLd(item.faqs)

  return (
    <div className="min-h-screen bg-[#060608] text-white">
      <JsonLd data={[breadcrumb, faqSchema]} />
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="container-k max-w-5xl space-y-10">
          <div className="space-y-4">
            <Link
              href="/compare"
              className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#A6A39C] hover:text-[#F8EAD0]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Comparisons
            </Link>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C9B38C]">
              OBJECTIVE COMPARISON
            </p>
            <h1 className="display-md font-apple-display font-semibold text-white">{item.headline}</h1>
            <p className="lead-k text-[#A6A39C]">{item.summary}</p>
          </div>

          {/* Comparison Matrix (Responsive scroll-safe table on narrow screens) */}
          <div className="rounded-2xl border border-white/[0.09] bg-[#0B0B0E] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-white/[0.02]">
                    <th className="py-3.5 px-5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#8E8A82]">
                      Capability
                    </th>
                    <th className="py-3.5 px-5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#DFC191]">
                      Slateduo
                    </th>
                    <th className="py-3.5 px-5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#A6A39C]">
                      {item.competitorName}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {item.rows.map((row) => (
                    <tr key={row.criterion} className="border-b border-white/[0.06] last:border-0">
                      <td className="py-4 px-5 text-xs sm:text-sm font-semibold text-white">{row.criterion}</td>
                      <td className="py-4 px-5 text-xs sm:text-sm text-[#F5E4C3]">{row.slateduo}</td>
                      <td className="py-4 px-5 text-xs sm:text-sm text-[#9E9A92]">{row.competitor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Honest Fit Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-[#DFC191]/35 bg-[#12110E] p-6 space-y-2.5">
              <h2 className="text-sm font-semibold text-[#F8EAD0]">Choose Slateduo when:</h2>
              <p className="text-xs sm:text-sm text-[#D8D4CC] leading-relaxed">{item.bestForSlateduo}</p>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-6 space-y-2.5">
              <h2 className="text-sm font-semibold text-white">Choose {item.competitorName} when:</h2>
              <p className="text-xs sm:text-sm text-[#9E9A92] leading-relaxed">{item.bestForCompetitor}</p>
            </div>
          </div>

          {/* FAQs */}
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-white">Common Questions</h2>
            {item.faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-5 space-y-1.5">
                <h3 className="text-sm font-semibold text-[#F8EAD0] flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#DFC191] shrink-0 mt-0.5" />
                  <span>{faq.question}</span>
                </h3>
                <p className="text-xs sm:text-sm text-[#9E9A92] leading-relaxed pl-6">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full luxury-gold-btn text-xs sm:text-sm font-semibold"
            >
              <span>Try Slateduo Free</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/tools/commerce-friction-calculator"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full luxury-glass-btn text-xs sm:text-sm font-medium"
            >
              <span>Calculate Your Commission Savings</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
