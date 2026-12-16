import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { HUB_URL } from '@/lib/hub/adres'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const h = await headers()
  const host = h.get('x-forwarded-host') || h.get('host') || ''
  // hub.moroww.com: alleen de publieke pagina's; het platform achter de
  // login hoort niet in een zoekmachine-index.
  if (host.startsWith('hub.')) {
    return {
      rules: [{ userAgent: '*', allow: '/', disallow: ['/leden', '/partner/', '/beheer', '/opdracht/', '/auth/', '/api/'] }],
      sitemap: `${HUB_URL}/hub-sitemap.xml`,
      host: HUB_URL,
    }
  }
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Admin, onboarding, gastwelkom en API-routes horen niet in
        // een zoekmachine-index.
        disallow: [
          '/admin/',
          '/onboarding/',
          '/welcome/',
          '/api/',
        ],
      },
    ],
    sitemap: 'https://www.moroww.com/sitemap.xml',
    host: 'https://www.moroww.com',
  }
}
