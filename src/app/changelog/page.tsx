import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import { changelogEntries } from '@/data/changelog'
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'

export const metadata = buildPageMetadata({
  title: 'Product Changelog & Engineering Releases',
  description:
    'Dated production releases across Slateduo: real-time order audio alerts, automated custom-domain SSL verification, direct Razorpay HMAC verification, and enterprise SEO/GEO updates.',
  path: '/changelog',
  keywords: ['Slateduo changelog', 'product updates', 'SaaS release notes'],
})

export default function ChangelogPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Changelog', path: '/changelog' },
  ])

  return (
    <div className="min-h-screen bg-[#060608] text-white">
      <JsonLd data={breadcrumb} />
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="container-k max-w-4xl space-y-12">
          <div className="space-y-4">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#C9B38C]">
              SHIPPED IN PRODUCTION
            </p>
            <h1 className="display-lg font-apple-display font-semibold text-white">Changelog</h1>
            <p className="lead-k text-[#A6A39C]">
              Continuous engineering upgrades shipped across storefronts, custom domains, real-time alerts, and payments.
            </p>
          </div>

          <div className="space-y-6">
            {changelogEntries.map((entry) => (
              <article
                key={entry.version}
                className="rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-6 sm:p-8 space-y-4"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono-tech text-xs px-2.5 py-1 rounded-md bg-[#DFC191]/15 border border-[#DFC191]/30 text-[#F8EAD0] font-semibold">
                    {entry.version}
                  </span>
                  <span className="font-mono-tech text-xs text-[#8E8A82]">{entry.date}</span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full bg-white/[0.05] text-[#C9C5BC]">
                    {entry.tag}
                  </span>
                </div>

                <h2 className="text-lg sm:text-xl font-semibold text-white">{entry.title}</h2>
                <p className="text-xs sm:text-sm text-[#A6A39C] leading-relaxed">{entry.summary}</p>

                <ul className="space-y-2.5 pt-2 border-t border-white/[0.06]">
                  {entry.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D8D4CC]">
                      <CheckCircle2 className="w-4 h-4 text-[#DFC191] shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="pt-2">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full luxury-gold-btn text-xs sm:text-sm font-semibold"
            >
              <span>Experience the Latest Release Free</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
