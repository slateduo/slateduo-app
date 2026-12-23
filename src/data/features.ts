export interface FeatureModule {
  slug: string
  index: string
  name: string
  shortName: string
  category: string
  headline: string
  summary: string
  problemStatement: string
  solutionNarrative: string
  signals: Array<{ label: string; value: string; detail: string }>
  specs: Array<{ label: string; value: string }>
  workflows: string[]
  faqs: Array<{ question: string; answer: string }>
}

export const featureModules: FeatureModule[] = [
  {
    slug: 'branded-storefronts',
    index: '01',
    name: 'Branded Storefronts & Custom Domains',
    shortName: 'Storefronts',
    category: 'Presentation & Edge Routing',
    headline: 'A storefront your buyers trust — running on your own domain with zero manual DNS overhead.',
    summary:
      'Launch instantly on a Slateduo storefront URL, then connect any apex domain or subdomain with automated HTTPS/SSL provisioning and companion www redirection.',
    problemStatement:
      'Sending shoppers to messy WhatsApp galleries or generic third-party links creates checkout hesitation and forces constant manual price replies.',
    solutionNarrative:
      'Slateduo resolves incoming custom domains at the edge through Next.js Middleware directly to your isolated storefront catalog, keeping your domain in the browser bar across browsing and checkout while provisioning free TLS certificates automatically.',
    signals: [
      { label: 'DNS Routing', value: 'Edge Rewrite', detail: 'Hostname-to-tenant lookup executed before page render.' },
      { label: 'Transport Security', value: 'Automated SSL', detail: 'HTTPS certificates issued and renewed with zero manual renewal.' },
      { label: 'Apex & WWW', value: '308 Canonical', detail: 'Companion www redirection configured automatically on apex domains.' },
    ],
    specs: [
      { label: 'Subdomain Launch', value: 'Instant yourshop.slateduo.com or /store/slug' },
      { label: 'Custom Domains', value: 'Apex domains (brand.com) & subdomains (shop.brand.com)' },
      { label: 'Verification Check', value: 'Live ownership + DNS misconfiguration validation' },
      { label: 'Media Delivery', value: 'Cloudinary auto-format & responsive CDN optimization' },
    ],
    workflows: [
      'Configure store logo, editorial banner, announcement bar, and product collections from My Store.',
      'Attach your own domain in one step and copy the exact A or CNAME record into Hostinger, GoDaddy, Namecheap, or Cloudflare.',
      'Click Check DNS Status to confirm live propagation and active SSL security.',
    ],
    faqs: [
      {
        question: 'Can I connect a subdomain like shop.mybrand.com instead of my main website?',
        answer:
          'Yes. Slateduo automatically detects whether you entered a root domain or a subdomain. For subdomains, you only add a single CNAME record pointing to Vercel DNS and your store goes live over HTTPS.',
      },
      {
        question: 'Do I have to configure SSL certificates manually?',
        answer:
          'No. Once your DNS record points cleanly to Slateduo infrastructure, HTTPS certificates are provisioned and renewed automatically.',
      },
      {
        question: 'Does Slateduo take a sales cut on custom-domain orders?',
        answer:
          'No. Slateduo charges 0% per-order commission across Starter, Booster, Growth Pro, and Autopilot AI plans.',
      },
    ],
  },
  {
    slug: 'order-operations',
    index: '02',
    name: 'Real-Time Order Desk & Net Profit Ledger',
    shortName: 'Order Desk',
    category: 'Operations & Telemetry',
    headline: 'Hear every order the second it lands — and know your real net profit without touching a spreadsheet.',
    summary:
      'Live WebSocket order arrival with harmonic audio alerts, unread navigation badges, status workflows, and automatic cost-vs-selling-price profit tracking.',
    problemStatement:
      'Most independent sellers know their gross revenue at the end of the month, but have no visibility into per-order margins, pending dispatches, or newly paid storefront orders without constantly refreshing tabs.',
    solutionNarrative:
      'Slateduo streams new storefront orders to your dashboard over Supabase Realtime with a visibility-aware fallback sync. The moment an order arrives, a clear harmonic chime plays, the Orders tab displays a live unread counter that clears when clicked, and net profit is computed automatically against your stored product cost price.',
    signals: [
      { label: 'Order Arrival', value: 'WebSocket Live', detail: 'Supabase Realtime subscription with tab-resume fallback.' },
      { label: 'Audio Feedback', value: 'Web Audio Chime', detail: 'Zero-file harmonic alert unlocked automatically on interaction.' },
      { label: 'Margin Clarity', value: 'Per-Order Profit', detail: 'Selling price minus wholesale cost calculated per line item.' },
    ],
    specs: [
      { label: 'Unread Counter', value: 'Instant badge on desktop Sidebar & mobile bottom bar' },
      { label: 'Status Lifecycle', value: 'Pending, Processing, Shipped, Delivered & Cancelled' },
      { label: 'Invoicing', value: 'Branded PDF invoice generation per order' },
      { label: 'Export', value: 'Structured order export for bookkeeping & CA handoff' },
    ],
    workflows: [
      'Storefront checkout or manual DM order writes directly into your tenant-isolated PostgreSQL ledger.',
      'Your dashboard triggers the chime, updates KPI stat cards, and increments the Orders tab counter.',
      'Click Orders to clear the counter, inspect payment status, generate a branded invoice, or dispatch a courier.',
    ],
    faqs: [
      {
        question: 'How does the net profit calculation work?',
        answer:
          'Each product stores both your wholesale/cost price (kept strictly private via column-level database permissions) and your public selling price. Every order automatically calculates gross revenue and true net profit.',
      },
      {
        question: 'Can I mute the order arrival sound if I am in a quiet workspace?',
        answer:
          'Yes. The top workspace header includes a dedicated one-click sound toggle persisted per browser.',
      },
    ],
  },
  {
    slug: 'whatsapp-smart-paste',
    index: '03',
    name: 'WhatsApp Smart Paste & Customer CRM',
    shortName: 'WhatsApp CRM',
    category: 'Social Commerce & Pipeline',
    headline: 'Turn chaotic WhatsApp and Instagram DM addresses into structured orders in two seconds.',
    summary:
      'Paste raw customer messages from WhatsApp or Instagram DMs to parse names, phone numbers, and addresses automatically into your searchable CRM and enquiry pipeline.',
    problemStatement:
      'Social commerce merchants still close a large share of orders inside WhatsApp chats and Instagram DMs, losing hours every week manually re-typing addresses into spreadsheets and courier portals.',
    solutionNarrative:
      'Slateduo bridges storefront checkout and chat commerce. Paste any unstructured chat block into Smart Paste to extract customer fields cleanly, track open enquiries from initial DM to conversion, and keep every buyer’s lifetime order history tied to one CRM profile.',
    signals: [
      { label: 'Address Capture', value: 'Smart Parser', detail: 'Extracts phone, pincode, city, and address from raw chat text.' },
      { label: 'Pipeline View', value: 'Enquiry Stages', detail: 'Track new leads, active negotiations, and converted buyers.' },
      { label: 'Buyer Memory', value: 'Unified CRM', detail: 'Every storefront and DM order links to one customer record.' },
    ],
    specs: [
      { label: 'Channels Supported', value: 'WhatsApp, Instagram DMs, Phone & Web Storefront' },
      { label: 'WhatsApp Updates', value: 'Pre-formatted confirmation and tracking reply templates' },
      { label: 'Customer Search', value: 'Global Cmd+K lookup by name, phone, or order ID' },
      { label: 'Data Isolation', value: 'Strict PostgreSQL Row-Level Security per seller account' },
    ],
    workflows: [
      'Copy a buyer’s raw address message from WhatsApp or Instagram DM.',
      'Drop it into Slateduo Smart Paste to populate customer and shipping fields automatically.',
      'Save the order, link it to their CRM history, and send a formatted WhatsApp confirmation back in one click.',
    ],
    faqs: [
      {
        question: 'Do I have to give up WhatsApp selling to use Slateduo?',
        answer:
          'No. Slateduo is built specifically for hybrid sellers — buyers can self-checkout on your storefront link, and any orders closed over WhatsApp or Instagram DMs go into the exact same order desk via Smart Paste.',
      },
      {
        question: 'Are customer records shared across different Slateduo stores?',
        answer:
          'Never. Every merchant operates inside strict PostgreSQL Row-Level Security policies; your customer list belongs exclusively to your account.',
      },
    ],
  },
  {
    slug: 'payments-and-razorpay',
    index: '04',
    name: 'Direct Razorpay & UPI Settlement (0% Commission)',
    shortName: 'Direct Payments',
    category: 'Payments & Verification',
    headline: 'Accept UPI, cards, and COD with your own Razorpay keys — zero platform commission, zero fund pooling.',
    summary:
      'Server-side Razorpay order creation, cryptographic HMAC-SHA256 payment signature verification, direct UPI support, and Cash on Delivery rules.',
    problemStatement:
      'Many commerce platforms charge 1%–5% per order or hold merchant payouts in escrow for days, eroding thin boutique and D2C margins.',
    solutionNarrative:
      'Slateduo lets every merchant plug in their own Razorpay credentials (or direct UPI and COD). Checkout orders are created server-side, verified using HMAC-SHA256 signatures before marking orders paid, and settled directly from Razorpay to the merchant’s own bank account.',
    signals: [
      { label: 'Platform Cut', value: '0% Forever', detail: 'Only your payment gateway’s standard processing fee applies.' },
      { label: 'Verification', value: 'HMAC-SHA256', detail: 'Server-side cryptographic verification before confirming paid status.' },
      { label: 'Key Storage', value: 'Server-Only', detail: 'Gateway secrets are stripped from all public storefront queries.' },
    ],
    specs: [
      { label: 'Online Gateway', value: 'Merchant-owned Razorpay (UPI, Cards, NetBanking, Wallets)' },
      { label: 'Direct Methods', value: 'Direct UPI QR/ID & Cash on Delivery (COD)' },
      { label: 'Secret Protection', value: 'Encrypted server-side resolution via Next.js Server Actions' },
      { label: 'Guest Checkout', value: 'Zero forced account creation for storefront shoppers' },
    ],
    workflows: [
      'Paste your Razorpay Key ID and Key Secret once in Store Settings → Payments.',
      'Shoppers on your storefront select Razorpay Online Payment, Direct UPI, or COD.',
      'Server-side HMAC verification marks genuine payments Paid & Processing automatically.',
    ],
    faqs: [
      {
        question: 'Does Slateduo hold or pool my customer payments?',
        answer:
          'No. Payments go directly through your own Razorpay account or your own UPI ID straight into your bank account.',
      },
      {
        question: 'Can guest shoppers pay with Razorpay without logging in?',
        answer:
          'Yes. Checkout configuration is resolved securely server-side so guest buyers coming from Instagram Reels or ads can pay immediately without creating an account.',
      },
    ],
  },
  {
    slug: 'shiprocket-dispatch',
    index: '05',
    name: 'One-Click Shiprocket Dispatch & Tracking',
    shortName: 'Logistics',
    category: 'Fulfillment Automation',
    headline: 'Move paid orders from checkout to printed courier label without re-entering a single address.',
    summary:
      'Encrypted Shiprocket integration for automated shipment creation, courier selection, label generation, and buyer tracking notifications.',
    problemStatement:
      'Copying buyer names, phone numbers, weights, and pincodes into separate shipping portals after every order causes dispatch errors and late deliveries.',
    solutionNarrative:
      'Connect your Shiprocket account once inside Slateduo (stored with AES-256-GCM encryption). Paid and confirmed orders carry structured shipping addresses directly into courier booking so dispatch takes seconds per parcel.',
    signals: [
      { label: 'Credential Safety', value: 'AES-256-GCM', detail: 'Shipping API credentials encrypted at rest on the server.' },
      { label: 'Data Transfer', value: 'Zero Re-Typing', detail: 'Order address, SKU, and payment mode pre-filled automatically.' },
      { label: 'Buyer Visibility', value: 'WhatsApp Ready', detail: 'Share live tracking details straight to customer WhatsApp.' },
    ],
    specs: [
      { label: 'Carrier Integration', value: 'Shiprocket multi-courier network' },
      { label: 'Supported Modes', value: 'Prepaid (Razorpay / UPI) and Cash on Delivery (COD)' },
      { label: 'Workflow Scope', value: 'Order status sync from Processing → Shipped → Delivered' },
      { label: 'Encryption Standard', value: 'AES-256-GCM authenticated encryption' },
    ],
    workflows: [
      'Authorize your Shiprocket integration securely in Slateduo Settings.',
      'Select any confirmed order in your Orders desk and push shipping details in one click.',
      'Send tracking updates directly to the customer over WhatsApp or transactional email.',
    ],
    faqs: [
      {
        question: 'Do I use my own Shiprocket rates and wallet?',
        answer:
          'Yes. You connect your own Shiprocket account directly so you retain full control over courier selection, pickup addresses, and shipping wallet balances.',
      },
    ],
  },
  {
    slug: 'headless-commerce-api',
    index: '06',
    name: 'Headless Commerce REST API',
    shortName: 'Headless API',
    category: 'Developer Infrastructure',
    headline: 'Keep Slateduo as your commerce brain while building bespoke Next.js, React, or mobile frontends.',
    summary:
      'Scoped API key authentication exposing live catalog, categories, stock status, and storefront configuration over CORS-enabled REST endpoints.',
    problemStatement:
      'Growing D2C brands and digital agencies often outgrow rigid template builders and end up rebuilding inventory, orders, and CRM from scratch just to ship a custom frontend.',
    solutionNarrative:
      'Flip your store into Headless Mode inside Slateduo to generate scoped API keys. Your engineering team can build a completely custom website or native app while Slateduo continues running inventory, orders, CRM, shipping, and profit tracking behind the scenes.',
    signals: [
      { label: 'API Access', value: 'REST + CORS', detail: 'Clean JSON endpoints under /api/v1/headless with CORS headers.' },
      { label: 'Key Security', value: 'Hashed Keys', detail: 'API keys stored hashed with prefix identification only.' },
      { label: 'Dual Mode', value: 'Standard / Headless', detail: 'Start on Slateduo storefronts and graduate to custom code anytime.' },
    ],
    specs: [
      { label: 'Endpoint Namespace', value: '/api/v1/headless/*' },
      { label: 'Authentication', value: 'Scoped Merchant API Key (hashed in PostgreSQL)' },
      { label: 'CORS Policy', value: 'Pre-configured OPTIONS & cross-origin support in Middleware' },
      { label: 'Plan Availability', value: 'Included in Slateduo Autopilot AI' },
    ],
    workflows: [
      'Enable Headless Mode and mint a scoped API key inside your Slateduo dashboard.',
      'Query live products, variants, categories, and store metadata from any Next.js, Astro, Flutter, or React Native client.',
      'Manage all incoming orders, invoices, customers, and analytics centrally inside Slateduo.',
    ],
    faqs: [
      {
        question: 'Can agencies build custom client frontends backed by Slateduo?',
        answer:
          'Yes. Agencies can design bespoke brand websites in Next.js or React while handing clients Slateduo’s ready-made operations desk for products, orders, CRM, and shipping.',
      },
    ],
  },
]

export function getFeatureBySlug(slug: string): FeatureModule | undefined {
  return featureModules.find((f) => f.slug === slug)
}
