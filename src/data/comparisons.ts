export interface ComparisonItem {
  slug: string
  competitorName: string
  headline: string
  summary: string
  bestForSlateduo: string
  bestForCompetitor: string
  rows: Array<{
    criterion: string
    slateduo: string
    competitor: string
  }>
  faqs: Array<{ question: string; answer: string }>
}

export const comparisons: ComparisonItem[] = [
  {
    slug: 'slateduo-vs-shopify',
    competitorName: 'Shopify',
    headline: 'Slateduo vs. Shopify: Lean Zero-Commission Commerce OS vs. Global Plugin Ecosystem',
    summary:
      'An objective architectural comparison for Indian and GCC D2C founders weighing Slateduo’s built-in CRM, WhatsApp Smart Paste, and 0% order commission against Shopify’s global ecosystem.',
    bestForSlateduo:
      'Independent sellers, boutiques, and growing D2C brands who want 0% platform commission, native WhatsApp & DM order workflows, built-in profit tracking, and predictable INR pricing without paid plugin stacks.',
    bestForCompetitor:
      'Large multi-country enterprises that already rely on specialized third-party Shopify App Store extensions, POS hardware fleets, or Shopify Plus enterprise teams.',
    rows: [
      { criterion: 'Free Forever Tier', slateduo: 'Yes — ₹0 Starter (25 orders/mo, 20 products, CRM)', competitor: 'No free production store tier after trial' },
      { criterion: 'Platform Order Commission', slateduo: '0% across all plans', competitor: '0.5% – 2% third-party gateway surcharge in India' },
      { criterion: 'WhatsApp & DM Smart Paste', slateduo: 'Built-in natively', competitor: 'Requires paid third-party apps' },
      { criterion: 'Per-Order Net Profit Ledger', slateduo: 'Built-in natively on Orders desk', competitor: 'Requires separate profit-tracking add-on' },
      { criterion: 'Custom Domain + Auto SSL', slateduo: 'Included on Growth Pro (₹699/mo)', competitor: 'Included on paid tiers (₹1,994+/mo + GST)' },
      { criterion: 'Headless API Access', slateduo: 'Included on Autopilot AI (₹1,999/mo)', competitor: 'Available via Storefront API' },
    ],
    faqs: [
      {
        question: 'Can I connect my own Razorpay account on Slateduo without paying an extra transaction cut?',
        answer:
          'Yes. Slateduo charges 0% platform commission on Razorpay, UPI, and COD orders. You only pay Razorpay’s standard processing fee.',
      },
      {
        question: 'Can I keep my custom domain when migrating from Shopify to Slateduo?',
        answer:
          'Yes. Disconnect the domain from Shopify, add it inside Slateduo My Store, and update the single A/CNAME DNS record at your registrar.',
      },
    ],
  },
  {
    slug: 'slateduo-vs-dukaan',
    competitorName: 'Dukaan',
    headline: 'Slateduo vs. Dukaan: Flat 0% Commission Operations vs. Per-Order Service Fees',
    summary:
      'How Slateduo compares with Dukaan across per-order fees, storefront design quality, built-in WhatsApp Smart Paste CRM, and real-time profit visibility.',
    bestForSlateduo:
      'Brands that want 0% per-order platform fees, editorial storefront aesthetics, real-time audio order notifications, WhatsApp DM Smart Paste, and built-in per-order net profit tracking.',
    bestForCompetitor:
      'Sellers already running established Dukaan plugin workflows who are comfortable paying tiered per-order service charges.',
    rows: [
      { criterion: 'Per-Order Platform Fee', slateduo: '0% forever on every plan', competitor: 'Tiered per-order service fee (0.99% – 4.99%, capped)' },
      { criterion: 'Storefront Visual Identity', slateduo: 'Minimalist luxury editorial presentation', competitor: 'Standard catalog storefront templates' },
      { criterion: 'WhatsApp DM Smart Paste', slateduo: 'Native chat-to-order parser & enquiry pipeline', competitor: 'Primarily web-checkout oriented' },
      { criterion: 'Real-Time Profit Tracking', slateduo: 'Built-in cost vs. selling price net profit', competitor: 'Basic gross sales reporting' },
      { criterion: 'Headless Commerce API', slateduo: 'Built-in REST API on Autopilot AI', competitor: 'Enterprise-focused' },
    ],
    faqs: [
      {
        question: 'Why does 0% commission matter when comparing store builders?',
        answer:
          'Even a 2%–3% per-order platform fee compounds quickly once monthly sales pass ₹1–₹5 Lakhs. Flat SaaS pricing keeps 100% of your sales upside inside your brand.',
      },
    ],
  },
  {
    slug: 'slateduo-vs-mysto',
    competitorName: 'Mysto',
    headline: 'Slateduo vs. Mysto: Full Business Operations OS vs. Basic Bio-Link Store Builder',
    summary:
      'Comparing Slateduo and Mysto for Instagram and WhatsApp sellers across storefront craft, CRM depth, net profit accounting, real-time order alerts, and technical scalability.',
    bestForSlateduo:
      'Growing boutiques and D2C brands that need both a luxury-grade custom-domain storefront AND a complete daily operations OS — CRM, enquiries, WhatsApp Smart Paste, live profit ledger, real-time chime alerts, and Headless API.',
    bestForCompetitor:
      'Micro-sellers seeking a minimal mobile bio-link catalog without full CRM pipelines, profit ledgers, or headless API scalability.',
    rows: [
      { criterion: 'Platform Scope', slateduo: 'Storefront + Full CRM + Enquiries + Profit Ledger + API', competitor: 'Primarily an Instagram storefront builder' },
      { criterion: 'Free Starter Catalog', slateduo: '20 products, 25 orders/mo, CRM & invoices free', competitor: 'Free tier capped at smaller starter catalog' },
      { criterion: 'Order Profit Accounting', slateduo: 'Automatic net profit per order (cost vs. selling)', competitor: 'Basic order totals' },
      { criterion: 'Real-Time Audio & Unread Desk', slateduo: 'Instant WebSocket chime + Orders tab live count', competitor: 'Standard order list view' },
      { criterion: 'Direct Payment Verification', slateduo: 'Server-side Razorpay HMAC-SHA256 + UPI + COD', competitor: 'Razorpay / Cashfree / COD' },
      { criterion: 'Headless Custom Frontend Path', slateduo: 'Built-in Headless Commerce REST API', competitor: 'Not designed for headless Next.js builds' },
    ],
    faqs: [
      {
        question: 'Can I move my existing Instagram store catalog onto Slateduo cleanly?',
        answer:
          'Yes. You can launch free on Slateduo Starter immediately, add your products and custom domain when ready, and update your Instagram bio link with zero downtime.',
      },
    ],
  },
  {
    slug: 'slateduo-vs-manual-whatsapp-sheets',
    competitorName: 'Manual WhatsApp & Spreadsheets',
    headline: 'Slateduo vs. Manual WhatsApp & Excel Sheets: Reclaiming 20+ Hours Every Month',
    summary:
      'Why copy-pasting addresses from chats into spreadsheets and manually checking payment screenshots caps growth — and how Slateduo automates the entire loop.',
    bestForSlateduo:
      'Any seller handling 15+ orders/month who wants self-service checkout, automatic payment verification, clean customer memory, and instant profit clarity.',
    bestForCompetitor:
      'Hobbyists testing their very first 1–5 informal orders among friends and family.',
    rows: [
      { criterion: '24/7 Self-Service Checkout', slateduo: 'Buyers browse & pay even while you sleep', competitor: 'Every order waits for manual DM reply' },
      { criterion: 'Payment Verification', slateduo: 'Automatic server-side Razorpay HMAC confirmation', competitor: 'Manual GPay screenshot checking' },
      { criterion: 'Address & Shipping Accuracy', slateduo: 'Structured checkout + Smart Paste + Shiprocket', competitor: 'Manual copy-paste prone to pincode errors' },
      { criterion: 'Monthly Net Profit Clarity', slateduo: 'Computed automatically per order', competitor: 'Hours of end-of-month spreadsheet reconciliation' },
      { criterion: 'Brand Trust', slateduo: 'Custom domain + HTTPS + branded PDF invoices', competitor: 'Informal chat links only' },
    ],
    faqs: [
      {
        question: 'Is Slateduo hard to learn if I currently only use WhatsApp and Notes?',
        answer:
          'No. Setup takes under 5 minutes, and Smart Paste lets you keep pasting WhatsApp messages directly into Slateduo as you transition shoppers to your storefront link.',
      },
    ],
  },
]

export function getComparisonBySlug(slug: string): ComparisonItem | undefined {
  return comparisons.find((c) => c.slug === slug)
}
