export interface IntegrationItem {
  slug: string
  name: string
  category: string
  tagline: string
  summary: string
  architectureFlow: string[]
  securityNotes: string[]
  setupSteps: string[]
  relatedFeatureSlug: string
}

export const integrations: IntegrationItem[] = [
  {
    slug: 'razorpay',
    name: 'Razorpay',
    category: 'Direct Payments',
    tagline: 'Direct merchant checkout with server-side HMAC-SHA256 verification and 0% Slateduo commission.',
    summary:
      'Connect your own Razorpay Key ID and Key Secret so buyers pay via UPI, credit/debit cards, and NetBanking with direct bank settlement.',
    architectureFlow: [
      'Guest shopper clicks Place Order on your Slateduo storefront or custom domain.',
      'Next.js Server Action resolves your Razorpay credentials securely on the server and creates an authenticated Razorpay order.',
      'After payment completion, Slateduo verifies the cryptographic HMAC-SHA256 signature server-side before marking the order Paid & Processing.',
    ],
    securityNotes: [
      'Your Razorpay Key Secret is never sent to browser clients or exposed via anonymous database grants.',
      'Zero fund pooling — Razorpay settles funds directly into your merchant bank account.',
    ],
    setupSteps: [
      'Generate API Keys (Test or Live) inside your Razorpay Dashboard.',
      'Open Slateduo → Settings → Payments and save your Key ID and Key Secret.',
      'Toggle Online Payment ON and verify checkout live on your storefront.',
    ],
    relatedFeatureSlug: 'payments-and-razorpay',
  },
  {
    slug: 'shiprocket',
    name: 'Shiprocket',
    category: 'Courier & Fulfillment',
    tagline: 'Encrypted merchant credentials and one-click shipping handoff for Indian pincodes.',
    summary:
      'Connect your own Shiprocket account to dispatch prepaid and COD storefront orders with minimal manual address entry.',
    architectureFlow: [
      'Merchant Shiprocket API credentials are encrypted using AES-256-GCM before storage.',
      'Confirmed Slateduo orders pass structured buyer name, phone, address, pincode, and item line totals directly into dispatch.',
      'Order fulfillment statuses stay synchronized inside your Slateduo Orders desk.',
    ],
    securityNotes: [
      'Credentials encrypted at rest with AES-256-GCM authenticated encryption.',
      'Strict tenant isolation guarantees only the owning merchant can trigger dispatch actions.',
    ],
    setupSteps: [
      'Create an API user inside your Shiprocket dashboard.',
      'Enter credentials in Slateduo → Settings → Shipping.',
      'Dispatch confirmed orders directly from your Orders workspace.',
    ],
    relatedFeatureSlug: 'shiprocket-dispatch',
  },
  {
    slug: 'whatsapp',
    name: 'WhatsApp Commerce',
    category: 'Messaging & CRM',
    tagline: 'Smart Paste chat parsing, floating storefront chat, and structured order confirmations.',
    summary:
      'Turn WhatsApp enquiries into structured CRM records and send clean order & tracking confirmations back to buyers.',
    architectureFlow: [
      'Buyers tap the WhatsApp widget on your storefront or message your business directly.',
      'Sellers copy raw buyer addresses into Slateduo Smart Paste to populate customer and order fields automatically.',
      'One-click formatted WhatsApp templates confirm orders and share courier tracking updates.',
    ],
    securityNotes: [
      'No risky unofficial WhatsApp scraping tools required for core Smart Paste & click-to-chat flows.',
      'All customer records stay isolated inside your account’s Row-Level Security scope.',
    ],
    setupSteps: [
      'Add your WhatsApp business number in Store Settings.',
      'Customize confirmation templates to match your brand voice.',
      'Use Smart Paste inside New Order whenever closing deals in chat.',
    ],
    relatedFeatureSlug: 'whatsapp-smart-paste',
  },
  {
    slug: 'cloudinary',
    name: 'Cloudinary Media CDN',
    category: 'Media Optimization',
    tagline: 'Automatic WebP/AVIF format selection and responsive edge delivery for product catalogs.',
    summary:
      'Slateduo streams product galleries, banners, and store logos through Cloudinary’s global media CDN for crisp mobile load speeds.',
    architectureFlow: [
      'Product photos uploaded in your dashboard are stored and transformed on Cloudinary.',
      'Storefront grids request optimal dimensions and auto-compressed formats for mobile shoppers on 4G/5G.',
    ],
    securityNotes: [
      'Cloudinary API secret stays strictly server-side in environment variables.',
      'Only validated upload signatures are authorized for media ingestion.',
    ],
    setupSteps: [
      'Included automatically for all Slateduo stores — upload product photos straight from desktop or mobile.',
    ],
    relatedFeatureSlug: 'branded-storefronts',
  },
  {
    slug: 'custom-domains',
    name: 'Custom Domains (DNS & SSL)',
    category: 'Edge Infrastructure',
    tagline: 'Connect Hostinger, GoDaddy, Namecheap, or Cloudflare domains with automatic HTTPS.',
    summary:
      'Automated domain attachment, companion www 308 redirection, and live DNS propagation verification inside My Store.',
    architectureFlow: [
      'Merchant enters an apex domain (brand.com) or subdomain (shop.brand.com) in My Store.',
      'Slateduo registers the host via API and displays the exact A or CNAME record needed.',
      'Live verification checks both ownership and DNS configuration before marking SSL active.',
    ],
    securityNotes: [
      'Platform/reserved hostnames are blocked automatically against hijacking.',
      'Ownership checks prevent two tenants from claiming the same domain.',
    ],
    setupSteps: [
      'Open My Store → White-Label Custom Domain.',
      'Enter your domain and copy the displayed DNS record into your registrar.',
      'Click Check DNS Status to confirm active HTTPS.',
    ],
    relatedFeatureSlug: 'branded-storefronts',
  },
  {
    slug: 'headless-api',
    name: 'Headless Commerce REST API',
    category: 'Developer Platform',
    tagline: 'Power custom Next.js, React, Flutter, or React Native storefronts on Slateduo.',
    summary:
      'Scoped API key authentication exposing live catalog, categories, and storefront data over CORS-enabled JSON endpoints.',
    architectureFlow: [
      'External frontend sends authenticated requests to /api/v1/headless/* using the merchant’s scoped API key.',
      'Edge Middleware applies CORS headers and resolves tenant-scoped catalog responses cleanly.',
    ],
    securityNotes: [
      'API keys are stored hashed in PostgreSQL; plain keys are never stored.',
      'Only public storefront fields are serialized over headless catalog routes.',
    ],
    setupSteps: [
      'Upgrade to Slateduo Autopilot AI and enable Headless Mode in Store Settings.',
      'Generate your scoped API key and store it in your frontend environment variables.',
      'Fetch live products and manage fulfillment centrally inside Slateduo.',
    ],
    relatedFeatureSlug: 'headless-commerce-api',
  },
]

export function getIntegrationBySlug(slug: string): IntegrationItem | undefined {
  return integrations.find((i) => i.slug === slug)
}
