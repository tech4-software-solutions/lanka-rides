import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/site'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: siteConfig.shortDescription,
    start_url: '/',
    display: 'standalone',
    background_color: '#14532d',
    theme_color: '#22c55e',
    lang: 'en',
    icons: [
      {
        src: siteConfig.logo,
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
