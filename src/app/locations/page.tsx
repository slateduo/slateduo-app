import Link from 'next/link'
import { ArrowRight, Globe2, MapPin } from 'lucide-react'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import { regionalHubs } from '@/data/locations'
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'

export const metadata = buildPageMetadata({
  title: 'Regions We Serve — Kerala, India, UAE, GCC & USA Commerce SaaS',
  description:
    'Slateduo is a global cloud commerce operations platform headquartered in Kerala, India, serving online sellers, boutiques, and D2C brands across Kottakkal, Calicut, Kerala, UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain, GCC, and the USA.',
  path: '/locations',
  keywords: [
    'Kerala ecommerce SaaS',
    'Kottakkal online store platform',
    'Calicut D2C store builder',
    'UAE Dubai boutique storefront',
    'GCC social commerce SaaS',
    'USA headless commerce backend',
  ],
})

const GROUPS = ['Kerala & India', 'UAE & GCC', 'North America'] as const

export default function LocationsHubPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Regions We Serve', path: '/locations' },
  ])

  return (
    <div className="min-h-screen bg-[#060608] text-white">
      <JsonLd data={breadcrumb} />
      <Navbar />

      <main className="pt-24 pb-20">
        <section className="pb-14 border-b border-white/[0.08]">
          <div className="container-k max-w-4xl space-y-4">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#C9B38C]">
              GLOBAL SAAS · REGIONAL AUTHORITY HUBS
            </p>
            <h1 className="display-lg font-apple-display font-semibold text-white">
              Built in Kerala. Operating storefronts across India, the GCC &amp; the United States.
            </h1>
            <p className="lead-k text-[#A6A39C]">
              Every region brings distinct buyer habits — from Malayalam and English Instagram commerce in Kottakkal and Calicut to luxury WhatsApp boutiques in Dubai, Riyadh, and Doha, and headless Next.js D2C teams in the United States.
            </p>
          </div>
        </section>

        <section className="py-14">
          <div className="container-k space-y-12">
            {GROUPS.map((groupName) => {
              const items = regionalHubs.filter((r) => r.regionGroup === groupName)
              return (
                <div key={groupName} className="space-y-5">
                  <div className="flex items-center gap-2.5 border-b border-white/[0.08] pb-3">
                    <Globe2 className="w-4 h-4 text-[#DFC191]" />
                    <h2 className="text-base font-semibold text-white">{groupName}</h2>
                    <span className="font-mono-tech text-[11px] text-[#8E8A82]">
                      ({items.length} hubs)
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {items.map((region) => (
                      <Link
                        key={region.slug}
                        href={`/locations/${region.slug}`}
                        className="group rounded-2xl border border-white/[0.08] bg-[#0B0B0E] hover:border-[#DFC191]/40 p-5 flex flex-col justify-between transition-all"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between text-[11px] text-[#C9B38C]">
                            <span className="inline-flex items-center gap-1.5 font-mono-tech uppercase tracking-[0.14em]">
                              <MapPin className="w-3 h-3" />
                              {region.country}
                            </span>
                          </div>
                          <h3 className="text-base font-semibold text-white group-hover:text-[#F8EAD0]">
                            {region.displayTitle}
                          </h3>
                          <p className="text-xs text-[#9E9A92] leading-relaxed">{region.heroSummary}</p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center gap-1.5 text-xs font-semibold text-[#DFC191]">
                          <span>Regional guide</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
