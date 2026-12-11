import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { eisLid, hubBeheerClient, tekst } from '@/lib/hub/supabase';
import { huisVelden, huisLabel, toegangLabel, type Huis } from '@/lib/hub/huizen';
import { partnerRijen, partnerKort, bewaarEigenPartners, haalEigenPartners } from '@/lib/hub/eigen-partners';
import { stelVraagIn } from '@/lib/hub/vraag-stellen';
import { meldBeheer } from '@/lib/hub/mail';
import { OpstartHuis } from '@/components/hub/OpstartHuis';
import { OpstartPartners } from '@/components/hub/OpstartPartners';
import { Blaadjes, BLAADJES } from '@/components/merk/Logo';

// De opstart na het betalen: welkom, je huizen, je vaste partners, je eerste
// vraag. Pas daarna ziet het lid de hub zelf; tot dan sturen alle pagina's van
// de ledenzone hierheen (zie eisLid en inOpstart). Ontwerp: canvas
// "moroww hub · opstart na betaling".

export const metadata: Metadata = { title: 'Opstarten', robots: { index: false } };
export const dynamic = 'force-dynamic';

type Stap = 'welkom' | 'huis' | 'huizen' | 'partners' | 'klaar';
const STAP = '/leden/start?stap=';

async function bewaarHuis(formData: FormData) {
  'use server';
  const { sb, user } = await eisLid('/leden/start');
  const v = huisVelden(formData);
  const id = tekst(formData.get('id'), 60);
  const terug = `${STAP}huis${id ? `&huis=${id}` : ''}`;
  if (!v.naam || !v.adres || !v.postcode || !v.gemeente) redirect(`${terug}&fout=leeg`);
  const { error } = id
    ? await sb.from('hub_huizen').update({ ...v, updated_at: new Date().toISOString() }).eq('id', id).eq('profiel_id', user.id)
    : await sb.from('hub_huizen').insert({ ...v, profiel_id: user.id });
  if (error) redirect(`${terug}&fout=opslaan`);
  revalidatePath('/hub/leden/start');
  redirect(`${STAP}huizen&bewaard=1`);
}

async function bewaarPartners(formData: FormData) {
  'use server';
  const { sb, user, profiel } = await eisLid('/leden/start');
  if (formData.get('geen') !== '1' && !(await bewaarEigenPartners(sb, user.id, profiel.naam, formData))) redirect(`${STAP}partners&fout=opslaan`);
  redirect(`${STAP}klaar`);
}

// De opstart is rond: vanaf nu ziet het lid de hub zelf.
async function rondAf(userId: string, naam: string, metVraag: boolean) {
  await hubBeheerClient().from('hub_profielen').update({ opstart_klaar: new Date().toISOString() }).eq('id', userId);
  await meldBeheer(`opstart klaar · ${naam}`, [['eerste vraag', metVraag ? 'ja' : 'nog niet']]);
  revalidatePath('/hub/leden');
}

async function eersteVraag(formData: FormData) {
  'use server';
  const { sb, user, profiel } = await eisLid('/leden/start');
  const id = await stelVraagIn(sb, user.id, profiel, {
    soort: tekst(formData.get('soort'), 30),
    wat: tekst(formData.get('wat'), 2000),
    huisId: tekst(formData.get('huis_id'), 60) || null,
    huisTekst: '',
    tegen: null,
  });
  if (!id) redirect(`${STAP}klaar&fout=vraag`);
  await rondAf(user.id, profiel.naam, true);
  redirect(`/leden/vraag/verstuurd?v=${id}`);
}

async function later() {
  'use server';
  const { user, profiel } = await eisLid('/leden/start');
  await rondAf(user.id, profiel.naam, false);
  redirect('/leden?welkom=1');
}

const fouten: Record<string, string> = {
  leeg: 'Vul de naam, het adres, de postcode en de gemeente in.',
  opslaan: 'Bewaren lukte niet. Probeer het opnieuw, of bel ons.',
  vraag: 'Je vraag versturen lukte niet. Schrijf wat er moet gebeuren en probeer het opnieuw.',
};

const vinkje = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7FA0C9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);

function Rail({ nu }: { nu: 1 | 2 | 3 }) {
  const stappen = ['Je huizen', 'Vaste partners', 'Je eerste vraag'];
  return (
    <nav className="os-rail" aria-label="Opstart">
      <ol>
        <li className="klaar">{vinkje}Lidmaatschap</li>
        {stappen.map((s, i) => (
          <li key={s} className={i + 1 < nu ? 'klaar' : i + 1 === nu ? 'nu' : ''} aria-current={i + 1 === nu ? 'step' : undefined}>
            {i + 1 < nu ? vinkje : <span className="os-rail-nr">{i + 1}</span>}
            {s}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default async function Opstarten({ searchParams }: { searchParams: Promise<{ stap?: string; huis?: string; fout?: string; bewaard?: string }> }) {
  const sp = await searchParams;
  const { sb, user, profiel } = await eisLid('/leden/start');
  if (profiel.opstart_klaar) redirect('/leden');

  const { data: hz } = await sb.from('hub_huizen').select('*').eq('profiel_id', user.id).order('created_at');
  const huizen = (hz ?? []) as Huis[];
  const gevraagd = (['welkom', 'huis', 'huizen', 'partners', 'klaar'] as Stap[]).find((s) => s === sp.stap);
  // Zonder huis kan je niet verder dan het huis zelf.
  const stap: Stap = !huizen.length ? (gevraagd === 'huis' ? 'huis' : 'welkom') : (gevraagd ?? 'huizen');
  const fout = sp.fout ? fouten[sp.fout] : undefined;
  const voornaam = profiel.naam.split(' ')[0];

  if (stap === 'welkom') {
    const stappen: [string, string][] = [
      ['Je huizen', 'Waar het ligt, hoe we binnenkomen en wat er staat.'],
      ['Je vaste partners', 'Wie vandaag al voor je werkt, krijgt je vraag eerst.'],
      ['Je eerste vraag', 'Probeer het meteen. Binnen 2 uur een antwoord, ook als niemand kan.'],
    ];
    return (
      <div className="os-los">
        <span className="os-badge">{vinkje}Je lidmaatschap is actief</span>
        <div className="os-kop">
          <h1 className="os-groot">Welkom, {voornaam}.</h1>
          <p>Nog drie korte stappen, dan stel je je eerste vraag. Reken op een vijftal minuten. Je kan tussendoor stoppen, we bewaren wat je invult.</p>
        </div>
        <ol className="os-lijst">
          {stappen.map(([t, x], i) => (
            <li key={t}>
              <span className={`os-nr${i === 0 ? ' aan' : ''}`} aria-hidden>{i + 1}</span>
              <div><strong>{t}</strong><span>{x}</span></div>
            </li>
          ))}
        </ol>
        <Link href={`${STAP}huis`} className="btn btn-primair os-start">Start met je eerste huis</Link>
      </div>
    );
  }

  if (stap === 'huis') {
    const bewerk = sp.huis ? huizen.find((h) => h.id === sp.huis) ?? null : null;
    return (
      <div className="os">
        <Rail nu={1} />
        <OpstartHuis
          actie={bewaarHuis}
          h={bewerk}
          eerste={!huizen.length}
          fout={fout}
          terug={huizen.length ? { href: `${STAP}huizen`, label: 'Terug naar je huizen' } : { href: `${STAP}welkom`, label: 'Terug' }}
        />
      </div>
    );
  }

  if (stap === 'huizen') {
    const opgegeven = Math.max(profiel.huizen ?? 1, huizen.length);
    const laatste = huizen[huizen.length - 1];
    const af = huizen.length >= opgegeven;
    return (
      <div className="os">
        <Rail nu={1} />
        <div className="os-midden os-smal">
          <div className="os-kop">
            <h1>{huizen.length === 1 ? `${laatste.naam} staat erin.` : `${huizen.length} huizen staan erin.`}</h1>
            <p>{af ? 'Op naar je vaste partners.' : `Je gaf bij het aanmelden ${opgegeven} huizen op. Zet de andere er nu bij, of later vanuit je hub.`}</p>
          </div>
          {opgegeven > 1 ? (
            <div className="os-voortgang">
              <div className="os-balk"><span style={{ width: `${Math.min(100, (huizen.length / opgegeven) * 100)}%` }} /></div>
              <span>{huizen.length} van {opgegeven} huizen</span>
            </div>
          ) : null}
          <ul className="os-huizen">
            {huizen.map((h) => (
              <li key={h.id}>
                <span className="os-rond" aria-hidden>{vinkje}</span>
                <div>
                  <strong>{huisLabel(h)}</strong>
                  <span>{[h.slaapkamers != null ? `${h.slaapkamers} slaapkamers` : '', h.badkamers != null ? `${h.badkamers} badkamers` : '', toegangLabel(h.toegang_soort)?.toLowerCase() ?? ''].filter(Boolean).join(' · ')}</span>
                </div>
                <Link href={`${STAP}huis&huis=${h.id}`}>Pas aan</Link>
              </li>
            ))}
            <li className="os-nieuw">
              <Link href={`${STAP}huis`}><span className="os-rond" aria-hidden>+</span>{af ? 'Nog een huis toevoegen' : huizen.length === 1 ? 'Voeg je tweede huis toe' : 'Voeg een huis toe'}</Link>
            </li>
          </ul>
          <div className="os-knoppen">
            {af ? <span /> : <Link href={`${STAP}partners`} className="os-zacht">De andere zet ik er later bij</Link>}
            <Link href={`${STAP}partners`} className="btn btn-primair">Verder naar je vaste partners</Link>
          </div>
        </div>
      </div>
    );
  }

  if (stap === 'partners') {
    const per = Object.fromEntries(await haalEigenPartners(sb, user.id));
    return (
      <div className="os">
        <Rail nu={2} />
        <form action={bewaarPartners} className="hub-form os-midden">
          <div className="os-kop os-smal">
            <h1>Wie werkt vandaag al voor je?</h1>
            <p>Je vaste partner krijgt je vraag eerst. Kan die niet, dan zoekt de hub verder in het netwerk. Heb je voor iets niemand, dan laat je het gewoon open. Geef je een e-mailadres mee, dan nodigen we je partner uit in de hub: zo krijgt hij je opdrachten rechtstreeks via de hub. Op opdrachten voor je eigen partners rekenen we geen marge.</p>
          </div>
          {fout ? <p className="hub-fout">{fout}</p> : null}
          <OpstartPartners rijen={partnerRijen.map((r) => ({ sleutel: r.sleutel, label: partnerKort(r.label) }))} per={per} />
          <section className="os-advisory" aria-labelledby="os-advisory">
            <Blaadjes kleur={BLAADJES.advisory} size={40} />
            <div>
              <h2 id="os-advisory">Verkoop, btw of hoe je je verhuur organiseert?</h2>
              <p>Daarvoor heb je geen vaste partner nodig. Stel die vragen gewoon in de hub, moroww advisory neemt ze op.</p>
            </div>
          </section>
          <div className="os-knoppen">
            <button type="submit" name="geen" value="1" className="os-zacht" formNoValidate>Ik heb geen vaste partners, laat de hub zoeken</button>
            <button type="submit" className="btn btn-primair">Ga verder</button>
          </div>
        </form>
      </div>
    );
  }

  // stap === 'klaar'
  const eigen = await haalEigenPartners(sb, user.id);
  const keuzes = [
    { sleutel: 'schoonmaak', label: 'Extra schoonmaak' },
    { sleutel: 'herstelling', label: 'Herstelling' },
    { sleutel: 'operationeel', label: 'Vraag voor advisory' },
    { sleutel: 'andere', label: 'Iets anders' },
  ];
  return (
    <div className="os-los os-los-breed">
      <div className="os-kop">
        <h1 className="os-groot">Je hub staat klaar, {voornaam}.</h1>
        <ul className="os-chips">
          {huizen.slice(0, 2).map((h) => <li key={h.id}>{vinkje}{h.naam}</li>)}
          {huizen.length > 2 ? <li>{vinkje}nog {huizen.length - 2} {huizen.length - 2 === 1 ? 'huis' : 'huizen'}</li> : null}
          {eigen.size ? <li>{vinkje}{eigen.size === 1 ? '1 vaste partner' : `${eigen.size} vaste partners`}</li> : null}
          <li className="os-chip-zacht">{eigen.size ? 'Voor de rest zoekt het netwerk' : 'Het netwerk zoekt voor je'}</li>
        </ul>
      </div>
      <form action={eersteVraag} className="hub-form os-vraag">
        <div className="os-kop">
          <h2>Probeer het meteen</h2>
          <p>Stel je eerste vraag. Binnen 2 uur een antwoord, ook als niemand kan.</p>
        </div>
        {fout ? <p className="hub-fout">{fout}</p> : null}
        <div className="veld">
          <label htmlFor="os-huis">Voor welk huis</label>
          <select id="os-huis" name="huis_id" defaultValue={huizen[0].id}>
            {huizen.map((h) => <option key={h.id} value={h.id}>{huisLabel(h)}</option>)}
          </select>
        </div>
        <div className="veld">
          <label htmlFor="os-wat">Wat moet er gebeuren?</label>
          <textarea id="os-wat" name="wat" rows={3} required placeholder="Bijvoorbeeld: een extra schoonmaak vrijdag. De volgende gasten komen om 16u." />
        </div>
        <fieldset className="os-keuzes os-keuzes-radio">
          <legend className="os-verborgen">Soort vraag</legend>
          {keuzes.map((k, i) => (
            <label key={k.sleutel}><input type="radio" name="soort" value={k.sleutel} defaultChecked={i === 0} /><span>{k.label}</span></label>
          ))}
        </fieldset>
        <div className="os-knoppen">
          <button type="submit" formAction={later} formNoValidate className="os-zacht">Later, open mijn hub</button>
          <button type="submit" className="btn btn-primair">Verstuur je vraag</button>
        </div>
      </form>
    </div>
  );
}
