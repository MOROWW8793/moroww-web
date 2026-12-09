import createIntlMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'
import { NextRequest, NextResponse } from 'next/server'
import { PARTNER_COOKIE, isPartner, leesPartnerCookie, zetPartnerCookie } from './lib/partner'
import { TOESTEMMING_COOKIE, leesToestemming } from './lib/toestemming'
import { createServerClient, type CookieOptions } from '@supabase/ssr'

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

// moroww hub: vernieuwt de Supabase-sessie in de cookies voor de afgeschermde delen.
async function hubSessie(request: NextRequest) {
  let response = NextResponse.next({ request })
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return response
  const sb = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (lijst: { name: string; value: string; options: CookieOptions }[]) => {
        lijst.forEach(({ name, value }) => request.cookies.set(name, value))
        response = NextResponse.next({ request })
        lijst.forEach(({ name, value, options }) => response.cookies.set(name, value, options))
      },
    },
  })
  await sb.auth.getUser()
  return response
}

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // moroww advisory en moroww hub hebben hun eigen layout buiten [locale] (NL-only).
  // /how blijft hier staan zodat de doorverwijzing naar /advisory niet door next-intl gaat.
  if (/^\/hub\/(leden|partner|beheer)(\/|$)/.test(pathname)) {
    return hubSessie(request)
  }
  if (/^\/(advisory|how|hub)(\/|$)/.test(pathname)) {
    return NextResponse.next()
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
