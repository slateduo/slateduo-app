import Link from 'next/link'
import { ArrowRight, BookOpen, Clock, User } from 'lucide-react'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import { insightArticles } from '@/data/insights'
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'

export const metadata = buildPageMetadata({
  title: 'Engineering & Commerce Operations Insights',
  description:
    'Technical engineering notes and commerce operations guides authored by Slateduo leadership (Muhammed Siyad, CEO & Muhammed Rashid, CTO) on multi-tenant Next.js domains, WhatsApp commerce, 0% commission unit economics, and headless APIs.',
  path: '/insights',
  keywords: ['commerce engineering blog', 'Next.js multi-tenant SaaS', 'D2C unit economics', 'WhatsApp commerce architecture'],
})

export default function InsightsHubPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Insights', path: '/insights' },
  ])

  return (
    <div className="min-h-screen bg-[#060608] text-white">
      <JsonLd data={breadcrumb} />
      <Navbar />

      <main className="pt-24 pb-20">
        <section className="pb-14 border-b border-white/[0.08]">
          <div className="container-k max-w-4xl space-y-4">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#C9B38C]">
              ENGINEERING &amp; OPERATIONS PLAYBOOKS
            </p>
            <h1 className="display-lg font-apple-display font-semibold text-white">
              Deep guides on D2C operations, unit economics &amp; multi-tenant SaaS engineering.
            </h1>
            <p className="lead-k text-[#A6A39C]">
              Written directly by Slateduo’s engineering and product leadership — grounded in production systems, zero generic marketing fluff.
            </p>
          </div>
        </section>

        <section className="py-14">
          <div className="container-k grid grid-cols-1 md:grid-cols-2 gap-6">
            {insightArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                className="group rounded-2xl border border-white/[0.08] bg-[#0B0B0E] hover:border-[#DFC191]/40 p-6 flex flex-col justify-between transition-all"
              >
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-[#DFC191]/10 border border-[#DFC191]/25 text-[#F8EAD0]">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[#8E8A82]">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                  </div>
                  <h2 className="text-lg font-semibold text-white group-hover:text-[#F8EAD0] leading-snug transition-colors">
                    {article.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#9E9A92] leading-relaxed">{article.summary}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[#C9C5BC]">
                    <User className="w-3.5 h-3.5 text-[#DFC191]" />
                    <span>{article.authorName}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#DFC191]">
                    <BookOpen className="w-3.5 h-3.5" />
                    Read
                    <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                  </span>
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
