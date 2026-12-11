import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { eisLid } from '@/lib/hub/supabase';
import { partnerRijen, partnerKort, bewaarEigenPartners, haalEigenPartners } from '@/lib/hub/eigen-partners';
import { OpstartPartners } from '@/components/hub/OpstartPartners';
import { Blaadjes, BLAADJES } from '@/components/merk/Logo';

export const metadata: Metadata = { title: 'Mijn partners', robots: { index: false } };
export const dynamic = 'force-dynamic';

async function bewaar(formData: FormData) {
  'use server';
  const { sb, user, profiel } = await eisLid('/leden/mijn-partners');
  if (!(await bewaarEigenPartners(sb, user.id, profiel.naam, formData))) redirect('/leden/mijn-partners?fout=opslaan');
  revalidatePath('/hub/leden');
  revalidatePath('/hub/leden/mijn-partners');
  redirect('/leden/mijn-partners?bewaard=1');
}

export default async function MijnPartners({ searchParams }: { searchParams: Promise<{ fout?: string; bewaard?: string }> }) {
  const sp = await searchParams;
  const { sb, user } = await eisLid('/leden/mijn-partners');
  const per = Object.fromEntries(await haalEigenPartners(sb, user.id));

  return (
    <form action={bewaar} className="hub-form hb">
      <header className="hb-kopregel">
        <div className="hb-kop">
          <h1 className="hb-titel">Je vaste partners.</h1>
          <p>Wie vandaag al voor je werkt, krijgt je vraag eerst. Kan die niet, dan zoekt de hub verder in het netwerk. Met een e-mailadres nodigen we je partner uit in de hub, met jouw naam erin. Op opdrachten voor je eigen partners rekenen we geen marge.</p>
        </div>
      </header>
      {sp.bewaard ? <p className="plat-ok">Bewaard.</p> : null}
      {sp.fout ? <p className="hub-fout">Bewaren lukte niet. Probeer het opnieuw, of bel ons.</p> : null}
      <OpstartPartners rijen={partnerRijen.map((r) => ({ sleutel: r.sleutel, label: partnerKort(r.label) }))} per={per} />
      <section className="os-advisory" aria-labelledby="hb-adv">
        <Blaadjes kleur={BLAADJES.advisory} size={40} />
        <div>
          <h2 id="hb-adv">Verkoop, btw of hoe je je verhuur organiseert?</h2>
          <p>Daarvoor heb je geen vaste partner nodig. Stel die vragen gewoon in de hub, moroww advisory neemt ze op.</p>
        </div>
      </section>
      <div className="hb-knoppen"><button type="submit" className="btn btn-primair">Bewaar</button></div>
    </form>
  );
}
