import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.aspireecopro.com'
  const routes = ['', '/about','/products','/services','/facilities','/quality','/industries','/gallery','/case-studies','/resources','/spec-sheet','/contact']
  const now = new Date()
  return routes.map((r) => ({
    url: base + r,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: r === '' ? 1 : 0.6
  }))
}
