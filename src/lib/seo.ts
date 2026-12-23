import type { Metadata } from 'next'
import { canonicalPath, site } from '@/lib/site'

export interface PageMetaInput {
  title: string
  description: string
  path: string
  keywords?: string[]
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  authors?: string[]
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  type = 'website',
  publishedTime,
  modifiedTime,
  authors,
}: PageMetaInput): Metadata {
  const url = canonicalPath(path)

  return {
    title,
    description,
    keywords: [
      'Slateduo',
      'Kaltrid Technologies',
      'commerce operations SaaS',
      'custom domain storefront',
      '0% commission online store',
      ...keywords,
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url,
      siteName: site.name,
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      ...(authors?.length ? { authors } : {}),
      images: [
        {
          url: site.ogImage,
          width: 1200,
          height: 630,
          alt: `${title} — ${site.name}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${site.name}`,
      description,
      images: [site.ogImage],
    },
  }
}

export function buildGlobalGraphJsonLd() {
  const baseUrl = site.url
  const orgId = `${baseUrl}/#organization`
  const websiteId = `${baseUrl}/#website`
  const softwareId = `${baseUrl}/#software`

  const personEntities = site.leadership.map((leader) => ({
    '@type': 'Person',
    '@id': `${baseUrl}/#${leader.id}`,
    name: leader.name,
    jobTitle: leader.role,
    description: leader.bio,
    worksFor: { '@id': orgId },
    knowsAbout: [...leader.knowsAbout],
  }))

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: site.name,
        legalName: site.legalParent,
        url: `${baseUrl}/`,
        logo: {
          '@type': 'ImageObject',
          url: site.logoPng,
          width: 512,
          height: 512,
        },
        email: site.email,
        telephone: site.phone,
        slogan: site.slogan,
        description: site.description,
        founder: site.leadership.map((leader) => ({
          '@id': `${baseUrl}/#${leader.id}`,
        })),
        member: site.leadership.map((leader) => ({
          '@id': `${baseUrl}/#${leader.id}`,
        })),
        areaServed: site.areasServed.map((name) => ({
          '@type': 'Place',
          name,
        })),
        knowsAbout: [
          'Direct-to-Consumer E-Commerce Operations',
          'Multi-Tenant Custom Domain Storefronts',
          'WhatsApp & Social Commerce CRM',
          'Direct Razorpay & UPI Checkout Verification',
          'Shiprocket Courier & Logistics Dispatch',
          'Headless Commerce APIs',
          'Real-Time Order & Net Profit Analytics',
        ],
        sameAs: Object.values(site.social),
      },
      {
        '@type': 'SoftwareApplication',
        '@id': softwareId,
        name: site.name,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, iOS, Android',
        url: `${baseUrl}/`,
        description: site.shortDescription,
        provider: { '@id': orgId },
        publisher: { '@id': orgId },
        featureList: [
          'Custom-domain branded storefronts with automatic HTTPS/SSL',
          'Real-time order desk with instant notifications and audio alerts',
          'Per-order cost vs. selling price net profit ledger',
          'WhatsApp and Instagram Smart Paste CRM and enquiry pipeline',
          'Direct merchant Razorpay and UPI checkout with 0% platform commission',
          'One-click Shiprocket courier dispatch and tracking',
          'Headless Commerce REST API for custom frontends',
        ],
        offers: [
          {
            '@type': 'Offer',
            name: 'Slateduo Starter',
            price: '0',
            priceCurrency: 'INR',
            url: canonicalPath('/pricing'),
          },
          {
            '@type': 'Offer',
            name: 'Slateduo Booster',
            price: '299',
            priceCurrency: 'INR',
            url: canonicalPath('/pricing'),
          },
          {
            '@type': 'Offer',
            name: 'Slateduo Growth Pro',
            price: '699',
            priceCurrency: 'INR',
            url: canonicalPath('/pricing'),
          },
          {
            '@type': 'Offer',
            name: 'Slateduo Autopilot AI',
            price: '1999',
            priceCurrency: 'INR',
            url: canonicalPath('/pricing'),
          },
        ],
      },
      ...personEntities,
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: site.name,
        url: `${baseUrl}/`,
        description: site.shortDescription,
        publisher: { '@id': orgId },
        inLanguage: 'en',
      },
    ],
  }
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: canonicalPath(item.path),
    })),
  }
}

export function buildFaqJsonLd(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function buildFeatureServiceJsonLd(input: {
  name: string
  description: string
  path: string
  serviceType: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: input.name,
    serviceType: input.serviceType,
    description: input.description,
    url: canonicalPath(input.path),
    provider: { '@id': `${site.url}/#organization` },
    areaServed: site.areasServed.map((name) => ({ '@type': 'Place', name })),
  }
}

export function buildRegionServiceJsonLd(input: {
  regionName: string
  description: string
  path: string
  country: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${site.name} Commerce Operations SaaS — ${input.regionName}`,
    serviceType: 'Multi-Tenant E-Commerce & Business Operations SaaS',
    description: input.description,
    url: canonicalPath(input.path),
    provider: { '@id': `${site.url}/#organization` },
    areaServed: [
      { '@type': 'Place', name: input.regionName },
      { '@type': 'Country', name: input.country },
    ],
  }
}

export function buildTechArticleJsonLd(input: {
  headline: string
  description: string
  path: string
  datePublished: string
  dateModified: string
  authorId: string
  authorName: string
  authorRole: string
  keywords: string[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: input.headline,
    description: input.description,
    url: canonicalPath(input.path),
    mainEntityOfPage: canonicalPath(input.path),
    image: site.ogImage,
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    keywords: input.keywords.join(', '),
    author: {
      '@type': 'Person',
      '@id': `${site.url}/#${input.authorId}`,
      name: input.authorName,
      jobTitle: input.authorRole,
      worksFor: { '@id': `${site.url}/#organization` },
    },
    publisher: { '@id': `${site.url}/#organization` },
  }
}
