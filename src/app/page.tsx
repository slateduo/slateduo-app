import Navbar from '@/components/landing/Navbar'
import HeroSection from '@/components/landing/HeroSection'
import SystemShift from '@/components/landing/SystemShift'
import FeaturesSection from '@/components/landing/FeaturesSection'
import ArchitectureStack from '@/components/landing/ArchitectureStack'
import PricingSection from '@/components/landing/PricingSection'
import HowItWorksSection from '@/components/landing/HowItWorksSection'
import FAQSection from '@/components/landing/FAQSection'
import Footer from '@/components/landing/Footer'
import EnquiryPopup from '@/components/EnquiryPopup'
import { buildFaqJsonLd } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'

const HOME_FAQS = [
  {
    question: 'How does the Smart Paste feature work?',
    answer:
      'Copy a customer message from WhatsApp or Instagram containing their name, phone, and address, then paste it into Slateduo. The parser extracts and organizes customer and shipping fields automatically.',
  },
  {
    question: 'Can I use Slateduo with Instagram, WhatsApp, and my own custom domain storefront?',
    answer:
      'Yes. Slateduo gives you an instant branded online storefront and automated custom-domain SSL connection while managing WhatsApp enquiries, orders, Shiprocket shipping, and branded invoices in one workspace.',
  },
  {
    question: 'Does Slateduo charge any commission on storefront orders?',
    answer:
      'No. Slateduo charges 0% platform commission across all plans. Payments route directly through your own Razorpay keys, direct UPI, or Cash on Delivery.',
  },
  {
    question: 'Is my business and customer data isolated and secure?',
    answer:
      'Yes. Slateduo enforces PostgreSQL Row-Level Security and column-level storefront grants so wholesale cost prices, gateway secrets, and customer lists remain strictly private to your account.',
  },
]

export default function LandingPage() {
  const faqSchema = buildFaqJsonLd(HOME_FAQS)

  return (
    <div className="min-h-screen bg-[#060608] overflow-x-clip">
      <JsonLd data={faqSchema} />
      <Navbar />
      <main>
        <HeroSection />
        <SystemShift />
        <FeaturesSection />
        <ArchitectureStack />
        <PricingSection />
        <HowItWorksSection />
        <FAQSection />
      </main>
      <Footer />
      <EnquiryPopup />
    </div>
  )
}
