import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Sparkles, User } from 'lucide-react'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import { getInsightBySlug, insightArticles } from '@/data/insights'
import { featureModules } from '@/data/features'
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildTechArticleJsonLd,
} from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'

export function generateStaticParams() {
  return insightArticles.map((article) => ({ slug: article.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = getInsightBySlug(params.slug)
  if (!article) return {}

  return buildPageMetadata({
    title: article.title,
    description: article.summary,
    path: `/insights/${article.slug}`,
    keywords: article.keywords,
    type: 'article',
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    authors: [article.authorName],
  })
}

export default function InsightArticlePage({ params }: { params: { slug: string } }) {
  const article = getInsightBySlug(params.slug)
  if (!article) notFound()

  const relatedModules = featureModules.filter((m) => article.relatedFeatureSlugs.includes(m.slug))

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Insights', path: '/insights' },
    { name: article.title, path: `/insights/${article.slug}` },
  ])
  const articleSchema = buildTechArticleJsonLd({
    headline: article.title,
    description: article.summary,
    path: `/insights/${article.slug}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    authorId: article.authorId,
    authorName: article.authorName,
    authorRole: article.authorRole,
    keywords: article.keywords,
  })
  const faqSchema = buildFaqJsonLd(article.faqs)

  return (
    <div className="min-h-screen bg-[#060608] text-white">
      <JsonLd data={[breadcrumb, articleSchema, faqSchema]} />
      <Navbar />

      <main className="pt-24 pb-20">
        <article className="container-k max-w-4xl">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#A6A39C] hover:text-[#F8EAD0] mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Insights
          </Link>

          <header className="space-y-4 pb-8 border-b border-white/[0.08]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-[#DFC191]/12 border border-[#DFC191]/25 text-[#F8EAD0]">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[#8E8A82]">
                <Clock className="w-3 h-3" />
                {article.readTime}
              </span>
              <span className="font-mono-tech text-[11px] text-[#8E8A82]">
                Updated {article.updatedAt}
              </span>
            </div>

            <h1 className="display-md font-apple-display font-semibold text-white">{article.title}</h1>
            <p className="lead-k text-[#A6A39C]">{article.summary}</p>

            <div className="flex items-center gap-3 pt-2">
              <div className="w-9 h-9 rounded-full bg-[#151412] border border-[#DFC191]/35 flex items-center justify-center text-[#DFC191]">
                <User className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">{article.authorName}</p>
                <p className="text-[11px] text-[#8E8A82]">{article.authorRole}</p>
              </div>
            </div>
          </header>

          {/* Key Architectural Takeaways Box (GEO / AI Overviews Structured Summary) */}
          <div className="my-8 rounded-2xl border border-[#DFC191]/30 bg-[#11100D] p-6 space-y-3.5">
            <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#DFC191]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Key Architectural Takeaways</span>
            </div>
            <ul className="space-y-2.5">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#ECE8E0] leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#DFC191] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Body */}
          <div className="space-y-10">
            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm sm:text-[15px] text-[#B8B5AD] leading-relaxed">
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="space-y-2.5 pt-1">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D8D4CC] leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#DFC191] shrink-0 mt-2" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* FAQs */}
          <section className="mt-12 pt-10 border-t border-white/[0.08] space-y-4">
            <h2 className="text-lg font-semibold text-white">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {article.faqs.map((faq) => (
                <div key={faq.question} className="rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-5 space-y-1.5">
                  <h3 className="text-sm font-semibold text-[#F8EAD0]">{faq.question}</h3>
                  <p className="text-xs sm:text-sm text-[#9E9A92] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Related Modules */}
          {relatedModules.length > 0 && (
            <section className="mt-12 pt-10 border-t border-white/[0.08] space-y-4">
              <h2 className="text-sm font-mono-tech uppercase tracking-[0.18em] text-[#C9B38C]">
                RELATED SLATEDUO CAPABILITIES
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedModules.map((mod) => (
                  <Link
                    key={mod.slug}
                    href={`/features/${mod.slug}`}
                    className="group rounded-2xl border border-white/[0.08] bg-[#0B0B0E] hover:border-[#DFC191]/40 p-4 space-y-1.5 transition-all"
                  >
                    <span className="font-mono-tech text-[10px] text-[#DFC191]">{mod.index}</span>
                    <div className="text-xs font-semibold text-white group-hover:text-[#F8EAD0]">
                      {mod.name}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* CTA */}
          <div className="mt-12 rounded-2xl border border-[#DFC191]/30 bg-[#11100D] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-white">Put this architecture to work in 2 minutes.</h3>
              <p className="text-xs text-[#9E9A92]">Start free on Slateduo Starter with 0% order commission.</p>
            </div>
            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full luxury-gold-btn text-xs font-semibold shrink-0"
            >
              <span>Start Free</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  )
}
