import Link from 'next/link'
import { ArrowRight, Plug } from 'lucide-react'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import { integrations } from '@/data/integrations'
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'

export const metadata = buildPageMetadata({
  title: 'Integrations — Razorpay, Shiprocket, WhatsApp, Cloudinary & Headless API',
  description:
    'Native commerce infrastructure integrations built into Slateduo: direct Razorpay payments, encrypted Shiprocket shipping, WhatsApp Smart Paste, Cloudinary CDN, Custom Domains, and Headless REST API.',
  path: '/integrations',
  keywords: ['Razorpay integration', 'Shiprocket integration', 'WhatsApp ecommerce CRM', 'Cloudinary CDN', 'headless API'],
})

export default function IntegrationsHubPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Integrations', path: '/integrations' },
  ])

  return (
    <div className="min-h-screen bg-[#060608] text-white">
      <JsonLd data={breadcrumb} />
      <Navbar />

      <main className="pt-24 pb-20">
        <section className="pb-14 border-b border-white/[0.08]">
          <div className="container-k max-w-4xl space-y-4">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#C9B38C]">
              CONNECTED INFRASTRUCTURE
            </p>
            <h1 className="display-lg font-apple-display font-semibold text-white">
              Native integrations engineered into the core — zero plugin sprawl.
            </h1>
            <p className="lead-k text-[#A6A39C]">
              Connect your own Razorpay keys, Shiprocket couriers, WhatsApp workflows, custom DNS registrars, and headless frontends directly inside Slateduo.
            </p>
          </div>
        </section>

        <section className="py-14">
          <div className="container-k grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {integrations.map((item) => (
              <Link
                key={item.slug}
                href={`/integrations/${item.slug}`}
                className="group rounded-2xl border border-white/[0.08] bg-[#0B0B0E] hover:border-[#DFC191]/40 p-6 flex flex-col justify-between transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#DFC191]">
                      {item.category}
                    </span>
                    <Plug className="w-3.5 h-3.5 text-white/30 group-hover:text-[#DFC191]" />
                  </div>
                  <h2 className="text-base font-semibold text-white group-hover:text-[#F8EAD0]">
                    {item.name}
                  </h2>
                  <p className="text-xs text-[#9E9A92] leading-relaxed">{item.tagline}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center gap-1.5 text-xs font-semibold text-[#DFC191]">
                  <span>Architecture &amp; setup</span>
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
