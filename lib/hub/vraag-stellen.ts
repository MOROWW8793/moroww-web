// Een vraag van een lid in de hub zetten. Gebruikt op het dashboard en op het
// laatste scherm van de opstart.
import type { SupabaseClient } from '@supabase/supabase-js';
import { hubBeheerClient, type Profiel } from '@/lib/hub/supabase';
import { soorten, berichten } from '@/lib/hub/vragen';
import { huisLabel } from '@/lib/hub/huizen';
import { meldBeheer } from '@/lib/hub/mail';

/** Geeft de id van de nieuwe vraag terug, of null als het niet lukte. */
export async function stelVraagIn(
  sb: SupabaseClient,
  userId: string,
  profiel: Profiel,
  v: { soort: string; wat: string; huisId: string | null; huisTekst: string; tegen: string | null },
): Promise<string | null> {
  if (!v.wat) return null;
  const { data: gekozen } = v.huisId
    ? await sb.from('hub_huizen').select('id,naam,gemeente').eq('id', v.huisId).eq('profiel_id', userId).maybeSingle()
    : { data: null };
  if (v.huisId && !gekozen) return null;
  const huis = gekozen ? huisLabel(gekozen) : v.huisTekst || profiel.huis || 'mijn huis';
  const { data, error } = await sb
    .from('hub_vragen')
    .insert({
      eigenaar: userId,
      eigenaar_naam: profiel.naam,
      huis,
      huis_id: gekozen?.id ?? null,
      soort: soorten.some((x) => x.sleutel === v.soort) ? v.soort : 'andere',
      wat: v.wat,
      tegen: v.tegen,
      kanaal: 'hub',
      status: 'binnen',
    })
    .select('id')
    .single();
  if (error || !data) return null;
  await hubBeheerClient().from('hub_vraag_updates').insert({ vraag_id: data.id, wie: 'moroww', tekst: berichten.binnen });
  await meldBeheer(`nieuwe vraag · ${huis}`, [['van', profiel.naam], ['wat', v.wat], ['klaar tegen', v.tegen ?? 'geen deadline']]);
  return data.id as string;
}
