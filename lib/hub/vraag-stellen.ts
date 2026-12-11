// Een vraag van een lid in de hub zetten. Gebruikt op het dashboard en op het
// laatste scherm van de opstart.
import type { SupabaseClient } from '@supabase/supabase-js';
import { hubBeheerClient, type Profiel } from '@/lib/hub/supabase';
import { huisLabel } from '@/lib/hub/huizen';
import { meldBeheer } from '@/lib/hub/mail';
import { soorten, berichten, bewaarFoto } from '@/lib/hub/vragen';

/** Geeft de id van de nieuwe vraag terug, of null als het niet lukte. */
export async function stelVraagIn(
  sb: SupabaseClient,
  userId: string,
  profiel: Profiel,
  v: { soort: string; wat: string; huisId: string | null; huisTekst: string; tegen: string | null; foto?: FormDataEntryValue | null },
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
  const db = hubBeheerClient();
  // Een foto van de eigenaar hoort bij de vraag zelf.
  const foto = v.foto ? await bewaarFoto(data.id, v.foto) : null;
  if (foto) await db.from('hub_vragen').update({ foto }).eq('id', data.id);
  await db.from('hub_vraag_updates').insert({ vraag_id: data.id, wie: 'moroww', tekst: berichten.binnen });
  await meldBeheer(`nieuwe vraag · ${huis}`, [['van', profiel.naam], ['wat', v.wat], ['klaar tegen', v.tegen ?? 'geen deadline']]);
  return data.id as string;
}

// "Tegen wanneer" uit de snelle keuzes, in Brusselse tijd. Geeft een ISO-tijd of null.
export function tegenUitMoment(moment: string, uur: string, gekozen: string | null): string | null {
  if (moment === 'kies') return gekozen;
  if (!['vandaag', 'morgen', 'weekend'].includes(moment)) return null;
  const vandaag = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(new Date());
  const [j, m, d] = vandaag.split('-').map(Number);
  const dag = new Date(Date.UTC(j, m - 1, d));
  if (moment === 'morgen') dag.setUTCDate(dag.getUTCDate() + 1);
  if (moment === 'weekend') {
    // De eerstvolgende vrijdag; is het al vrijdag of weekend, dan vandaag.
    const wd = dag.getUTCDay();
    if (wd >= 1 && wd <= 4) dag.setUTCDate(dag.getUTCDate() + (5 - wd));
  }
  const u = /^([01]\d|2[0-3]):00$/.test(uur) ? uur : '14:00';
  const brussel = `${dag.toISOString().slice(0, 10)}T${u}`;
  // Omzetten naar UTC met de Brusselse offset van die dag.
  const gok = Date.parse(`${brussel}:00Z`);
  const inBrussel = new Date(new Date(gok).toLocaleString('en-US', { timeZone: 'Europe/Brussels' }));
  const inUtc = new Date(new Date(gok).toLocaleString('en-US', { timeZone: 'UTC' }));
  return new Date(gok - (inBrussel.getTime() - inUtc.getTime())).toISOString();
}
