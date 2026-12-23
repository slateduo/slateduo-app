import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import { featureModules, getFeatureBySlug } from '@/data/features'
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildFeatureServiceJsonLd,
  buildPageMetadata,
} from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'

export function generateStaticParams() {
  return featureModules.map((mod) => ({ slug: mod.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const mod = getFeatureBySlug(params.slug)
  if (!mod) return {}

  return buildPageMetadata({
    title: `${mod.name} — Slateduo Feature Specification`,
    description: mod.summary,
    path: `/features/${mod.slug}`,
    keywords: [mod.name, mod.category, 'Slateduo feature', 'D2C operations SaaS'],
  })
}

export default function FeatureDetailPage({ params }: { params: { slug: string } }) {
  const mod = getFeatureBySlug(params.slug)
  if (!mod) notFound()

  const related = featureModules.filter((f) => f.slug !== mod.slug).slice(0, 3)

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Features', path: '/features' },
    { name: mod.shortName, path: `/features/${mod.slug}` },
  ])
  const serviceSchema = buildFeatureServiceJsonLd({
    name: `Slateduo ${mod.name}`,
    description: mod.summary,
    path: `/features/${mod.slug}`,
    serviceType: mod.category,
  })
  const faqSchema = buildFaqJsonLd(mod.faqs)

  return (
    <div className="min-h-screen bg-[#060608] text-white">
      <JsonLd data={[breadcrumb, serviceSchema, faqSchema]} />
      <Navbar />

      <main className="pt-24 pb-20">
        <section className="pb-14 border-b border-white/[0.08]">
          <div className="container-k space-y-6">
            <Link
              href="/features"
              className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#A6A39C] hover:text-[#F8EAD0] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Capabilities
            </Link>

            <div className="max-w-4xl space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono-tech text-xs px-2.5 py-1 rounded-md bg-[#DFC191]/15 border border-[#DFC191]/30 text-[#F8EAD0]">
                  MODULE {mod.index}
                </span>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#9E9A92]">
                  {mod.category}
                </span>
              </div>
              <h1 className="display-lg font-apple-display font-semibold text-white">
                {mod.headline}
              </h1>
              <p className="lead-k text-[#A6A39C] max-w-3xl">{mod.summary}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full luxury-gold-btn text-xs sm:text-sm font-semibold"
              >
                <span>Start Free with Slateduo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full luxury-glass-btn text-xs sm:text-sm font-medium"
              >
                <span>View Pricing Plans</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Operational Signals */}
        <section className="py-14 border-b border-white/[0.08]">
          <div className="container-k">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {mod.signals.map((sig) => (
                <div
                  key={sig.label}
                  className="rounded-2xl border border-white/[0.09] bg-[#0B0B0E] p-6 space-y-2"
                >
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8E8A82]">
                    {sig.label}
                  </p>
                  <p className="text-xl font-semibold text-[#F8EAD0]">{sig.value}</p>
                  <p className="text-xs text-[#A6A39C] leading-relaxed">{sig.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Problem -> Architecture -> Technical Specs */}
        <section className="py-14 border-b border-white/[0.08]">
          <div className="container-k grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-6 space-y-3">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#C9B38C]">
                  THE OPERATIONAL FRICTION
                </p>
                <p className="text-sm text-[#D8D4CC] leading-relaxed">{mod.problemStatement}</p>
              </div>

              <div className="rounded-2xl border border-[#DFC191]/25 bg-[#0E0D0B] p-6 space-y-3">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#DFC191]">
                  HOW SLATEDUO SOLVES IT
                </p>
                <p className="text-sm text-[#E4E0D8] leading-relaxed">{mod.solutionNarrative}</p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-6 space-y-4">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#C9B38C]">
                  LIVE WORKFLOW EXECUTION
                </p>
                <ol className="space-y-3">
                  {mod.workflows.map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-[#D8D4CC]">
                      <span className="font-mono-tech text-[11px] px-2 py-0.5 rounded bg-white/[0.06] text-[#DFC191] shrink-0 mt-0.5">
                        0{i + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-white/[0.09] bg-[#0B0B0E] p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#DFC191]">
                    TECHNICAL SPECIFICATIONS
                  </span>
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                </div>
                <dl className="space-y-3.5">
                  {mod.specs.map((spec) => (
                    <div key={spec.label} className="pb-3 border-b border-white/[0.06] last:border-0 last:pb-0">
                      <dt className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#8E8A82]">
                        {spec.label}
                      </dt>
                      <dd className="text-xs sm:text-sm font-medium text-white mt-1">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-6 space-y-4">
                <h2 className="text-sm font-semibold text-white">Frequently Asked Questions</h2>
                <div className="space-y-4">
                  {mod.faqs.map((faq) => (
                    <div key={faq.question} className="space-y-1.5">
                      <h3 className="text-xs font-semibold text-[#F8EAD0] flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#DFC191] shrink-0 mt-0.5" />
                        <span>{faq.question}</span>
                      </h3>
                      <p className="text-xs text-[#9E9A92] leading-relaxed pl-5">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Modules */}
        <section className="pt-14">
          <div className="container-k space-y-6">
            <h2 className="text-lg font-semibold text-white">Connected Slateduo Capabilities</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/features/${item.slug}`}
                  className="group rounded-2xl border border-white/[0.08] bg-[#0B0B0E] hover:border-[#DFC191]/40 p-5 space-y-2 transition-all"
                >
                  <span className="font-mono-tech text-[11px] text-[#DFC191]">{item.index}</span>
                  <h3 className="text-sm font-semibold text-white group-hover:text-[#F8EAD0]">{item.name}</h3>
                  <p className="text-xs text-[#9E9A92] line-clamp-2">{item.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
