import { NextRequest, NextResponse } from 'next/server'
import { gastClient, gastSessie } from '@/lib/gast'
import { liveLabelWoningen } from '@/lib/labelWoningen'
import { liveWoningen } from '@/lib/woningen'

// Bewaarde huizen van de aangemelde gast. Schrijft met de sessie van de gast,
// dus de rijbeveiliging in Supabase houdt elke gast bij zijn eigen rijen.
export const dynamic = 'force-dynamic'

const bestaat = (id: unknown): id is string =>
  typeof id === 'string' && (liveLabelWoningen().some((w) => w.id === id) || liveWoningen().some((w) => w.id === id))

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get('woning')
  const gast = await gastSessie().catch(() => null)
  if (!gast || !bestaat(id)) return NextResponse.json({ ingelogd: !!gast, bewaard: false })
  const sb = await gastClient()
  const { data } = await sb.from('gast_favorieten').select('woning_id').eq('woning_id', id).maybeSingle()
  return NextResponse.json({ ingelogd: true, bewaard: !!data }, { headers: { 'Cache-Control': 'no-store' } })
}

export async function POST(req: NextRequest) {
  const { woningId, bewaar } = await req.json().catch(() => ({}))
  const gast = await gastSessie().catch(() => null)
  if (!gast) return NextResponse.json({ error: 'niet aangemeld' }, { status: 401 })
  if (!bestaat(woningId)) return NextResponse.json({ error: 'onbekend huis' }, { status: 404 })
  const sb = await gastClient()
  const { error } = bewaar
    ? await sb.from('gast_favorieten').upsert({ gast_id: gast.id, woning_id: woningId })
    : await sb.from('gast_favorieten').delete().eq('woning_id', woningId)
  if (error) return NextResponse.json({ error: 'niet gelukt' }, { status: 503 })
  return NextResponse.json({ bewaard: !!bewaar })
}
