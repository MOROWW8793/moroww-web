import { NextRequest, NextResponse } from 'next/server'
import { gastClient, veiligeTerug } from '@/lib/gast'

// Landingsplek van de aanmeldlink uit de mail.
export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const url = new URL(request.url)
  const code = url.searchParams.get('code')
  const naar = veiligeTerug(url.searchParams.get('naar'))
  if (code) {
    const sb = await gastClient()
    const { error } = await sb.auth.exchangeCodeForSession(code)
    if (!error) return NextResponse.redirect(new URL(naar, url.origin))
  }
  const account = naar.startsWith('/en/') ? '/en/account' : '/account'
  return NextResponse.redirect(new URL(`${account}?fout=link`, url.origin))
}
