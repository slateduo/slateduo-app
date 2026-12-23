import { site } from '@/lib/site'

export type SiteConfig = typeof siteConfig

export const siteConfig = {
  name: site.name,
  description: site.description,
  url: site.url,
  mainNav: [
    { title: 'Features', href: '/features' },
    { title: 'Pricing', href: '/pricing' },
    { title: 'Insights', href: '/insights' },
    { title: 'Tools', href: '/tools' },
    { title: 'About', href: '/about' },
    { title: 'Contact', href: '/contact' },
  ],
  links: {
    website: site.url,
    app: site.url,
    docs: `${site.url}/features`,
    support: `mailto:${site.email}`,
  },
}
