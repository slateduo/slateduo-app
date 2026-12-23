import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Footer from '@/components/landing/Footer'
import Navbar from '@/components/landing/Navbar'
import PricingSection from '@/components/landing/PricingSection'
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'

export const metadata = buildPageMetadata({
  title: 'Pricing — Transparent 0% Commission Plans',
  description:
    'Start free forever on Slateduo Starter (₹0), scale with Booster (₹299/mo), unlock custom domains & direct Razorpay on Growth Pro (₹699/mo), or activate Headless APIs on Autopilot AI (₹1,999/mo). 0% per-order commission across every tier.',
  path: '/pricing',
  keywords: ['Slateduo pricing', '0% commission store builder India', 'Razorpay storefront pricing', 'custom domain ecommerce pricing'],
})

const BILLING_FAQS = [
  {
    question: 'Does Slateduo charge any commission or percentage cut on orders?',
    answer:
      'Never. Slateduo charges 0% platform commission across Starter, Booster, Growth Pro, and Autopilot AI. You only pay your own payment gateway’s standard transaction fee if buyers pay online via Razorpay.',
  },
  {
    question: 'Which plan includes my own custom domain and free SSL?',
    answer:
      'Slateduo Growth Pro (₹699/mo) and Autopilot AI (₹1,999/mo) include automated custom-domain connection with free HTTPS/SSL provisioning and companion www redirection.',
  },
  {
    question: 'Can I start free and upgrade only when my store grows?',
    answer:
      'Yes. Slateduo Starter is ₹0 forever with no credit card required, covering up to 25 monthly orders, 20 products, instant storefront, CRM, and automated invoices.',
  },
]

export default function PricingPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Pricing', path: '/pricing' },
  ])
  const faqSchema = buildFaqJsonLd(BILLING_FAQS)

  return (
    <div className="min-h-screen bg-[#060608] text-white">
      <JsonLd data={[breadcrumb, faqSchema]} />
      <Navbar />
      <main className="pt-20 lg:pt-24">
        <PricingSection />

        {/* Honest Billing FAQ & Calculator Cross-Link */}
        <section className="py-16 bg-[#070709] border-t border-white/[0.08]">
          <div className="container-k grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C9B38C]">
                TRANSPARENT BILLING
              </p>
              <h2 className="display-md font-apple-display font-semibold text-white">
                Flat subscription pricing. Zero hidden order cuts.
              </h2>
              <p className="text-sm text-[#9E9A92] leading-relaxed">
                Unsure how much a 2%–4% per-order fee costs your store each year? Model your exact monthly volume in our zero-login calculator.
              </p>
              <Link
                href="/tools/commerce-friction-calculator"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full luxury-glass-btn text-xs font-semibold"
              >
                <span>Open Commission Savings Calculator</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {BILLING_FAQS.map((faq) => (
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
        </section>
      </main>
      <Footer />
    </div>
  )
}
