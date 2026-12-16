import { HUB_URL } from '@/lib/hub/adres'

// Sitemap van hub.moroww.com: de publieke hubpagina's in drie talen. Een
// sitemap moet op het eigen domein staan, dus niet in app/sitemap.ts. Het
// platform zelf (inloggen, ledenzone) hoort er niet in.
const PAGINAS: { pad: string; prioriteit: number }[] = [
  { pad: '', prioriteit: 1.0 },
  { pad: '/property-managers', prioriteit: 0.8 },
  { pad: '/partner-worden', prioriteit: 0.7 },
]
const TALEN = [
  { code: 'nl', voor: '' },
  { code: 'en', voor: '/en' },
  { code: 'fr', voor: '/fr' },
]

export function GET() {
  const nu = new Date().toISOString()
  const adres = (voor: string, pad: string) => `${HUB_URL}${voor}${pad}` || HUB_URL
  const urls = PAGINAS.flatMap(({ pad, prioriteit }) =>
    TALEN.map(({ code, voor }) => {
      const talen = TALEN.map((t) => `<xhtml:link rel="alternate" hreflang="${t.code}" href="${adres(t.voor, pad)}"/>`).join('')
      return `<url><loc>${adres(voor, pad)}</loc><lastmod>${nu}</lastmod><changefreq>monthly</changefreq><priority>${(code === 'nl' ? prioriteit : prioriteit - 0.1).toFixed(1)}</priority>${talen}<xhtml:link rel="alternate" hreflang="x-default" href="${adres('', pad)}"/></url>`
    }),
  )
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
