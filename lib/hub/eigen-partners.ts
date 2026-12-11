// De vaste partners van een lid: per soort werk één naam en een telefoonnummer.
// Gebruikt in de opstart en op "mijn partners".
import type { SupabaseClient } from '@supabase/supabase-js';
import { soorten } from '@/lib/hub/vragen';
import { meldBeheer } from '@/lib/hub/mail';
import { tekst } from '@/lib/hub/supabase';

// "Iets anders" heeft geen vaste partner.
export const partnerRijen = soorten.filter((s) => s.sleutel !== 'andere');

// "Extra schoonmaak" wordt "Schoonmaak".
export const partnerKort = (label: string) => {
  const k = label.replace(/^extra /i, '');
  return k.charAt(0).toUpperCase() + k.slice(1);
};

/** Bewaart wat in het formulier staat. Een leeg naamveld haalt de partner weg. Geeft false bij een fout. */
export async function bewaarEigenPartners(sb: SupabaseClient, profielId: string, naamLid: string, formData: FormData) {
  const nieuw: [string, string][] = [];
  for (const r of partnerRijen) {
    const naam = tekst(formData.get(`naam-${r.sleutel}`), 120);
    const telefoon = tekst(formData.get(`telefoon-${r.sleutel}`), 40) || null;
    const { error } = naam
      ? await sb.from('hub_eigen_partners').upsert({ profiel_id: profielId, soort: r.sleutel, naam, telefoon, updated_at: new Date().toISOString() }, { onConflict: 'profiel_id,soort' })
      : await sb.from('hub_eigen_partners').delete().eq('profiel_id', profielId).eq('soort', r.sleutel);
    if (error) return false;
    if (naam) nieuw.push([partnerKort(r.label), [naam, telefoon].filter(Boolean).join(' · ')]);
  }
  if (nieuw.length) await meldBeheer(`vaste partners · ${naamLid}`, nieuw);
  return true;
}
