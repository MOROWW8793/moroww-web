import { NextResponse } from 'next/server'
import { gastSessie } from '@/lib/gast'

// Gegevens van de aangemelde gast, om formulieren alvast in te vullen.
export const dynamic = 'force-dynamic'

export async function GET() {
  const gast = await gastSessie().catch(() => null)
  if (!gast) return NextResponse.json({}, { headers: { 'Cache-Control': 'no-store' } })
  const { email, voornaam, achternaam, telefoon } = gast
  return NextResponse.json({ email, voornaam, achternaam, telefoon }, { headers: { 'Cache-Control': 'no-store' } })
}
