import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { eisLid, tekst, brusselNaarISO } from '@/lib/hub/supabase';
import { haalEigenPartners } from '@/lib/hub/eigen-partners';
import { stelVraagIn, tegenUitMoment } from '@/lib/hub/vraag-stellen';
import { vraagKeuzes } from '@/lib/hub/vraag-soorten';
import { VraagStellen } from '@/components/hub/VraagStellen';
import { site } from '@/lib/merk/site';

export const metadata: Metadata = { title: 'Vraag het moroww', robots: { index: false } };
export const dynamic = 'force-dynamic';

async function stel(formData: FormData) {
  'use server';
  const { sb, user, profiel } = await eisLid('/leden/vraag');
  const moment = tekst(formData.get('moment'), 20);
  const id = await stelVraagIn(sb, user.id, profiel, {
    soort: tekst(formData.get('soort'), 30),
    wat: tekst(formData.get('wat'), 2000),
    huisId: tekst(formData.get('huis_id'), 60) || null,
    huisTekst: tekst(formData.get('huis'), 200),
    tegen: tegenUitMoment(moment, tekst(formData.get('uur'), 5), brusselNaarISO(tekst(formData.get('tegen'), 20))),
    foto: formData.get('foto'),
  });
  if (!id) redirect('/leden/vraag?fout=1');
  revalidatePath('/hub/leden');
  redirect(`/leden/vraag/verstuurd?v=${id}`);
}

export default async function VraagHetMoroww({ searchParams }: { searchParams: Promise<{ soort?: string; huis?: string; fout?: string }> }) {
  const sp = await searchParams;
  const { sb, user } = await eisLid('/leden/vraag');
  const [{ data: hz }, eigen] = await Promise.all([
    sb.from('hub_huizen').select('id,naam,gemeente').eq('profiel_id', user.id).order('naam'),
    haalEigenPartners(sb, user.id),
  ]);
  return (
    <VraagStellen
      actie={stel}
      soorten={vraagKeuzes(eigen)}
      huizen={(hz ?? []) as { id: string; naam: string; gemeente: string }[]}
      start={{ soort: sp.soort, huis: sp.huis }}
      fout={sp.fout ? 'Je vraag versturen lukte niet. Schrijf wat er moet gebeuren en probeer het opnieuw, of bel ons.' : undefined}
      telefoon={site.contact.telefoon}
    />
  );
}
