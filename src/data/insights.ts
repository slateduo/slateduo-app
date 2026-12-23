export interface InsightArticle {
  slug: string
  title: string
  category: string
  readTime: string
  publishedAt: string
  updatedAt: string
  authorId: 'ceo-muhammed-siyad' | 'cto-muhammed-rashid'
  authorName: string
  authorRole: string
  summary: string
  keywords: string[]
  keyTakeaways: string[]
  sections: Array<{
    heading: string
    paragraphs: string[]
    bullets?: string[]
  }>
  faqs: Array<{ question: string; answer: string }>
  relatedFeatureSlugs: string[]
}

export const insightArticles: InsightArticle[] = [
  {
    slug: 'why-whatsapp-and-instagram-dm-commerce-breaks-at-50-orders',
    title: 'Why WhatsApp & Instagram DM Commerce Breaks at 50 Orders a Month (And How to Fix It)',
    category: 'Commerce Operations',
    readTime: '6 min read',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-23',
    authorId: 'ceo-muhammed-siyad',
    authorName: 'Muhammed Siyad',
    authorRole: 'Chief Executive Officer, Slateduo',
    summary:
      'An operational breakdown of where manual DM selling leaks revenue once a boutique crosses 50 monthly orders, and the hybrid storefront + Smart Paste architecture that fixes it without losing personal trust.',
    keywords: [
      'WhatsApp commerce operations',
      'Instagram DM order management',
      'social commerce scaling',
      'Smart Paste CRM',
    ],
    keyTakeaways: [
      'Manual DM selling works up to ~30–50 orders/month, after which reply latency directly kills high-intent buyers coming from Reels.',
      'Forcing buyers to abandon WhatsApp completely also backfires — the highest-converting model combines a self-service storefront link in bio with Smart Paste capture for chat orders.',
      'Every order — whether closed on the web or in WhatsApp — must land in one real-time ledger that tracks payment status, shipping dispatch, and net profit.',
    ],
    sections: [
      {
        heading: 'The Invisible Revenue Leak Inside DM Threads',
        paragraphs: [
          'Almost every fast-growing boutique starts on Instagram Reels and WhatsApp. Early on, personally answering every "Price?" comment builds strong rapport. Yet the moment a Reel takes off, the same manual workflow becomes a bottleneck.',
          'Each chat-closed order requires 6 to 9 back-and-forth exchanges: sharing price, confirming size availability, sending a UPI number, waiting for a payment screenshot, asking for a full postal address with pincode, and manually copying those details into a courier portal.',
        ],
        bullets: [
          'Delayed replies after 10 PM lose late-night impulse buyers who never return the next morning.',
          'Unstructured chat addresses cause pincode typos and failed courier deliveries.',
          'Without a unified CRM, founders cannot identify repeat buyers or measure true monthly profit.',
        ],
      },
      {
        heading: 'The Hybrid Architecture: Bio Checkout + Smart Paste CRM',
        paragraphs: [
          'The mistake many software tools make is treating social chat as the enemy. Shoppers still want to ask quick questions on WhatsApp for custom sizing, gifting, or fabric details.',
          'Instead of choosing between a rigid website and chaotic DMs, Slateduo runs both into a single operational core: self-service buyers checkout on your branded custom-domain storefront in under 60 seconds, while DM-closed buyers are pasted straight into Smart Paste to extract structured addresses in two seconds.',
        ],
      },
      {
        heading: 'Operational Checklist to Cross 500+ Monthly Orders',
        paragraphs: [
          'Before scaling ad spend or posting daily Reels, audit four operational checkpoints so viral traffic converts cleanly instead of overwhelming your inbox:',
        ],
        bullets: [
          'Replace generic bio links with a fast-loading storefront on your own domain with guest checkout.',
          'Connect direct Razorpay or UPI payment verification so paid orders confirm automatically without screenshot checks.',
          'Store wholesale cost price on every SKU so daily net profit updates automatically alongside revenue.',
          'Enable real-time order alerts and one-click courier dispatch so fulfillment stays under 2 minutes per order.',
        ],
      },
    ],
    faqs: [
      {
        question: 'At what order volume should an Instagram seller launch a dedicated storefront?',
        answer:
          'Even at 15–30 orders per month, a dedicated storefront removes repetitive price queries and captures late-night buyers while keeping WhatsApp available for high-touch questions.',
      },
      {
        question: 'Will adding a website link reduce WhatsApp inquiries?',
        answer:
          'No — it filters out repetitive price/stock questions while letting buyers who want instant checkout pay immediately, freeing your time for serious custom inquiries.',
      },
    ],
    relatedFeatureSlugs: ['whatsapp-smart-paste', 'branded-storefronts', 'order-operations'],
  },
  {
    slug: 'multi-tenant-custom-domain-architecture-nextjs-supabase',
    title: 'Multi-Tenant Custom Domain Architecture on Next.js & Supabase: Lessons From Production',
    category: 'Engineering',
    readTime: '8 min read',
    publishedAt: '2026-12-14',
    updatedAt: '2026-12-23',
    authorId: 'cto-muhammed-rashid',
    authorName: 'Muhammed Rashid',
    authorRole: 'Chief Technology Officer, Slateduo',
    summary:
      'How Slateduo isolates tenant storefronts, routes custom domains via Edge Middleware, verifies live DNS configuration beyond ownership checks, and protects private columns with PostgreSQL Row-Level Security.',
    keywords: [
      'multi-tenant Next.js architecture',
      'custom domain SSL automation',
      'Supabase Row-Level Security',
      'SaaS middleware routing',
    ],
    keyTakeaways: [
      'Next.js Edge Middleware resolves both platform subdomains (*.slateduo.com) and merchant custom domains (brand.com) into internal tenant routes via silent rewrites without changing the browser URL.',
      'Checking only platform domain ownership (verified: true) produces false greens — real verification must check both ownership and live DNS configuration (misconfigured: false).',
      'Public storefront lookups on anonymous roles must enforce strict column-level PostgreSQL GRANTs so gateway secrets, wholesale costs, and private PII are never exposed.',
    ],
    sections: [
      {
        heading: 'Edge Hostname Resolution Without Breaking System Routes',
        paragraphs: [
          'In a multi-tenant commerce SaaS, every incoming HTTP request must be classified in milliseconds: is it the root SaaS marketing/dashboard host, a free tenant subdomain, or a merchant’s white-label custom domain?',
          'Slateduo short-circuits static assets, API paths, and preview hosts before performing tenant resolution. When an external custom domain arrives, middleware matches the normalized hostname against indexed profile records and executes NextResponse.rewrite to the merchant’s storefront tree.',
        ],
      },
      {
        heading: 'Why Domain Verification Needs Two Distinct Checks',
        paragraphs: [
          'One subtle production pitfall in automated custom-domain workflows is relying solely on domain attachment verification. A domain can register as owned by a project before the merchant has actually updated their registrar A or CNAME record.',
          'Slateduo validates both ownership (including surfacing optional TXT records when a root domain is already active on another project) and live DNS routing configuration, automatically attaching a companion 308 www-to-apex redirect for root domains.',
        ],
      },
      {
        heading: 'Column-Level Security for Anonymous Storefront Traffic',
        paragraphs: [
          'Because shoppers browse storefronts anonymously without signing into Supabase Auth, table-level SELECT policies alone are insufficient if sensitive merchant fields live on the same profiles or products rows.',
          'Slateduo explicitly revokes broad anonymous table grants and whitelists only public storefront columns (such as shop_name, shop_slug, shop_theme, and selling_price) while keeping wholesale cost prices, Razorpay secrets, and encrypted Shiprocket credentials strictly server-side.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does custom-domain routing require separate servers for each merchant?',
        answer:
          'No. A single multi-tenant Next.js deployment resolves thousands of custom domains dynamically at the edge using hostname rewrites.',
      },
      {
        question: 'How are merchant payment secrets kept safe during guest checkout?',
        answer:
          'Guest checkout uses Next.js Server Actions to resolve payment eligibility and create gateway orders server-side, never sending secret keys to the browser.',
      },
    ],
    relatedFeatureSlugs: ['branded-storefronts', 'payments-and-razorpay', 'headless-commerce-api'],
  },
  {
    slug: 'zero-commission-direct-gateway-vs-marketplace-cut',
    title: '0% Platform Commission vs. Per-Order Cuts: The True 12-Month Cost for D2C Brands',
    category: 'Unit Economics',
    readTime: '5 min read',
    publishedAt: '2026-12-16',
    updatedAt: '2026-12-23',
    authorId: 'ceo-muhammed-siyad',
    authorName: 'Muhammed Siyad',
    authorRole: 'Chief Executive Officer, Slateduo',
    summary:
      'Why a seemingly small 2% to 4% per-order platform surcharge compounds into lakhs of lost annual profit for growing Indian D2C brands — and why direct merchant gateway settlement changes the math.',
    keywords: [
      '0% commission ecommerce India',
      'Razorpay direct merchant settlement',
      'D2C unit economics',
      'Shopify transaction fee alternative',
    ],
    keyTakeaways: [
      'A 2%–3.99% platform order fee on top of standard ~2% payment gateway charges quietly consumes 4%–6% of gross revenue — often 15%–25% of a boutique’s actual net profit.',
      'Direct merchant gateway integration settles customer funds straight to your bank account without platform escrow delays or intermediary pooling.',
      'Predictable flat SaaS pricing aligns software incentives with merchant growth: as your monthly GMV doubles, your software cost stays flat.',
    ],
    sections: [
      {
        heading: 'How Small Percentages Compound Against Growing Sellers',
        paragraphs: [
          'When a brand does ₹50,000 a month in sales, a 2%–3% platform fee looks harmless. Once that same brand scales to ₹5,00,000/month through Reels or Meta ads, a 3% platform cut extracts ₹1,80,000 per year — on top of subscription fees and standard payment gateway fees.',
          'Flat-rate SaaS platforms with 0% commission keep your unit economics clean. Every rupee earned past your fixed subscription remains in your business to reinvest in inventory and customer acquisition.',
        ],
      },
      {
        heading: 'Direct Settlement & Cryptographic Verification',
        paragraphs: [
          'With direct merchant Razorpay integration in Slateduo, your customer pays through your own merchant keys. Slateduo creates the gateway order server-side and verifies the HMAC-SHA256 cryptographic signature before confirming the order — combining enterprise security with direct-to-bank settlement.',
        ],
      },
    ],
    faqs: [
      {
        question: 'If Slateduo charges 0% commission, are there any payment fees at all?',
        answer:
          'Only your payment gateway’s standard transaction rate (for example, Razorpay’s standard fee on cards/UPI), or ₹0 if buyers pay via direct UPI or COD.',
      },
    ],
    relatedFeatureSlugs: ['payments-and-razorpay', 'order-operations'],
  },
  {
    slug: 'how-to-calculate-true-net-profit-per-order-in-d2c',
    title: 'How to Calculate True Net Profit Per Order in D2C & Boutique Commerce',
    category: 'Finance & Analytics',
    readTime: '6 min read',
    publishedAt: '2026-12-18',
    updatedAt: '2026-12-23',
    authorId: 'ceo-muhammed-siyad',
    authorName: 'Muhammed Siyad',
    authorRole: 'Chief Executive Officer, Slateduo',
    summary:
      'Revenue screenshots hide losing campaigns. A practical framework for tracking product cost, shipping, payment fees, and net margin automatically on every order.',
    keywords: [
      'D2C net profit per order',
      'ecommerce profit ledger',
      'boutique margin tracking',
      'order analytics SaaS',
    ],
    keyTakeaways: [
      'Gross revenue without cost-of-goods tracking creates dangerous cash-flow illusions during festival sales and paid ad pushes.',
      'Recording wholesale cost price at the SKU level enables real-time net profit computation on every single checkout and manual order.',
      'Pairing live profit telemetry with top-product analytics reveals which items generate real cash rather than high-return busywork.',
    ],
    sections: [
      {
        heading: 'The Revenue Trap in Social Commerce',
        paragraphs: [
          'Many first-time D2C founders celebrate hitting ₹3 Lakhs in monthly revenue only to find their bank balance barely moved. Discounts, unrecorded courier charges, and varying wholesale margins across SKUs distort intuition.',
          'True operational clarity starts by separating selling price from wholesale cost inside the database itself — keeping cost strictly private from shoppers while surfacing net profit instantly on the merchant’s Orders desk.',
        ],
      },
      {
        heading: 'The 4 Numbers Every Founder Should Inspect Daily',
        paragraphs: [
          'Rather than digging through complex BI tools, check four real-time operational signals every morning:',
        ],
        bullets: [
          'Net Profit vs. Gross Revenue across completed and processing orders.',
          'Pending orders awaiting dispatch so fulfillment stays within 24 hours.',
          'Open enquiries waiting for follow-up before leads go cold.',
          'Top-performing SKUs ranked by units sold and real contribution margin.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can buyers ever see my wholesale cost price on my Slateduo store?',
        answer:
          'No. Wholesale cost price columns are excluded from anonymous storefront database grants and API responses.',
      },
    ],
    relatedFeatureSlugs: ['order-operations', 'shiprocket-dispatch'],
  },
  {
    slug: 'headless-commerce-api-design-for-growing-boutiques',
    title: 'When Should a Growing D2C Brand Switch to Headless Commerce APIs?',
    category: 'Engineering',
    readTime: '7 min read',
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-23',
    authorId: 'cto-muhammed-rashid',
    authorName: 'Muhammed Rashid',
    authorRole: 'Chief Technology Officer, Slateduo',
    summary:
      'A practical engineering decision framework for choosing between instant managed storefronts and headless REST API frontends — and how to avoid premature complexity.',
    keywords: [
      'headless commerce API',
      'Next.js storefront backend',
      'D2C architecture',
      'commerce REST API',
    ],
    keyTakeaways: [
      'Early-stage brands should almost always launch on a fast managed storefront with a custom domain rather than burning months coding checkout from scratch.',
      'Headless commerce pays off once a brand needs bespoke interactive product configurators, native mobile shopping apps, or editorial landing funnels tightly integrated with a live catalog.',
      'A dual-mode platform lets merchants start in Standard Storefront Mode and activate scoped Headless APIs later on the exact same database.',
    ],
    sections: [
      {
        heading: 'Avoid Building Operations Infrastructure Twice',
        paragraphs: [
          'Teams that go headless too early often spend 80% of engineering time rebuilding admin tables, inventory locks, invoices, and customer CRM — work that creates zero differentiation for shoppers.',
          'By separating the presentation layer from Slateduo’s operations core, developers only write the customer-facing brand experience while Slateduo handles catalog state, orders, CRM, and fulfillment.',
        ],
      },
      {
        heading: 'Clean Security Boundaries for Headless Keys',
        paragraphs: [
          'Slateduo stores merchant API keys hashed in PostgreSQL with non-sensitive prefixes for identification, enforces CORS handling directly at the edge middleware layer, and scopes every API request strictly to the owning tenant.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I switch from a standard Slateduo storefront to Headless Mode without losing my products or customers?',
        answer:
          'Yes. Both modes operate on the exact same underlying catalog, orders, and customer tables inside your account.',
      },
    ],
    relatedFeatureSlugs: ['headless-commerce-api', 'branded-storefronts'],
  },
]

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return insightArticles.find((a) => a.slug === slug)
}
