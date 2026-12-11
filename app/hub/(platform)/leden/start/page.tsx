import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { eisLid, hubBeheerClient } from '@/lib/hub/supabase';
import { huisVelden, huisLabel, type Huis } from '@/lib/hub/huizen';
import { HuisVelden } from '@/components/hub/HuisVelden';
import { Stappenbalk } from '@/components/hub/Stappenbalk';
import { partnerRijen, partnerKort, bewaarEigenPartners } from '@/lib/hub/eigen-partners';
import { meldBeheer } from '@/lib/hub/mail';

// De opstart na het betalen. Een nieuw lid zet eerst zijn huizen en zijn vaste
// partners in de hub. Pas daarna ziet het de hub zelf; tot dan sturen alle
// pagina's van de ledenzone hierheen (zie eisLid en inOpstart).

export const metadata: Metadata = { title: 'Opstarten', robots: { index: false } };
export const dynamic = 'force-dynamic';

async function bewaarHuis(formData: FormData) {
  'use server';
  const { sb, user } = await eisLid('/leden/start');
  const v = huisVelden(formData);
  if (!v.naam || !v.adres || !v.postcode || !v.gemeente) redirect('/leden/start?stap=huis&fout=leeg');
  const { error } = await sb.from('hub_huizen').insert({ ...v, profiel_id: user.id });
  if (error) redirect('/leden/start?stap=huis&fout=opslaan');
  revalidatePath('/hub/leden/start');
  redirect('/leden/start?bewaard=1');
}

async function rondAf(formData: FormData) {
  'use server';
  const { sb, user, profiel } = await eisLid('/leden/start');
  const { count } = await sb.from('hub_huizen').select('id', { count: 'exact', head: true }).eq('profiel_id', user.id);
  if (!count) redirect('/leden/start?stap=huis');
  if (formData.get('geen') !== '1' && !(await bewaarEigenPartners(sb, user.id, profiel.naam, formData))) redirect('/leden/start?fout=opslaan');
  const { error } = await hubBeheerClient().from('hub_profielen').update({ opstart_klaar: new Date().toISOString() }).eq('id', user.id);
  if (error) redirect('/leden/start?fout=opslaan');
  await meldBeheer(`opstart klaar · ${profiel.naam}`, [['huizen', String(count)]]);
  revalidatePath('/hub/leden');
  redirect('/leden?welkom=1');
}

const fouten: Record<string, string> = {
  leeg: 'Vul de naam, het adres, de postcode en de gemeente in.',
  opslaan: 'Bewaren lukte niet. Probeer het opnieuw, of bel ons.',
};

export default async function Opstarten({ searchParams }: { searchParams: Promise<{ stap?: string; fout?: string; bewaard?: string }> }) {
  const sp = await searchParams;
  const { sb, user, profiel } = await eisLid('/leden/start');
  if (profiel.opstart_klaar) redirect('/leden');

  const [{ data: hz }, { data: ep }] = await Promise.all([
    sb.from('hub_huizen').select('id,naam,gemeente').eq('profiel_id', user.id).order('created_at'),
    sb.from('hub_eigen_partners').select('soort,naam,telefoon').eq('profiel_id', user.id),
  ]);
  const huizen = (hz ?? []) as Pick<Huis, 'id' | 'naam' | 'gemeente'>[];
  const per = new Map(((ep ?? []) as { soort: string; naam: string; telefoon: string | null }[]).map((x) => [x.soort, x]));
  const stap = !huizen.length || sp.stap === 'huis' ? 1 : 2;
  const voornaam = profiel.naam.split(' ')[0];
  const opgegeven = profiel.huizen ?? 1;
  const fout = sp.fout ? fouten[sp.fout] : undefined;
  const uit = (
    <form action="/uitloggen" method="post" className="opstart-uit">
      <button type="submit" className="aanmeld-terug">Uitloggen, ik doe dit later</button>
    </form>
  );

  return (
    <div className="aanmeld aanmeld-breed">
      <Stappenbalk nu={4} />
      <ol className="opstart-mini" aria-label="Opstarten">
        <li className={stap === 1 ? 'nu' : 'klaar'} aria-current={stap === 1 ? 'step' : undefined}>Je huizen</li>
        <li className={stap === 2 ? 'nu' : ''} aria-current={stap === 2 ? 'step' : undefined}>Je vaste partners</li>
      </ol>

      {stap === 1 ? (
        <form action={bewaarHuis} className="hub-form aanmeld-kaart">
          <h1 className="aanmeld-titel">{huizen.length ? 'Nog een huis.' : <>Welkom, {voornaam}. Zet je eerste huis in de hub.</>}</h1>
          <p className="klein">Eén keer invullen. Bij een vraag kies je het huis, en dan weten wij en de partner waar het is, hoe we binnenkomen en wat er staat. Alleen jij en moroww zien deze gegevens.</p>
          {huizen.length ? <p className="klein">Al in de hub: {huizen.map(huisLabel).join(' · ')}.</p> : null}
          {fout ? <p className="hub-fout">{fout}</p> : null}
          <HuisVelden />
          <button type="submit" className="btn btn-primair">{huizen.length ? 'Voeg het huis toe' : 'Bewaar en ga verder'}</button>
          {huizen.length ? <Link href="/leden/start" className="aanmeld-terug">Verder naar je vaste partners</Link> : null}
        </form>
      ) : (
        <form action={rondAf} className="hub-form aanmeld-kaart">
          <h1 className="aanmeld-titel">Wie werkt vandaag al voor je?</h1>
          <p className="klein">Je vaste partners krijgen je vraag eerst. Kan die niet, dan zoekt de hub verder in het netwerk. Op opdrachten voor je eigen partners rekenen we geen marge.</p>
          <p className="klein opstart-huizen">
            {sp.bewaard ? 'Bewaard. ' : ''}
            {huizen.length === 1 ? '1 huis' : `${huizen.length} huizen`} in de hub: {huizen.map(huisLabel).join(' · ')}.{' '}
            {huizen.length < opgegeven ? `Je gaf ${opgegeven} huizen op. ` : ''}
            <Link href="/leden/start?stap=huis">Nog een huis toevoegen</Link>
          </p>
          <div className="eigen-partners">
            {partnerRijen.map((r) => {
              const p = per.get(r.sleutel);
              return (
                <div key={r.sleutel} className="eigen-partner">
                  <strong>{partnerKort(r.label)}</strong>
                  <div className="veld"><label htmlFor={`naam-${r.sleutel}`}>Naam</label><input id={`naam-${r.sleutel}`} name={`naam-${r.sleutel}`} maxLength={120} defaultValue={p?.naam ?? ''} placeholder="Geen: het netwerk zoekt" /></div>
                  <div className="veld"><label htmlFor={`telefoon-${r.sleutel}`}>Telefoon</label><input id={`telefoon-${r.sleutel}`} name={`telefoon-${r.sleutel}`} type="tel" defaultValue={p?.telefoon ?? ''} /></div>
                </div>
              );
            })}
          </div>
          {fout ? <p className="hub-fout">{fout}</p> : null}
          <div className="opstart-knoppen">
            <button type="submit" className="btn btn-primair">Bewaar en open je hub</button>
            <button type="submit" name="geen" value="1" className="btn btn-lijn">Ik heb geen vaste partners</button>
          </div>
        </form>
      )}
      {uit}
    </div>
  );
}
