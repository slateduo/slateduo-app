import type { MetadataRoute } from 'next'
import { canonicalPath } from '@/lib/site'
import { featureModules } from '@/data/features'
import { regionalHubs } from '@/data/locations'
import { insightArticles } from '@/data/insights'
import { comparisons } from '@/data/comparisons'
import { integrations } from '@/data/integrations'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const coreRoutes: MetadataRoute.Sitemap = [
    { url: canonicalPath('/'), lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: canonicalPath('/features'), lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: canonicalPath('/pricing'), lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: canonicalPath('/locations'), lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: canonicalPath('/insights'), lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: canonicalPath('/compare'), lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: canonicalPath('/integrations'), lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: canonicalPath('/tools'), lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: canonicalPath('/tools/commerce-friction-calculator'), lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: canonicalPath('/changelog'), lastModified: now, changeFrequency: 'weekly', priority: 0.75 },
    { url: canonicalPath('/about'), lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
    { url: canonicalPath('/contact'), lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: canonicalPath('/privacy-policy'), lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
    { url: canonicalPath('/terms-and-conditions'), lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
  ]

  const featureRoutes: MetadataRoute.Sitemap = featureModules.map((mod) => ({
    url: canonicalPath(`/features/${mod.slug}`),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.85,
  }))

  const locationRoutes: MetadataRoute.Sitemap = regionalHubs.map((region) => ({
    url: canonicalPath(`/locations/${region.slug}`),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const insightRoutes: MetadataRoute.Sitemap = insightArticles.map((article) => ({
    url: canonicalPath(`/insights/${article.slug}`),
    lastModified: new Date(article.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const comparisonRoutes: MetadataRoute.Sitemap = comparisons.map((item) => ({
    url: canonicalPath(`/compare/${item.slug}`),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.75,
  }))

  const integrationRoutes: MetadataRoute.Sitemap = integrations.map((item) => ({
    url: canonicalPath(`/integrations/${item.slug}`),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.75,
  }))

  return [
    ...coreRoutes,
    ...featureRoutes,
    ...locationRoutes,
    ...insightRoutes,
    ...comparisonRoutes,
    ...integrationRoutes,
  ]
}
