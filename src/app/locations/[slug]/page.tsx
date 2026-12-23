import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, CheckCircle2, Globe2, MapPin } from 'lucide-react'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import { getRegionBySlug, regionalHubs } from '@/data/locations'
import { featureModules } from '@/data/features'
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildRegionServiceJsonLd,
} from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'

export function generateStaticParams() {
  return regionalHubs.map((region) => ({ slug: region.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const region = getRegionBySlug(params.slug)
  if (!region) return {}

  return buildPageMetadata({
    title: `E-Commerce & Business Operations SaaS for ${region.displayTitle}`,
    description: `${region.tagline} ${region.heroSummary}`,
    path: `/locations/${region.slug}`,
    keywords: [
      `${region.name} ecommerce platform`,
      `${region.name} online store builder`,
      `${region.name} D2C SaaS`,
      `${region.country} WhatsApp commerce`,
      'Slateduo',
    ],
  })
}

export default function RegionDetailPage({ params }: { params: { slug: string } }) {
  const region = getRegionBySlug(params.slug)
  if (!region) notFound()

  const recommended = featureModules.filter((m) => region.recommendedModules.includes(m.slug))
  const nearby = regionalHubs.filter((r) => region.nearbySlugs.includes(r.slug))

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Regions', path: '/locations' },
    { name: region.name, path: `/locations/${region.slug}` },
  ])
  const regionService = buildRegionServiceJsonLd({
    regionName: region.displayTitle,
    description: `${region.tagline} ${region.heroSummary}`,
    path: `/locations/${region.slug}`,
    country: region.country,
  })
  const faqSchema = buildFaqJsonLd(region.faqs)

  return (
    <div className="min-h-screen bg-[#060608] text-white">
      <JsonLd data={[breadcrumb, regionService, faqSchema]} />
      <Navbar />

      <main className="pt-24 pb-20">
        {/* Hero */}
        <section className="pb-14 border-b border-white/[0.08]">
          <div className="container-k space-y-6">
            <Link
              href="/locations"
              className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#A6A39C] hover:text-[#F8EAD0]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Regions Served
            </Link>

            <div className="max-w-4xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.10] font-mono-tech text-[11px] text-[#DFC191]">
                <MapPin className="w-3 h-3" />
                <span>SERVING TEAMS &amp; BRANDS ACROSS {region.displayTitle.toUpperCase()}</span>
              </div>
              <h1 className="display-lg font-apple-display font-semibold text-white">
                Autonomous commerce operations built for {region.displayTitle}.
              </h1>
              <p className="lead-k text-[#A6A39C]">{region.heroSummary}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full luxury-gold-btn text-xs sm:text-sm font-semibold"
              >
                <span>Launch Free Storefront</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/tools/commerce-friction-calculator"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full luxury-glass-btn text-xs sm:text-sm font-medium"
              >
                <span>Calculate Commission Savings</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Regional Market Context & Local Operational Challenges */}
        <section className="py-14 border-b border-white/[0.08]">
          <div className="container-k grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C9B38C]">
                REGIONAL COMMERCE CONTEXT
              </p>
              <h2 className="display-md font-apple-display font-semibold text-white">
                Why brands in {region.name} switch to Slateduo.
              </h2>
              <p className="text-sm text-[#A6A39C] leading-relaxed">{region.marketContext}</p>
              <div className="rounded-xl border border-[#DFC191]/25 bg-[#DFC191]/[0.05] p-4 text-xs text-[#F5E4C3] leading-relaxed">
                <strong className="text-white block mb-1">Regional Billing &amp; Operations Note:</strong>
                {region.currencyNote}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {region.localChallenges.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-6 space-y-2"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono-tech text-xs text-[#DFC191]">0{idx + 1}</span>
                    <h3 className="text-sm sm:text-base font-semibold text-white">{item.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#9E9A92] leading-relaxed pl-6">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Recommended Slateduo Modules */}
        <section className="py-14 border-b border-white/[0.08]">
          <div className="container-k space-y-6">
            <div className="space-y-2">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C9B38C]">
                RECOMMENDED CONFIGURATION
              </p>
              <h2 className="text-xl sm:text-2xl font-semibold text-white">
                Core Slateduo modules for {region.name} merchants
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recommended.map((mod) => (
                <Link
                  key={mod.slug}
                  href={`/features/${mod.slug}`}
                  className="group rounded-2xl border border-white/[0.08] bg-[#0B0B0E] hover:border-[#DFC191]/40 p-5 space-y-2 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[11px] text-[#DFC191]">{mod.index}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#8E8A82] group-hover:text-[#DFC191]" />
                  </div>
                  <h3 className="text-sm font-semibold text-white">{mod.name}</h3>
                  <p className="text-xs text-[#9E9A92] leading-relaxed">{mod.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Regional FAQs & Neighboring Hubs */}
        <section className="pt-14">
          <div className="container-k grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-lg font-semibold text-white">
                Frequently Asked Questions — {region.displayTitle}
              </h2>
              <div className="space-y-3">
                {region.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-5 space-y-2"
                  >
                    <h3 className="text-sm font-semibold text-[#F8EAD0] flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#DFC191] shrink-0 mt-0.5" />
                      <span>{faq.question}</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-[#9E9A92] leading-relaxed pl-6">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C9B38C]">
                  <Globe2 className="w-4 h-4" />
                  <span>Nearby Regional Hubs</span>
                </div>
                <div className="space-y-2.5">
                  {nearby.map((other) => (
                    <Link
                      key={other.slug}
                      href={`/locations/${other.slug}`}
                      className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] hover:border-[#DFC191]/35 px-4 py-3 text-xs font-medium text-[#E4E0D8] transition-colors"
                    >
                      <span>{other.displayTitle}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#DFC191]" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
