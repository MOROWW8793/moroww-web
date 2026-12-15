import createIntlMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'
import { NextRequest, NextResponse } from 'next/server'
import { PARTNER_COOKIE, isPartner, leesPartnerCookie, zetPartnerCookie } from './lib/partner'
import { TOESTEMMING_COOKIE, leesToestemming } from './lib/toestemming'
import { createServerClient, type CookieOptions } from '@supabase/ssr'

// Zelfde naam als in lib/eigenaars/verzoek.ts; dat bestand kan hier niet in (next/headers).
const TAAL_HEADER = 'x-moroww-taal'
// Taalkeuze binnen het platform van de hub (functioneel, geen toestemming nodig).
const TAAL_COOKIE = 'hub_taal'

const intlMiddleware = createIntlMiddleware(routing)

const NL_ONLY = /^\/(voor-eigenaars|beheer|webinar|vergelijking|privacy)\/?$/

// Verlengt de partnercookie bij elk bezoek (Chrome houdt een cookie maximaal
// 400 dagen bij) en zet ze meteen bij een partnerlink als de bezoeker al
// toestemming gaf. Zonder keuze gebeurt hier niets: dat beslist de banner.
function partnerCookie(request: NextRequest, response: NextResponse) {
  const toestemming = leesToestemming(request.cookies.get(TOESTEMMING_COOKIE)?.value)
  if (!toestemming) return
  const waarde = request.cookies.get(PARTNER_COOKIE)?.value
  if (!toestemming.doelen.includes('partner')) {
    if (waarde) response.cookies.delete(PARTNER_COOKIE)
    return
  }
  const bestaand = leesPartnerCookie(waarde)
  const ref = request.nextUrl.searchParams.get('ref')
  if (bestaand) zetPartnerCookie(response, bestaand)
  else if (isPartner(ref)) zetPartnerCookie(response, { partner: ref, aangekomenOp: new Date() })
  else if (waarde) response.cookies.delete(PARTNER_COOKIE)
}

// moroww hub: het platform draait op hub.moroww.com met korte paden (/leden,
// /beheer). Intern staan die routes onder app/hub/(platform); hier zetten we
// ze om. De publieke hubpagina's blijven op moroww.com/hub.
const HUB_URL = (process.env.NEXT_PUBLIC_HUB_URL || 'https://hub.moroww.com').replace(/\/$/, '')
const SITE_URL = 'https://www.moroww.com'
const PLATFORM = /^\/(leden|partner|beheer|inloggen|aanmelden|opdracht|merk-aanmelden|uitloggen|auth)(\/|$)/
const PLATFORM_OUD = /^\/hub(\/(leden|partner|beheer|inloggen|aanmelden|opdracht|merk-aanmelden|uitloggen|auth)(\/.*)?)$/
const AFGESCHERMD = /^\/(leden|partner|beheer)(\/|$)/
// Publieke hubpagina's: op hub.moroww.com zonder /hub ervoor.
const PUBLIEK = /^\/(partner-worden|property-managers)\/?$/
// Geschrapt op 11 dec 2026: sturen door naar de productpagina.
const GESCHRAPT = /^\/(lid-worden|partners|academy|market)\/?$/
const PUBLIEK_OUD = /^\/hub(\/(partner-worden|property-managers|lid-worden|partners|academy|market))?\/?$/
// /hub/partners -> /, /hub/partner-worden -> /partner-worden, /hub -> /
const kortPubliek = (pad: string) => {
  const rest = pad.replace(/^\/hub/, '').replace(/\/$/, '')
  if (!rest) return '/'
  return GESCHRAPT.test(rest) ? (rest === '/lid-worden' ? '/#lid-worden' : '/') : rest
}
// hub.moroww.com, en lokaal hub.localhost:3000 om te testen.
const isHubHost = (host: string) => host.startsWith('hub.')
// Alleen op de echte site sturen we oude /hub/...-adressen door; op previews blijven ze werken.
const isSiteHost = (host: string) => /(^|\.)moroww\.com$/.test(host.split(':')[0]) && !isHubHost(host)

function hubPlatform(request: NextRequest) {
  const { search } = request.nextUrl
  // Engels en Frans: hub.moroww.com/en/... en /fr/... tonen dezelfde pagina's.
  // Het taaldeel gaat van het adres af en als header mee naar de pagina; de
  // header van de bezoeker zelf telt nooit mee.
  const metTaal = request.nextUrl.pathname.match(/^\/(nl|en|fr)(\/.*)?$/)
  const pathname = metTaal ? metTaal[2] || '/' : request.nextUrl.pathname
  // Het platform (inloggen, ledenzone) heeft geen taal in het adres: de keuze
  // staat in een cookie. Een adres met taal ervoor bewaart de keuze en stuurt
  // door; /nl wist ze. Voor de publieke pagina's is Nederlands het adres zonder.
  if (metTaal && PLATFORM.test(pathname)) {
    const door = NextResponse.redirect(new URL(`${pathname}${search}`, request.url), 307)
    if (metTaal[1] === 'nl') door.cookies.delete(TAAL_COOKIE)
    else door.cookies.set(TAAL_COOKIE, metTaal[1], { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax', secure: true })
    return door
  }
  if (metTaal?.[1] === 'nl') return NextResponse.redirect(new URL(`${pathname}${search}`, request.url), 308)
  const voor = metTaal ? `/${metTaal[1]}` : ''
  const bewaard = request.cookies.get(TAAL_COOKIE)?.value
  const taal = metTaal ? metTaal[1] : PLATFORM.test(pathname) && (bewaard === 'en' || bewaard === 'fr') ? bewaard : null
  request.headers.delete(TAAL_HEADER)
  if (taal) request.headers.set(TAAL_HEADER, taal)
  const toon = (pad: string) => NextResponse.rewrite(new URL(pad, request.url), { request })
  // Een oud adres (hub.moroww.com/hub/leden): naar het korte pad.
  const oud = pathname.match(PLATFORM_OUD)
  if (oud) return NextResponse.redirect(new URL(`${voor}${oud[1]}${search}`, request.url), 308)
  if (PUBLIEK_OUD.test(pathname)) return NextResponse.redirect(new URL(`${voor}${kortPubliek(pathname)}`, request.url), 308)
  // De productpagina en de publieke pagina's.
  if (pathname === '/') return toon(`/hub${search}`)
  if (PUBLIEK.test(pathname)) return toon(`/hub${pathname.replace(/\/$/, '')}${search}`)
  if (GESCHRAPT.test(pathname)) return NextResponse.redirect(new URL(`${voor}${kortPubliek(pathname)}`, request.url), 308)
  if (PLATFORM.test(pathname)) {
    const doel = new URL(`/hub${pathname}${search}`, request.url)
    return AFGESCHERMD.test(pathname) ? hubSessie(request, doel) : NextResponse.rewrite(doel, { request })
  }
  // Alles wat niet bij het platform hoort, staat op moroww.com.
  return NextResponse.redirect(new URL(`${voor}${pathname}${search}`, SITE_URL), 308)
}

// moroww hub: vernieuwt de Supabase-sessie in de cookies voor de afgeschermde delen.
// Met een doel wordt de pagina intern omgezet (hub.moroww.com/leden -> /hub/leden).
async function hubSessie(request: NextRequest, doel?: URL) {
  const maak = () => (doel ? NextResponse.rewrite(doel, { request }) : NextResponse.next({ request }))
  let response = maak()
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return response
  const sb = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (lijst: { name: string; value: string; options: CookieOptions }[]) => {
        lijst.forEach(({ name, value }) => request.cookies.set(name, value))
        response = maak()
        lijst.forEach(({ name, value, options }) => response.cookies.set(name, value, options))
      },
    },
  })
  await sb.auth.getUser()
  return response
}

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host') || ''

  if (isHubHost(host)) return hubPlatform(request)

  // Oude adressen van het platform op moroww.com (mails, bladwijzers): naar hub.moroww.com.
  const oud = pathname.match(PLATFORM_OUD)
  if (oud && isSiteHost(host)) {
    return NextResponse.redirect(`${HUB_URL}${oud[1]}${request.nextUrl.search}`, 308)
  }
  // De publieke hubpagina's staan sinds 11 dec 2026 op hub.moroww.com.
  if (PUBLIEK_OUD.test(pathname) && isSiteHost(host)) {
    return NextResponse.redirect(`${HUB_URL}${kortPubliek(pathname)}`, 308)
  }

  // moroww advisory en moroww hub hebben hun eigen layout buiten [locale].
  // /how blijft hier staan zodat de doorverwijzing naar /advisory niet door next-intl gaat.
  if (/^\/hub\/(leden|partner|beheer)(\/|$)/.test(pathname)) {
    return hubSessie(request)
  }
  // Engels en Frans: /en/advisory en /fr/advisory (en op previews /en/hub)
  // tonen dezelfde pagina's, met de taal in een header. De header van de bezoeker zelf telt nooit mee.
  const advisoryTaal = pathname.match(/^\/(en|fr)(\/(?:advisory|hub)(?:\/.*)?)$/)
  if (advisoryTaal || /^\/(advisory|how|hub)(\/|$)/.test(pathname)) {
    const headers = new Headers(request.headers)
    headers.delete(TAAL_HEADER)
    if (!advisoryTaal) return NextResponse.next({ request: { headers } })
    headers.set(TAAL_HEADER, advisoryTaal[1])
    return NextResponse.rewrite(new URL(`${advisoryTaal[2]}${request.nextUrl.search}`, request.url), { request: { headers } })
  }

  // Admin protection
  if (pathname.startsWith('/admin/')) {
    const adminAuth = request.cookies.get('admin_auth')
    if (!adminAuth || adminAuth.value !== 'true') {
      return NextResponse.redirect(new URL('/admin', request.url))
    }
    return NextResponse.next()
  }

  // NL-only pagina's: next.config.mjs stuurt /en/... terug naar de NL-URL. Liet
  // next-intl hier zijn taaldetectie op los, dan stuurde het een bezoeker met
  // een Engelse browser naar /en/... en ontstond een eindeloze lus. Deze pagina's
  // bestaan alleen in het Nederlands, dus rechtstreeks naar de NL-route.
  if (NL_ONLY.test(pathname)) {
    const response = NextResponse.rewrite(new URL(`/nl${pathname}${request.nextUrl.search}`, request.url))
    partnerCookie(request, response)
    return response
  }

  const response = intlMiddleware(request)
  partnerCookie(request, response)
  // Gastenaccount: Supabase-sessie vernieuwen, zoals bij de hub.
  if (/^\/(en\/)?account(\/|$)/.test(pathname)) await vernieuwSessie(request, response)
  return response
}

async function vernieuwSessie(request: NextRequest, response: NextResponse) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return
  const sb = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (lijst: { name: string; value: string; options: CookieOptions }[]) => {
        lijst.forEach(({ name, value, options }) => response.cookies.set(name, value, options))
      },
    },
  })
  await sb.auth.getUser()
}

export const config = {
  matcher: [
    // 'welkom' (met k) is uitgesloten omdat /welkom/<token> via rewrites naar
    // moroww-os wordt geproxyd; next-intl mag die token niet aanraken (anders
    // wordt hij tot /nl/welkom/<token> verminkt). 'welcome' (met c) blijft
    // apart bestaan als de bestaande pandpagina.
    // 'kennis' is NL-only en heeft een eigen layout — geen next-intl-routing
    // erop, anders krijgen /kennis/... URLs een /nl-prefix die niemand zoekt.
    '/((?!api|_next|admin|onboarding|welcome|welkom|kennis|.*\\..*).*)',
  ],
}
