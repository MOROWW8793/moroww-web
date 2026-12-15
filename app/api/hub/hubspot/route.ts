import { timingSafeEqual } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { hubBeheerClient, type Status } from '@/lib/hub/supabase';

// HubSpot -> hub. Zapier roept deze route aan wanneer Noam een partnerdeal in
// HubSpot naar een andere stage sleept. Alleen partners: bij leden is Stripe
// de bron (wie betaalt is actief), dus die wijzigen hier nooit.
// Endpoint: https://www.moroww.com/api/hub/hubspot
// Header x-moroww-sleutel moet gelijk zijn aan HUBSPOT_SYNC_SECRET.
// Body: { "profiel_id": "<uuid>", "status": "actief" | "geweigerd" }

export const dynamic = 'force-dynamic';

const TOEGELATEN: Status[] = ['actief', 'geweigerd'];

function sleutelKlopt(gegeven: string | null): boolean {
  const verwacht = process.env.HUBSPOT_SYNC_SECRET;
  if (!verwacht || !gegeven) return false;
  const a = Buffer.from(gegeven);
  const b = Buffer.from(verwacht);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(req: NextRequest) {
  if (!sleutelKlopt(req.headers.get('x-moroww-sleutel'))) {
    return NextResponse.json({ error: 'geen toegang' }, { status: 401 });
  }

  let body: { profiel_id?: unknown; status?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'ongeldige body' }, { status: 400 });
  }
  const id = typeof body.profiel_id === 'string' ? body.profiel_id : '';
  const status = body.status as Status;
  if (!/^[0-9a-f-]{36}$/i.test(id) || !TOEGELATEN.includes(status)) {
    return NextResponse.json({ error: 'ongeldige profiel_id of status' }, { status: 400 });
  }

  const db = hubBeheerClient();
  const { data: prof, error } = await db.from('hub_profielen').select('id,rol,status').eq('id', id).maybeSingle();
  if (error) return NextResponse.json({ error: 'database' }, { status: 500 });
  if (!prof) return NextResponse.json({ error: 'profiel niet gevonden' }, { status: 404 });
  if (prof.rol !== 'partner') {
    return NextResponse.json({ ok: true, overgeslagen: 'geen partner' });
  }
  // Al goed: niets doen. Zo blijft de lus HubSpot -> hub -> HubSpot rustig.
  if (prof.status === status) return NextResponse.json({ ok: true, ongewijzigd: true });

  const { error: fout } = await db.from('hub_profielen').update({ status }).eq('id', id).eq('rol', 'partner');
  if (fout) return NextResponse.json({ error: 'bijwerken mislukt' }, { status: 500 });
  return NextResponse.json({ ok: true, status });
}
