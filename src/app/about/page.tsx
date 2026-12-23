import Link from 'next/link'
import { ArrowRight, ShieldCheck, Store, Zap, Layers, Cpu, Compass } from 'lucide-react'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import { site } from '@/lib/site'
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'

export const metadata = buildPageMetadata({
  title: 'About Slateduo & Leadership — Engineered by Kaltrid Technologies',
  description:
    'Meet the leadership behind Slateduo — CEO Muhammed Siyad and CTO Muhammed Rashid — building autonomous, zero-commission commerce operations software at Kaltrid Technologies.',
  path: '/about',
  keywords: [
    'About Slateduo',
    'Kaltrid Technologies',
    'Muhammed Siyad CEO Slateduo',
    'Muhammed Rashid CTO Slateduo',
    'Kerala SaaS company',
  ],
})

export default function AboutPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ])

  return (
    <div className="min-h-screen bg-[#060608] text-white">
      <JsonLd data={breadcrumb} />
      <Navbar />

      <main className="pt-24 pb-20">
        {/* Hero */}
        <section className="pb-16 border-b border-white/[0.08]">
          <div className="container-k max-w-4xl space-y-5">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#C9B38C]">
              ABOUT SLATEDUO · ENGINEERED BY {site.legalParent.toUpperCase()}
            </p>
            <h1 className="display-lg font-apple-display font-semibold text-[#F5F5F7]">
              You bring the customers.{' '}
              <span className="bg-gradient-to-r from-white via-[#F5E4C3] to-[#C9B38C] bg-clip-text text-transparent">
                Slateduo runs the business.
              </span>
            </h1>
            <p className="lead-k text-[#A6A39C]">
              Slateduo is built around one architectural conviction: independent sellers, boutiques, and D2C teams deserve the operational discipline of modern enterprise software — without transaction commissions, plugin bloat, or complex setup.
            </p>
          </div>
        </section>

        {/* Engineering Philosophy */}
        <section className="py-16 border-b border-white/[0.08]">
          <div className="container-k">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  icon: Store,
                  title: 'Brand-First Storefronts',
                  text: 'Connect your own apex domain or subdomain with automated HTTPS so buyers trust your brand from the first tap.',
                },
                {
                  icon: Zap,
                  title: 'Zero Commission Model',
                  text: 'Payments route directly through your own Razorpay keys or UPI ID. We never pool merchant funds or take a percentage cut.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Database-Level Isolation',
                  text: 'Strict PostgreSQL Row-Level Security and column-level grants shield wholesale costs and gateway secrets.',
                },
                {
                  icon: Layers,
                  title: 'Standard to Headless',
                  text: 'Start with a ready-made storefront in two minutes and unlock scoped REST APIs whenever you build a bespoke frontend.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-6 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#DFC191]/12 border border-[#DFC191]/25 text-[#DFC191] flex items-center justify-center">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-sm font-semibold text-white">{item.title}</h2>
                  <p className="text-xs text-[#9E9A92] leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Verified Leadership Section (Linked to Schema.org @graph Person Entities) */}
        <section id="leadership" className="py-16 border-b border-white/[0.08]">
          <div className="container-k space-y-8">
            <div className="max-w-2xl space-y-2.5">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#C9B38C]">
                LEADERSHIP &amp; FOUNDERS
              </p>
              <h2 className="display-md font-apple-display font-semibold text-white">
                Built directly by product &amp; systems engineers.
              </h2>
              <p className="text-sm text-[#9E9A92] leading-relaxed">
                Headquartered in {site.headquartersRegion}, serving independent commerce teams across Kerala, India, the UAE, full GCC, and the United States.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {site.leadership.map((leader) => {
                const Icon = leader.shortRole === 'CEO' ? Compass : Cpu
                const initials = leader.name
                  .split(' ')
                  .map((p) => p[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase()

                return (
                  <div
                    key={leader.id}
                    id={leader.id}
                    className="rounded-2xl border border-white/[0.09] bg-[#0B0B0E] p-6 sm:p-8 space-y-5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1E1C17] to-[#0D0D10] border border-[#DFC191]/35 flex items-center justify-center font-mono-tech text-base font-bold text-[#F8EAD0] shrink-0">
                          {initials}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">{leader.name}</h3>
                          <p className="text-xs font-medium text-[#DFC191]">{leader.role}</p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.10] text-[#D8D4CC]">
                        <Icon className="w-3 h-3 text-[#DFC191]" />
                        {leader.shortRole}
                      </span>
                    </div>

                    <p className="text-xs font-mono-tech uppercase tracking-[0.12em] text-[#8E8A82]">
                      {leader.focus}
                    </p>
                    <p className="text-xs sm:text-sm text-[#B8B5AD] leading-relaxed">{leader.bio}</p>

                    <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.06]">
                      {leader.knowsAbout.map((topic) => (
                        <span
                          key={topic}
                          className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[#D8D4CC]"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="pt-16">
          <div className="container-k">
            <div className="rounded-2xl border border-[#DFC191]/30 bg-[#100F0C] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h2 className="text-xl sm:text-2xl font-semibold text-white">
                  Start with a clean slate. Run as a Duo.
                </h2>
                <p className="text-xs sm:text-sm text-[#A6A39C]">
                  Launch your storefront free or reach out directly to our founding engineering team.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Link
                  href="/signup"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full luxury-gold-btn text-xs sm:text-sm font-semibold"
                >
                  <span>Start Free</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full luxury-glass-btn text-xs sm:text-sm font-medium"
                >
                  <span>Contact Founders</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
