import type { MetadataRoute } from 'next'

import { site } from '@/config/site'

const paths = [
  '', '/menu', '/order', '/reservation', '/about', '/gallery', '/contact', '/promotions',
  '/faq', '/ai-assistant', '/allergene', '/impressum', '/datenschutz', '/agb', '/cookies',
  '/stornierung',
]

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${site.url}${path}` }))
}
