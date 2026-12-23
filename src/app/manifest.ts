import type { MetadataRoute } from 'next'

import { site } from '@/config/site'

/** Lets Android (and iOS) install the site to the home screen with its own icon. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.legalName,
    short_name: 'Viet Rice',
    start_url: '/',
    display: 'standalone',
    background_color: '#080806',
    theme_color: '#080806',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}
