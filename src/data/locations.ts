export interface RegionalHub {
  slug: string
  name: string
  displayTitle: string
  country: string
  regionGroup: 'Kerala & India' | 'UAE & GCC' | 'North America'
  tagline: string
  heroSummary: string
  marketContext: string
  localChallenges: Array<{ title: string; detail: string }>
  recommendedModules: string[] // slugs from featureModules
  currencyNote: string
  faqs: Array<{ question: string; answer: string }>
  nearbySlugs: string[]
}

export const regionalHubs: RegionalHub[] = [
  {
    slug: 'kottakkal',
    name: 'Kottakkal',
    displayTitle: 'Kottakkal & Malappuram',
    country: 'India',
    regionGroup: 'Kerala & India',
    tagline: 'Serving independent boutiques, wellness brands, and online sellers across Kottakkal and Malappuram.',
    heroSummary:
      'Move beyond manual WhatsApp catalog forwarding and Instagram "DM for price" threads with custom-domain storefronts, direct UPI/Razorpay checkout, and real-time net profit tracking.',
    marketContext:
      'Kottakkal and wider Malappuram host a dense ecosystem of apparel boutiques, abaya and modest fashion labels, ayurvedic & wellness stores, specialty food makers, and GCC-linked family retail businesses. Most start on Instagram Reels and WhatsApp groups, where manual order recording quickly hits a ceiling during Ramadan, Eid, and Onam rushes.',
    localChallenges: [
      {
        title: 'Festival DM Bottlenecks',
        detail: 'High-intent shoppers drop off during peak Eid and Onam evenings when manual WhatsApp replies take hours.',
      },
      {
        title: 'Mixed Retail & Online Inventory',
        detail: 'Boutiques selling from both physical shops in Kottakkal and Instagram need instant stock tracking without complex ERP tools.',
      },
      {
        title: 'Margin Erosion From Commission Platforms',
        detail: 'Percentage cuts per order eat straight into textile and boutique profit margins — Slateduo keeps platform commission at 0%.',
      },
    ],
    recommendedModules: ['branded-storefronts', 'whatsapp-smart-paste', 'payments-and-razorpay', 'order-operations'],
    currencyNote: 'Native INR pricing, direct Indian UPI & Razorpay settlement, and Shiprocket nationwide courier dispatch.',
    faqs: [
      {
        question: 'Can a Kottakkal boutique keep taking WhatsApp orders while using Slateduo?',
        answer:
          'Yes. Put your Slateduo storefront link in your Instagram bio for self-service UPI/Razorpay orders, and paste any WhatsApp DM addresses directly into Smart Paste so all orders stay in one ledger.',
      },
      {
        question: 'Does Slateduo charge any commission on orders from Malappuram or pan-India buyers?',
        answer:
          'No. Slateduo charges 0% commission on orders. Funds settle directly through your own Razorpay or UPI account.',
      },
    ],
    nearbySlugs: ['calicut', 'kerala', 'uae'],
  },
  {
    slug: 'calicut',
    name: 'Calicut (Kozhikode)',
    displayTitle: 'Calicut (Kozhikode)',
    country: 'India',
    regionGroup: 'Kerala & India',
    tagline: 'Serving D2C founders, apparel brands, food labels, and specialty retailers across Calicut (Kozhikode).',
    heroSummary:
      'Launch an editorial-grade online store on your own domain in minutes, connect Shiprocket for pan-India shipping, and hear every paid order arrive live on your desk.',
    marketContext:
      'Kozhikode is one of Kerala’s fastest-growing hubs for creator-led D2C brands, street fashion, perfumes, specialty snacks, footwear, and jewelry labels shipping across India and to NRI families abroad. Calicut founders need storefronts that elevate brand perception without paying global USD SaaS fees or 2%–4% per-order penalties.',
    localChallenges: [
      {
        title: 'Standing Out Beyond Generic Catalog Templates',
        detail: 'Calicut fashion, perfume, and lifestyle brands compete on aesthetics — Slateduo delivers refined monochrome & editorial storefronts.',
      },
      {
        title: 'Manual Courier Label Creation',
        detail: 'Shipping dozens of daily parcels across Kerala and metro India becomes error-prone without direct Shiprocket sync.',
      },
      {
        title: 'Tracking True Profit After Shipping & Cost',
        detail: 'Built-in per-order cost vs. selling price accounting replaces error-prone notebooks and disconnected sheets.',
      },
    ],
    recommendedModules: ['branded-storefronts', 'shiprocket-dispatch', 'order-operations', 'payments-and-razorpay'],
    currencyNote: 'INR billing, direct merchant Razorpay & UPI, and Shiprocket courier automation across Indian pincodes.',
    faqs: [
      {
        question: 'How fast can a Calicut D2C store connect its own .com or .in domain?',
        answer:
          'Enter your domain inside My Store, add the shown DNS record at Hostinger, GoDaddy, Namecheap, or Cloudflare, and Slateduo verifies DNS and activates free HTTPS automatically.',
      },
      {
        question: 'Can agencies in Kozhikode build custom sites powered by Slateduo?',
        answer:
          'Yes. Slateduo Autopilot AI includes a Headless Commerce REST API so engineering teams can pair custom frontends with Slateduo’s order, CRM, and inventory desk.',
      },
    ],
    nearbySlugs: ['kottakkal', 'kerala', 'uae'],
  },
  {
    slug: 'kerala',
    name: 'Kerala',
    displayTitle: 'Kerala',
    country: 'India',
    regionGroup: 'Kerala & India',
    tagline: 'Serving online sellers, boutiques, home bakers, and D2C brands across Kochi, Trivandrum, Thrissur, Calicut, and all of Kerala.',
    heroSummary:
      'Engineered in Kerala for modern social and D2C commerce: custom-domain storefronts, WhatsApp Smart Paste, direct UPI/Razorpay with 0% commission, and Shiprocket fulfillment.',
    marketContext:
      'Across Kochi, Thrissur, Kozhikode, Malappuram, Kannur, Kottayam, and Trivandrum, thousands of mobile-first businesses generate demand through Malayalam and English Instagram Reels and WhatsApp broadcasts. Slateduo turns that social attention into reliable, automated revenue without requiring an engineering team.',
    localChallenges: [
      {
        title: 'High Mobile Traffic From Instagram Reels',
        detail: 'Overnight Reel spikes require lightweight, zero-friction mobile checkouts that convert without forcing customer signup.',
      },
      {
        title: 'Hybrid UPI, COD & Razorpay Preferences',
        detail: 'Kerala shoppers split between instant UPI, cards, and COD — merchants need full control over payment options without gateway lock-in.',
      },
      {
        title: 'Scaling From Solo Founder to Team Operations',
        detail: 'Centralized order status tracking, branded invoices, and customer CRM keep fulfillment organized as daily order volume grows.',
      },
    ],
    recommendedModules: ['branded-storefronts', 'payments-and-razorpay', 'whatsapp-smart-paste', 'shiprocket-dispatch'],
    currencyNote: 'Built for Indian INR commerce with direct merchant Razorpay, UPI, COD, and nationwide Shiprocket fulfillment.',
    faqs: [
      {
        question: 'How does Slateduo differ from commission-based store builders in Kerala?',
        answer:
          'Slateduo charges 0% per-order commission and unites your branded storefront with a full CRM, WhatsApp Smart Paste, real-time order audio alerts, and per-order net profit ledger.',
      },
      {
        question: 'Can I start free before connecting a custom domain?',
        answer:
          'Yes. Slateduo Starter is ₹0 forever with an instant storefront URL, CRM, invoice generator, and up to 25 monthly orders — upgrade to Growth Pro whenever you want your own custom domain and unlimited scale.',
      },
    ],
    nearbySlugs: ['kottakkal', 'calicut', 'uae', 'gcc'],
  },
  {
    slug: 'uae',
    name: 'UAE (Dubai & Abu Dhabi)',
    displayTitle: 'United Arab Emirates (Dubai & Abu Dhabi)',
    country: 'United Arab Emirates',
    regionGroup: 'UAE & GCC',
    tagline: 'Serving D2C boutiques, luxury abaya houses, fragrance labels, and NRI-founded brands across Dubai, Abu Dhabi, and Sharjah.',
    heroSummary:
      'Run refined custom-domain storefronts, capture WhatsApp inquiries seamlessly, and manage high-margin orders with clean real-time operations.',
    marketContext:
      'The UAE combines one of the world’s highest smartphone commerce adoption rates with heavy WhatsApp-led luxury shopping across Dubai, Abu Dhabi, and Sharjah. Independent fragrance houses, modest fashion ateliers, bespoke gifting brands, and cross-border Indian/NRI founders demand storefronts that match high-trust visual standards without bloated enterprise contracts.',
    localChallenges: [
      {
        title: 'Luxury Aesthetic Expectations',
        detail: 'Dubai and Abu Dhabi shoppers expect refined typography, crisp mobile checkout, and custom-domain credibility from the first click.',
      },
      {
        title: 'WhatsApp-First Concierge Buying',
        detail: 'High-ticket buyers frequently message on WhatsApp before ordering — Slateduo links WhatsApp enquiries directly into structured CRM and order flows.',
      },
      {
        title: 'Multi-Market Operations (UAE + India)',
        detail: 'Many UAE entrepreneurs operate fulfillment or creative teams across Kerala and India; cloud-based real-time dashboards keep both teams synchronized.',
      },
    ],
    recommendedModules: ['branded-storefronts', 'order-operations', 'whatsapp-smart-paste', 'headless-commerce-api'],
    currencyNote: 'Cloud SaaS accessible globally with custom-domain SSL, WhatsApp order flows, and Headless API extensibility.',
    faqs: [
      {
        question: 'Can Dubai or Sharjah brands run Slateduo on their own .ae or .com domain?',
        answer:
          'Yes. Any custom domain (.com, .ae, .store, or subdomains) connects cleanly with automated HTTPS/SSL provisioning.',
      },
      {
        question: 'Is Slateduo suitable for custom agency storefronts in the UAE?',
        answer:
          'Yes. Use Slateduo’s built-in editorial storefront for rapid launch or switch to Headless Mode to power bespoke Next.js brand websites via REST API.',
      },
    ],
    nearbySlugs: ['gcc', 'saudi-arabia', 'qatar', 'oman', 'kerala'],
  },
  {
    slug: 'saudi-arabia',
    name: 'Saudi Arabia',
    displayTitle: 'Saudi Arabia (Riyadh & Jeddah)',
    country: 'Saudi Arabia',
    regionGroup: 'UAE & GCC',
    tagline: 'Serving digital-first retail teams, lifestyle labels, and D2C merchants across Riyadh, Jeddah, and Dammam.',
    heroSummary:
      'Replace fragmented social media spreadsheets with structured mobile storefronts, real-time order telemetry, and developer-ready headless APIs.',
    marketContext:
      'Saudi Arabia is the largest e-commerce growth engine in the Middle East, driven by mobile-native youth demographics across Riyadh, Jeddah, and the Eastern Province. Emerging social brands in fashion, oud & perfumery, electronics accessories, and specialty coffee need fast-loading storefronts paired with structured order operations.',
    localChallenges: [
      {
        title: 'High Mobile Checkout Expectations',
        detail: 'Shoppers arriving from Snapchat, TikTok, and Instagram drop off immediately on slow or cluttered mobile web pages.',
      },
      {
        title: 'Disconnected Enquiry & Fulfillment Tracking',
        detail: 'Managing DM inquiries separately from paid orders creates missed dispatches and duplicate customer profiles.',
      },
      {
        title: 'Scalable Architecture Without Platform Lock-In',
        detail: 'Growing Riyadh and Jeddah brands benefit from starting on ready storefronts and graduating to Headless APIs without migrating databases.',
      },
    ],
    recommendedModules: ['branded-storefronts', 'order-operations', 'whatsapp-smart-paste', 'headless-commerce-api'],
    currencyNote: 'Global cloud SaaS supporting custom domains, structured CRM pipelines, and API-first storefront extensions.',
    faqs: [
      {
        question: 'Can Saudi D2C brands integrate custom frontends with Slateduo?',
        answer:
          'Yes. Slateduo’s Headless Commerce API allows bilingual Arabic/English custom frontends to consume live catalog and order operations cleanly.',
      },
    ],
    nearbySlugs: ['gcc', 'uae', 'bahrain', 'kuwait', 'qatar'],
  },
  {
    slug: 'qatar',
    name: 'Qatar (Doha)',
    displayTitle: 'Qatar (Doha)',
    country: 'Qatar',
    regionGroup: 'UAE & GCC',
    tagline: 'Serving boutique retailers, gifting ateliers, and online brands across Doha and Al Wakrah.',
    heroSummary:
      'Deliver sleek custom-domain storefronts and structured WhatsApp-to-order workflows built for high-trust mobile shoppers in Qatar.',
    marketContext:
      'Doha’s retail landscape features high purchasing power, boutique gifting, fashion, flower & chocolate ateliers, and community-driven social commerce. Merchants need clean mobile presentation, instant order notifications, and organized repeat-customer histories.',
    localChallenges: [
      {
        title: 'Coordinating Same-Day Local Deliveries',
        detail: 'Clear order statuses, structured customer phone/address capture, and instant new-order alerts prevent missed delivery windows.',
      },
      {
        title: 'Repeat Customer Recognition',
        detail: 'Boutique brands rely on repeat buyers — Slateduo’s CRM preserves complete customer order history automatically.',
      },
    ],
    recommendedModules: ['branded-storefronts', 'order-operations', 'whatsapp-smart-paste'],
    currencyNote: 'Zero platform sales commission with automated custom-domain SSL and unified customer CRM.',
    faqs: [
      {
        question: 'Does Slateduo require installing heavy software on store staff devices?',
        answer:
          'No. Slateduo runs cleanly in desktop and mobile browsers as an installable PWA with instant real-time order alerts.',
      },
    ],
    nearbySlugs: ['gcc', 'uae', 'bahrain', 'saudi-arabia'],
  },
  {
    slug: 'kuwait',
    name: 'Kuwait',
    displayTitle: 'Kuwait',
    country: 'Kuwait',
    regionGroup: 'UAE & GCC',
    tagline: 'Serving Instagram-first fashion, beauty, and specialty commerce brands across Kuwait City and Hawalli.',
    heroSummary:
      'Turn high-velocity Instagram and WhatsApp demand into clean storefront checkouts, real-time order desks, and automated profit tracking.',
    marketContext:
      'Kuwait has one of the most active Instagram commerce cultures in the GCC — from boutique fashion and perfumes to specialty desserts and lifestyle goods. Merchants who replace manual DM back-and-forth with crisp custom-domain storefronts capture dramatically more impulse purchases.',
    localChallenges: [
      {
        title: 'Converting Fast Instagram Story Traffic',
        detail: 'Buyers tapping Story links expect immediate product pages, clear pricing, and zero login barriers.',
      },
      {
        title: 'Protecting Margins Across Product Variants',
        detail: 'Tracking size/color stock alongside true net profit keeps boutique inventories healthy.',
      },
    ],
    recommendedModules: ['branded-storefronts', 'order-operations', 'whatsapp-smart-paste', 'headless-commerce-api'],
    currencyNote: '0% per-order platform fee with custom domain support and real-time order notifications.',
    faqs: [
      {
        question: 'Can Kuwaiti sellers manage inventory and orders directly from a smartphone?',
        answer:
          'Yes. Slateduo’s mobile workspace includes a dedicated bottom navigation bar with live unread order counts and quick order management.',
      },
    ],
    nearbySlugs: ['gcc', 'saudi-arabia', 'bahrain', 'uae'],
  },
  {
    slug: 'oman',
    name: 'Oman (Muscat)',
    displayTitle: 'Oman (Muscat)',
    country: 'Oman',
    regionGroup: 'UAE & GCC',
    tagline: 'Serving independent brands, perfume houses, and growing online shops across Muscat, Salalah, and Sohar.',
    heroSummary:
      'Unify storefront presentation, WhatsApp enquiries, customer CRM, and real-time order alerts in one lean operating workspace.',
    marketContext:
      'Oman’s growing online retail sector — spanning heritage fragrances, apparel, artisan crafts, and cross-border Indian/Omani family businesses — relies heavily on WhatsApp trust and Instagram discovery. Slateduo replaces scattered spreadsheets with a disciplined digital storefront and operations desk.',
    localChallenges: [
      {
        title: 'Bridging WhatsApp Inquiries & Online Catalogs',
        detail: 'Smart Paste and unified enquiry tracking ensure chat leads never vanish between conversations.',
      },
      {
        title: 'Clean Branded Invoicing',
        detail: 'Generate structured branded invoices per order without manually editing Word or PDF templates.',
      },
    ],
    recommendedModules: ['branded-storefronts', 'whatsapp-smart-paste', 'order-operations'],
    currencyNote: 'Cloud-hosted SaaS with automated custom-domain HTTPS and zero platform commission.',
    faqs: [
      {
        question: 'Can Muscat businesses start free to test Slateduo before committing?',
        answer:
          'Yes. The Starter tier is free forever with no credit card required so teams can test catalog setup, order workflows, and storefront speed risk-free.',
      },
    ],
    nearbySlugs: ['gcc', 'uae', 'qatar', 'kerala'],
  },
  {
    slug: 'bahrain',
    name: 'Bahrain (Manama)',
    displayTitle: 'Bahrain (Manama)',
    country: 'Bahrain',
    regionGroup: 'UAE & GCC',
    tagline: 'Serving boutique retailers, D2C founders, and cross-border merchants across Manama and Muharraq.',
    heroSummary:
      'Launch a custom-domain storefront rapidly, centralize WhatsApp leads and orders, and monitor real-time revenue and profit from one dashboard.',
    marketContext:
      'Bahrain’s agile startup and retail community values lightweight SaaS infrastructure that deploys fast and connects smoothly with regional buyers across Manama and neighboring Eastern Saudi Arabia.',
    localChallenges: [
      {
        title: 'Operating Lean With Small Teams',
        detail: 'Founders wearing marketing, customer service, and fulfillment hats need one dashboard instead of five disconnected apps.',
      },
      {
        title: 'Real-Time Visibility Into Daily Margins',
        detail: 'Instant order alerts and net-profit rollups remove guesswork from ad spend decisions.',
      },
    ],
    recommendedModules: ['branded-storefronts', 'order-operations', 'whatsapp-smart-paste', 'headless-commerce-api'],
    currencyNote: 'Zero sales commission, automated HTTPS custom domains, and API-ready growth path.',
    faqs: [
      {
        question: 'Can Bahraini brands connect a custom .com or .bh domain?',
        answer:
          'Yes. Connect your apex domain or subdomain directly in Store Settings with live DNS verification and automatic SSL.',
      },
    ],
    nearbySlugs: ['gcc', 'saudi-arabia', 'qatar', 'uae'],
  },
  {
    slug: 'gcc',
    name: 'GCC',
    displayTitle: 'Gulf Cooperation Council (GCC)',
    country: 'GCC Region',
    regionGroup: 'UAE & GCC',
    tagline: 'Serving high-growth social commerce and D2C teams across UAE, Saudi Arabia, Qatar, Kuwait, Oman, and Bahrain.',
    heroSummary:
      'One connected SaaS platform for GCC social-first brands: editorial storefronts, custom-domain SSL, WhatsApp CRM, real-time order alerts, and Headless APIs.',
    marketContext:
      'Across all six GCC markets, commerce is uniquely social, mobile-first, and aesthetics-driven. Whether a brand operates out of Dubai, Riyadh, Doha, Kuwait City, Muscat, or Manama — often with engineering or creative operations collaborating closely with Kerala and India — Slateduo provides a fast, zero-commission operational backbone.',
    localChallenges: [
      {
        title: 'Cross-Border Operations Between GCC & India',
        detail: 'Cloud-native PostgreSQL + real-time sync allows founders in Dubai or Riyadh and fulfillment/support teams in Kerala to share one live desk.',
      },
      {
        title: 'Outgrowing Basic Link-in-Bio Catalogs',
        detail: 'Slateduo scales from an instant link storefront to custom domains and fully bespoke Headless API frontends without re-platforming.',
      },
    ],
    recommendedModules: ['branded-storefronts', 'order-operations', 'whatsapp-smart-paste', 'headless-commerce-api'],
    currencyNote: 'Zero per-order commission with global CDN media delivery and multi-tenant edge routing.',
    faqs: [
      {
        question: 'Why do GCC NRI founders choose Slateduo over global enterprise builders?',
        answer:
          'Slateduo delivers refined storefront aesthetics, WhatsApp-native CRM workflows, 0% order commission, and Headless API flexibility without steep USD platform fees or plugin bloat.',
      },
    ],
    nearbySlugs: ['uae', 'saudi-arabia', 'qatar', 'kuwait', 'oman', 'bahrain'],
  },
  {
    slug: 'usa',
    name: 'United States (USA)',
    displayTitle: 'United States (USA)',
    country: 'United States',
    regionGroup: 'North America',
    tagline: 'Serving lean D2C brands, independent studios, and headless commerce teams across the United States.',
    heroSummary:
      'Zero-commission commerce operations, real-time order and profit telemetry, custom-domain edge storefronts, and clean REST APIs for bespoke Next.js builds.',
    marketContext:
      'Independent US studios, niche D2C creators, and lean agencies increasingly push back against bloated SaaS stacks where monthly app subscriptions and transaction surcharges stack into hundreds of dollars before a brand scales. Slateduo provides a minimalist, fast operations core backed by PostgreSQL Row-Level Security and clean headless endpoints.',
    localChallenges: [
      {
        title: 'Plugin Bloat & Stacked Monthly Fees',
        detail: 'Replacing separate CRM, invoice, enquiry, and profit-analytics add-ons with one native operations platform cuts operational drag.',
      },
      {
        title: 'Clean Headless Architecture for Agencies',
        detail: 'US digital studios can craft bespoke React or Next.js storefronts backed by Slateduo’s scoped REST API and order desk.',
      },
    ],
    recommendedModules: ['headless-commerce-api', 'branded-storefronts', 'order-operations'],
    currencyNote: 'Global edge-routed cloud SaaS with automated custom-domain SSL and clean REST API integration.',
    faqs: [
      {
        question: 'Can US developers use Slateduo purely as a headless backend?',
        answer:
          'Yes. Enable Headless Mode to authenticate your custom Next.js, Astro, or mobile app via scoped API keys while managing orders, products, and CRM inside Slateduo.',
      },
    ],
    nearbySlugs: ['uae', 'gcc', 'kerala'],
  },
]

export function getRegionBySlug(slug: string): RegionalHub | undefined {
  return regionalHubs.find((r) => r.slug === slug)
}
