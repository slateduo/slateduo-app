import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import { getIntegrationBySlug, integrations } from '@/data/integrations'
import { buildBreadcrumbJsonLd, buildFeatureServiceJsonLd, buildPageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'

export function generateStaticParams() {
  return integrations.map((item) => ({ slug: item.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const item = getIntegrationBySlug(params.slug)
  if (!item) return {}

  return buildPageMetadata({
    title: `${item.name} Integration — Slateduo`,
    description: `${item.tagline} ${item.summary}`,
    path: `/integrations/${item.slug}`,
    keywords: [`Slateduo ${item.name}`, `${item.name} integration`, item.category],
  })
}

export default function IntegrationDetailPage({ params }: { params: { slug: string } }) {
  const item = getIntegrationBySlug(params.slug)
  if (!item) notFound()

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Integrations', path: '/integrations' },
    { name: item.name, path: `/integrations/${item.slug}` },
  ])
  const serviceSchema = buildFeatureServiceJsonLd({
    name: `Slateduo ${item.name} Integration`,
    description: item.summary,
    path: `/integrations/${item.slug}`,
    serviceType: item.category,
  })

  return (
    <div className="min-h-screen bg-[#060608] text-white">
      <JsonLd data={[breadcrumb, serviceSchema]} />
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="container-k max-w-4xl space-y-10">
          <div className="space-y-4">
            <Link
              href="/integrations"
              className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#A6A39C] hover:text-[#F8EAD0]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Integrations
            </Link>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C9B38C]">
              {item.category}
            </p>
            <h1 className="display-md font-apple-display font-semibold text-white">
              Slateduo + {item.name}
            </h1>
            <p className="lead-k text-[#A6A39C]">{item.summary}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-6 space-y-4">
              <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#DFC191]">
                DATA &amp; EXECUTION FLOW
              </h2>
              <ol className="space-y-3">
                {item.architectureFlow.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#D8D4CC]">
                    <span className="font-mono-tech text-[11px] text-[#DFC191] shrink-0">0{idx + 1}</span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-6 space-y-4">
              <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span>SECURITY &amp; ISOLATION</span>
              </div>
              <ul className="space-y-3">
                {item.securityNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D8D4CC] leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-2" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-6 space-y-4">
            <h2 className="text-sm font-semibold text-white">Quick Setup Steps</h2>
            <ol className="space-y-2.5">
              {item.setupSteps.map((step, idx) => (
                <li key={idx} className="text-xs sm:text-sm text-[#B8B5AD] leading-relaxed">
                  <span className="font-mono-tech text-[#DFC191] mr-2">{idx + 1}.</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full luxury-gold-btn text-xs sm:text-sm font-semibold"
            >
              <span>Connect {item.name} Free</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={`/features/${item.relatedFeatureSlug}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full luxury-glass-btn text-xs sm:text-sm font-medium"
            >
              <span>Read Module Specification</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
