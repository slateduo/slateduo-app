import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'

const PRIVATE_DISALLOW = [
  '/api/',
  '/kaltrid-panel/',
  '/admin/',
  '/auth/',
  '/onboarding/',
  '/dashboard/',
  '/orders/',
  '/products/',
  '/customers/',
  '/enquiries/',
  '/categories/',
  '/settings/',
  '/billing/',
  '/my-store/',
  '/analytics/',
]

const PUBLIC_ALLOW = ['/', '/llms.txt', '/llms-full.txt']

const AI_AND_SEARCH_AGENTS = [
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'Google-Extended',
  'PerplexityBot',
  'ClaudeBot',
  'Applebot',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      ...AI_AND_SEARCH_AGENTS.map((userAgent) => ({
        userAgent,
        allow: PUBLIC_ALLOW,
        disallow: PRIVATE_DISALLOW,
      })),
      {
        userAgent: '*',
        allow: PUBLIC_ALLOW,
        disallow: PRIVATE_DISALLOW,
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  }
}
