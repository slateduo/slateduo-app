import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import { FrictionCalculator } from '@/components/tools/FrictionCalculator'
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'

export const metadata = buildPageMetadata({
  title: 'Commerce Friction & Commission Savings Calculator (Free Tool)',
  description:
    'Interactive zero-login calculator for D2C brands and Instagram/WhatsApp sellers: model annual INR savings at 0% platform commission and monthly hours reclaimed from manual DM order entry.',
  path: '/tools/commerce-friction-calculator',
  keywords: [
    'ecommerce commission calculator India',
    'Shopify fee calculator INR',
    'Dukaan fee savings calculator',
    'WhatsApp order automation ROI',
  ],
})

const TOOL_FAQS = [
  {
    question: 'Does this calculator require an account or email address?',
    answer:
      'No. It runs 100% locally in your browser with instant calculations and zero sign-up walls.',
  },
  {
    question: 'Does Slateduo really charge 0% per-order commission?',
    answer:
      'Yes. Across Starter, Booster, Growth Pro, and Autopilot AI, Slateduo never takes a percentage cut of your storefront or DM sales.',
  },
]

export default function CommerceFrictionCalculatorPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Tools', path: '/tools' },
    { name: 'Commerce Friction Calculator', path: '/tools/commerce-friction-calculator' },
  ])
  const faqSchema = buildFaqJsonLd(TOOL_FAQS)

  return (
    <div className="min-h-screen bg-[#060608] text-white">
      <JsonLd data={[breadcrumb, faqSchema]} />
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="container-k space-y-10">
          <div className="max-w-3xl space-y-4">
            <Link
              href="/tools"
              className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#A6A39C] hover:text-[#F8EAD0]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Free Tools
            </Link>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#C9B38C]">
              ZERO-LOGIN DIAGNOSTIC TOOL
            </p>
            <h1 className="display-md font-apple-display font-semibold text-white">
              Operational Friction &amp; Commission Savings Calculator
            </h1>
            <p className="lead-k text-[#A6A39C]">
              Quantify how much time manual WhatsApp/DM handling costs your team each month — and how much annual profit a 2%–5% per-order platform cut removes from your bank account.
            </p>
          </div>

          <FrictionCalculator />
        </div>
      </main>

      <Footer />
    </div>
  )
}
