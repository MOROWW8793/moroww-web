// De vaste partners van een lid: per soort praktisch werk een naam, telefoon en
// e-mailadres. Met een e-mailadres kan het lid zijn partner uitnodigen in de hub.
// Gebruikt in de opstart en op "mijn partners".
import type { SupabaseClient } from '@supabase/supabase-js';
import { soorten } from '@/lib/hub/vragen';
import { mailPartnerUitnodiging, meldBeheer } from '@/lib/hub/mail';
import { tekst } from '@/lib/hub/supabase';
import { geldigEmail } from '@/lib/hub/toegang';

// Alleen praktisch werk. Verkoop, btw en de organisatie van je verhuur lost
// moroww advisory op; "iets anders" heeft geen vaste partner.
const GEEN_VASTE_PARTNER = ['andere', 'verkoop', 'btw', 'operationeel'];
export const partnerRijen = soorten.filter((s) => !GEEN_VASTE_PARTNER.includes(s.sleutel));

// "Extra schoonmaak" wordt "Schoonmaak".
export const partnerKort = (label: string) => {
  const k = label.replace(/^extra /i, '');
  return k.charAt(0).toUpperCase() + k.slice(1);
};

export interface EigenPartner {
  soort: string;
  naam: string;
  telefoon: string | null;
  email: string | null;
  uitgenodigd_op: string | null;
}

export async function haalEigenPartners(sb: SupabaseClient, profielId: string) {
  const { data } = await sb.from('hub_eigen_partners').select('soort,naam,telefoon,email,uitgenodigd_op').eq('profiel_id', profielId);
  return new Map(((data ?? []) as EigenPartner[]).map((x) => [x.soort, x]));
}

/**
 * Bewaart wat in het formulier staat. Een leeg naamveld haalt de partner weg.
 * Staat "uitnodigen" aan en is er een (nieuw) e-mailadres, dan krijgt de partner
 * één uitnodiging. Geeft false bij een fout.
 */
export async function bewaarEigenPartners(sb: SupabaseClient, profielId: string, naamLid: string, formData: FormData) {
  const vorige = await haalEigenPartners(sb, profielId);
  const nieuw: [string, string][] = [];
  for (const r of partnerRijen) {
    const naam = tekst(formData.get(`naam-${r.sleutel}`), 120);
    const telefoon = tekst(formData.get(`telefoon-${r.sleutel}`), 40) || null;
    const ruw = tekst(formData.get(`email-${r.sleutel}`), 200).toLowerCase();
    const email = ruw && geldigEmail(ruw) ? ruw : null;
    const uitnodigen = formData.get(`uitnodigen-${r.sleutel}`) === '1';
    if (!naam) {
      const { error } = await sb.from('hub_eigen_partners').delete().eq('profiel_id', profielId).eq('soort', r.sleutel);
      if (error) return false;
      continue;
    }
    const was = vorige.get(r.sleutel);
    const zelfdeAdres = !!email && was?.email === email;
    const stuur = uitnodigen && !!email && !(zelfdeAdres && was?.uitgenodigd_op);
    const { error } = await sb.from('hub_eigen_partners').upsert(
      {
        profiel_id: profielId,
        soort: r.sleutel,
        naam,
        telefoon,
        email,
        uitgenodigd_op: stuur ? new Date().toISOString() : zelfdeAdres ? (was?.uitgenodigd_op ?? null) : null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'profiel_id,soort' },
    );
    if (error) return false;
    if (stuur && email) {
      try {
        await mailPartnerUitnodiging(email, naam, naamLid, partnerKort(r.label));
      } catch (e) {
        console.error('[hub] uitnodiging vaste partner', e);
      }
    }
    if (!was || was.naam !== naam || was.telefoon !== telefoon || was.email !== email || stuur) {
      nieuw.push([partnerKort(r.label), [naam, telefoon, email, stuur ? 'uitgenodigd' : ''].filter(Boolean).join(' · ')]);
    }
  }
  if (nieuw.length) await meldBeheer(`vaste partners · ${naamLid}`, nieuw);
  return true;
}
