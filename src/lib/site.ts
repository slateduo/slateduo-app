export const CANONICAL_PRODUCTION_URL = 'https://www.slateduo.com'

/**
 * Bulletproof canonical URL resolver.
 * Never allows localhost, 127.0.0.1, or non-canonical apex redirects to leak
 * into production sitemap.xml, robots.txt, canonicals, Open Graph, or JSON-LD.
 */
export function resolveSiteUrl(): string {
  const raw = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    ''
  )
    .trim()
    .replace(/\/+$/, '')

  if (!raw || /localhost|127\.0\.0\.1/i.test(raw)) {
    return CANONICAL_PRODUCTION_URL
  }

  if (
    raw === 'https://slateduo.com' ||
    raw === 'http://slateduo.com' ||
    raw === 'http://www.slateduo.com'
  ) {
    return CANONICAL_PRODUCTION_URL
  }

  if (!raw.startsWith('https://')) {
    return CANONICAL_PRODUCTION_URL
  }

  return raw
}

export const siteUrl = resolveSiteUrl()

export const site = {
  name: 'Slateduo',
  legalParent: 'Kaltrid Technologies',
  tagline: 'You bring the customers. Slateduo runs the business.',
  slogan: 'Start with a clean slate. Run as a Duo.',
  category: 'Autonomous Business Operations & Direct-to-Consumer Commerce SaaS',
  description:
    'Slateduo is an autonomous commerce and business operations SaaS platform engineered by Kaltrid Technologies for online sellers, D2C brands, and boutiques. Launch custom-domain storefronts, convert WhatsApp and Instagram enquiries into paid orders, verify direct Razorpay and UPI payments with 0% platform commission, dispatch via Shiprocket, and track real-time net profit in one connected workspace.',
  shortDescription:
    'Branded storefronts, real-time order and profit operations, WhatsApp CRM, direct Razorpay and UPI payments, Shiprocket dispatch, and headless APIs — with 0% order commission.',
  url: siteUrl,
  canonicalUrl: CANONICAL_PRODUCTION_URL,
  ogImage: `${siteUrl}/og-image.png`,
  logoPng: `${siteUrl}/icons/icon-512x512.png`,
  logoIcon192: `${siteUrl}/icons/icon-192x192.png`,
  email: 'info.slateduo@gmail.com',
  phone: '+91 7736767759',
  googleSiteVerification: '1Iw8nt0mkpIKKVTJu5EwPE2O8iDxQpFNyt4tIzg_d6Q',
  headquartersRegion: 'Kottakkal, Kerala, India',
  leadership: [
    {
      id: 'ceo-muhammed-siyad',
      name: 'Muhammed Siyad',
      role: 'Chief Executive Officer',
      shortRole: 'CEO',
      focus: 'Product Direction, Strategy & Growth',
      bio: 'Leads product direction, merchant experience, commercial strategy, and regional market expansion across Kerala, India, the GCC, and global direct-to-consumer brands.',
      knowsAbout: [
        'SaaS Product Strategy',
        'Direct-to-Consumer Commerce',
        'WhatsApp & Social Commerce Operations',
        'Merchant Growth Systems',
      ],
    },
    {
      id: 'cto-muhammed-rashid',
      name: 'Muhammed Rashid',
      role: 'Chief Technology Officer',
      shortRole: 'CTO',
      focus: 'SaaS Architecture, Engineering, Automation & AI Infrastructure',
      bio: 'Architects Slateduo’s multi-tenant storefront infrastructure, custom-domain SSL automation, real-time PostgreSQL order telemetry, direct payment verification, and headless APIs.',
      knowsAbout: [
        'Multi-Tenant SaaS Architecture',
        'Next.js & Edge Middleware Engineering',
        'PostgreSQL Row-Level Security',
        'Commerce Automation & AI Infrastructure',
      ],
    },
  ],
  social: {
    instagram: 'https://www.instagram.com/slateduo',
    linkedin: 'https://www.linkedin.com/company/slateduo',
    github: 'https://github.com/slateduo',
    x: 'https://x.com/slateduo',
  },
  areasServed: [
    'Kottakkal',
    'Calicut (Kozhikode)',
    'Kerala',
    'India',
    'United Arab Emirates',
    'Saudi Arabia',
    'Qatar',
    'Kuwait',
    'Oman',
    'Bahrain',
    'Gulf Cooperation Council (GCC)',
    'United States',
  ],
} as const

export function canonicalPath(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return normalized === '/' ? `${site.url}/` : `${site.url}${normalized.replace(/\/+$/, '')}`
}
