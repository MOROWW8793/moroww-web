import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./i18n/request.ts')

// Labelhuizen droegen van 6 tot 9 december 2026 een eigen moroww-naam. Sinds
// 9 december weer hun echte naam; de moroww-adressen van die dagen verwijzen door.
const HERNOEMDE_HUIZEN = {
  'the-black-dune': 'the-lodge',
  'the-five-hundred': 'le-beaulieu',
  'the-tenth': 'newstreet10',
  'the-mill-for-two': 'the-millhouse',
  'the-open-yard': 'ter-winterbeke',
  'the-seven-keys': 'het-klaverhof',
  'the-full-house': 'hulstehof',
  'the-new-chapter': 'de-curiositeit',
  'the-four-doors': 'au-porte-bonheur',
  'the-quiet-street': 'bridgerton',
  'the-aqueduct': 'bastide-garriga',
  'the-half-circle': 'colina-del-mar',
  'the-long-terrace': 'penthouse-mi-manera',
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  // moroww hub: foto's van het resultaat gaan via een server action naar Supabase Storage.
  experimental: { serverActions: { bodySizeLimit: '12mb' } },
  poweredByHeader: false,
  // Next 15 streamt metadata standaard in de body voor gewone browsers en
  // schrijft ze alleen in de <head> voor bots die in htmlLimitedBots
  // matchen (Googlebot e.a.). Voor SEO-scrapers, sharing-previews en
  // link-unfurlers die een browser-UA gebruiken (LinkedIn, Slack, X, e-mail-
  // previews die JS niet uitvoeren) mist daardoor title/description/canonical/
  // og:image bij first paint. We willen metadata voor iedereen in <head>,
  // dus matchen we alle user-agents.
  htmlLimitedBots: '.*',
  images: {
    // Dec 2026: de beeldoptimalisatie van Vercel zat aan haar limiet (402,
    // OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED): op een gsm vroegen nieuwe
    // formaten een beeld op dat niet kwam. De foto's gaan nu rechtstreeks mee;
    // de grote bestanden zijn verkleind tot maximaal 2400 px.
    unoptimized: true,
    // AVIF weer aan. GHSA-2xp9-vwfh-vxw4 is gedicht in next >= 15.5.24;
    // deze branch draait op 15.5.26 (zie package.json), dus veilig om
    // AVIF terug te serveren.
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Toegestane quality-waarden. 65 gebruiken we op kleine thumbs waar
    // het verschil met 75 onmerkbaar is; 75 blijft de default voor hero's.
    qualities: [65, 75],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "assets.guesty.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "cdn.guesty.com" },
      // Labelhuizen: beeld van de boekingssite van de eigenaar (Hostaway).
      { protocol: "https", hostname: "bookingenginecdn.hostaway.com" },
    ],
  },
  async redirects() {
    return [
      { source: "/about", destination: "/over-moroww", permanent: true },
      // moroww os heet sinds nov 2026 moroww hub; de aparte app is weg (dec 2026).
      { source: "/moroww-os", destination: "https://hub.moroww.com", permanent: true },
      { source: "/en/moroww-os", destination: "https://hub.moroww.com", permanent: true },
      { source: "/fr/moroww-os", destination: "https://hub.moroww.com/fr", permanent: false },
      ...Object.entries(HERNOEMDE_HUIZEN).flatMap(([oud, nieuw]) => [
        { source: `/collectie/${oud}`, destination: `/collectie/${nieuw}`, permanent: true },
        { source: `/en/collection/${oud}`, destination: `/en/collection/${nieuw}`, permanent: true },
      ]),
      // Niet op de hub: daar wist /nl/... de taalkeuze van het platform (middleware.ts).
      { source: "/nl", destination: "/", permanent: true, missing: [{ type: "host", value: "hub\\..*" }] },
      { source: "/nl/:path*", destination: "/:path*", permanent: true, missing: [{ type: "host", value: "hub\\..*" }] },
      // Het label wordt niet meer aan eigenaars verkocht (dec 2026): de oude
      // landingspagina gaat naar het overzicht voor eigenaars (NL-only).
      { source: "/eigenaar-worden", destination: "/voor-eigenaars", permanent: true },
      { source: "/en/eigenaar-worden", destination: "/voor-eigenaars", permanent: true },
      { source: "/en/become-an-owner", destination: "/voor-eigenaars", permanent: true },
      { source: "/fr/devenir-proprietaire", destination: "/fr/proprietaires", permanent: false },
      // Kennisbank (dec 2026): de drie artikels over de selectie voor het label zijn weg.
      { source: "/kennis/vakantiewoning-verhuren-zelf-platform-beheerder-label", destination: "/kennis/beheerder-vakantiewoning-kosten", permanent: true },
      { source: "/kennis/is-je-woning-klaar-voor-premium-verhuur", destination: "/de-standaard", permanent: true },
      { source: "/kennis/waarom-vakantiewoningen-afvallen", destination: "/de-standaard", permanent: true },
      // NL-only pagina's: /en/... redirect naar de NL-URL.
      { source: "/en/vergelijking", destination: "/vergelijking", permanent: true },
      { source: "/fr/vergelijking", destination: "/vergelijking", permanent: false },
      // Merkfamilie (nov 2026): het label, how en hub zijn NL-only.
      // Het label wordt niet meer aan eigenaars aangeboden (dec 2026): de pagina verwijst naar de hub.
      { source: "/het-label", destination: "https://hub.moroww.com", permanent: false },
      { source: "/en/het-label", destination: "https://hub.moroww.com", permanent: false },
      { source: "/fr/het-label", destination: "https://hub.moroww.com/fr", permanent: false },
      // De eigenaarskant heeft sinds dec 2026 eigen Engelse en Franse adressen.
      { source: "/en/voor-eigenaars", destination: "/en/for-owners", permanent: false },
      { source: "/en/beheer", destination: "/en/management", permanent: false },
      { source: "/fr/voor-eigenaars", destination: "/fr/proprietaires", permanent: false },
      { source: "/fr/beheer", destination: "/fr/gestion", permanent: false },
      { source: "/en/webinar", destination: "/webinar", permanent: false },
      { source: "/fr/webinar", destination: "/webinar", permanent: false },
      // moroww how heet sinds nov 2026 moroww advisory. Oude adressen verwijzen door.
      { source: "/how/scan", destination: "/advisory", permanent: true },
      { source: "/how/traject", destination: "/advisory", permanent: true },
      { source: "/how/makelaars", destination: "https://hub.moroww.com/property-managers", permanent: true },
      { source: "/how/property-managers", destination: "https://hub.moroww.com/property-managers", permanent: true },
      { source: "/advisory/property-managers", destination: "https://hub.moroww.com/property-managers", permanent: true },
      { source: "/how", destination: "/advisory", permanent: true },
      { source: "/how/:path*", destination: "/advisory/:path*", permanent: true },
      { source: "/en/how", destination: "/advisory", permanent: true },
      { source: "/en/how/:path*", destination: "/advisory/:path*", permanent: true },
      { source: "/en/hub", destination: "https://hub.moroww.com/en", permanent: false },
      { source: "/fr/hub", destination: "https://hub.moroww.com/fr", permanent: false },
      { source: "/en/hub/:path*", destination: "/hub/:path*", permanent: false },
      // Slug-fix Anna-Helena: oude URL bewaart permanent 301 → nieuwe URL.
      { source: "/collectie/ann-helena-ursel", destination: "/collectie/anna-helena-ursel", permanent: true },
      { source: "/en/collection/ann-helena-ursel", destination: "/en/collection/anna-helena-ursel", permanent: true },
      { source: "/welcome/ann-helena-ursel", destination: "/welcome/anna-helena-ursel", permanent: true },
      // Samenwerking Lammersdamhoeve stopgezet (okt 2026): oude pand-URL's naar the fields.
      { source: "/collectie/lammersdamhoeve", destination: "/the-fields", permanent: true },
      { source: "/en/collection/lammersdamhoeve", destination: "/en/the-fields", permanent: true },
      // Tenerife van de site (dec 2026): vergunning vervallen.
      { source: "/collectie/:id(the-first-line|seafront-escape)", destination: "/the-shore", permanent: false },
      { source: "/en/collection/:id(the-first-line|seafront-escape)", destination: "/en/the-shore", permanent: false },
    ]
  },
  // Basisbeveiliging voor elke pagina. Geen volledige CSP: Stripe, Vercel
  // en next/image laden van meerdere hosts en een te strikte lijst breekt
  // de afrekenpagina. frame-ancestors volstaat tegen clickjacking.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ]
  },
  // /welkom/<token> werd tot dec 2026 geproxyd naar host.moroww.com (moroww-os).
  // moroww-os is verwijderd; app/welkom/[token] toont nu een korte uitleg.
}

export default withNextIntl(nextConfig)
