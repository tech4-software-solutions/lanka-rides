import { siteConfig } from '@/lib/site'

export default function JsonLd() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: 'en-LK',
        publisher: { '@id': `${siteConfig.url}/#organization` },
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        description: siteConfig.description,
        url: siteConfig.url,
        image: `${siteConfig.url}${siteConfig.logo}`,
        telephone: siteConfig.phoneE164,
        email: siteConfig.email,
        priceRange: '$$',
        address: {
          '@type': 'PostalAddress',
          addressLocality: siteConfig.address.addressLocality,
          addressRegion: siteConfig.address.addressRegion,
          addressCountry: siteConfig.address.addressCountry,
        },
        areaServed: {
          '@type': 'Country',
          name: 'Sri Lanka',
        },
        serviceType: [
          'Tourist vehicle hire',
          'Airport transfers',
          'Private driver service',
          'Island tour transport',
        ],
        sameAs: [],
      },
      {
        '@type': 'WebPage',
        '@id': `${siteConfig.url}/#webpage`,
        url: siteConfig.url,
        name: siteConfig.title,
        description: siteConfig.description,
        isPartOf: { '@id': `${siteConfig.url}/#website` },
        about: { '@id': `${siteConfig.url}/#organization` },
        inLanguage: 'en-LK',
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}
