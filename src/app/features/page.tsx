import Link from 'next/link'
import { ArrowRight, Layers } from 'lucide-react'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import FeaturesSection from '@/components/landing/FeaturesSection'
import ArchitectureStack from '@/components/landing/ArchitectureStack'
import { featureModules } from '@/data/features'
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'

export const metadata = buildPageMetadata({
  title: 'Product Features & Commerce Operations Modules',
  description:
    'Explore Slateduo’s connected SaaS capabilities: custom-domain storefronts with automated SSL, real-time order and net profit desk, WhatsApp Smart Paste CRM, direct 0% commission Razorpay checkout, Shiprocket dispatch, and Headless Commerce APIs.',
  path: '/features',
  keywords: ['commerce features', 'custom domain storefront', 'WhatsApp Smart Paste', 'Shiprocket dispatch', 'headless API'],
})

export default function FeaturesPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Features', path: '/features' },
  ])

  return (
    <div className="min-h-screen bg-[#060608] text-white">
      <JsonLd data={breadcrumb} />
      <Navbar />
      <main className="pt-16">
        <FeaturesSection />

        {/* Deep-Dive Module Index */}
        <section className="py-16 lg:py-24 bg-[#060608] border-b border-white/[0.08]">
          <div className="container-k">
            <div className="max-w-2xl mb-10 space-y-3">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#C9B38C]">
                TECHNICAL DEEP DIVES
              </p>
              <h2 className="display-md font-apple-display font-semibold text-[#F5F5F7]">
                Inspect every module in detail.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {featureModules.map((mod) => (
                <Link
                  key={mod.slug}
                  href={`/features/${mod.slug}`}
                  className="group rounded-2xl border border-white/[0.08] bg-[#0B0B0E] hover:border-[#DFC191]/40 p-6 flex flex-col justify-between transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs text-[#DFC191]">{mod.index}</span>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#8E8A82]">
                        {mod.category}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-white group-hover:text-[#F8EAD0] transition-colors">
                      {mod.name}
                    </h3>
                    <p className="text-xs text-[#9E9A92] leading-relaxed">{mod.summary}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold text-[#DFC191]">
                    <span className="inline-flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5" />
                      Specifications
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ArchitectureStack />
      </main>
      <Footer />
    </div>
  )
}
