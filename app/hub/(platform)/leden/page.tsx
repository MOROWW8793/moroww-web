import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { Sectie } from '@/components/merk/Shell';
import { hubSessie, hubBeheerClient, tekst, brusselNaarISO, inOpstart } from '@/lib/hub/supabase';
import { soorten, berichten, duur, fotoLinks, type Vraag, type VraagUpdate } from '@/lib/hub/vragen';
import { VragenOverzicht } from '@/components/hub/VragenOverzicht';
import { meldBeheer } from '@/lib/hub/mail';
import { site } from '@/lib/merk/site';
import { huisLabel, type Huis } from '@/lib/hub/huizen';
import Link from 'next/link';
import { AanvraagBinnen } from '@/components/hub/AanvraagBinnen';
import { Stappenbalk } from '@/components/hub/Stappenbalk';
import { betaalLink, hubBetalenAan } from '@/lib/hub/lidmaatschap';

export const metadata: Metadata = { title: 'Ledenzone', robots: { index: false } };
export const dynamic = 'force-dynamic';

async function vraagAan(formData: FormData) {
  'use server';
  const { sb, user, profiel } = await hubSessie();
  if (!user || profiel) redirect('/leden');
  const soort = tekst(formData.get('soort'), 30);
  const geldig = ['eigenaar', 'property-manager', 'partner'].includes(soort) ? soort : 'eigenaar';
  const rij = {
    id: user.id,
    email: user.email ?? '',
    naam: tekst(formData.get('naam'), 120),
    soort: geldig,
    rol: geldig === 'partner' ? 'partner' : 'lid',
    status: 'aangevraagd',
    huis: tekst(formData.get('huis'), 200) || null,
    bedrijf: tekst(formData.get('bedrijf'), 200) || null,
    telefoon: tekst(formData.get('telefoon'), 40) || null,
    bericht: tekst(formData.get('bericht'), 2000) || null,
  };
  if (!rij.naam) redirect('/leden?fout=naam');
  const { error } = await sb.from('hub_profielen').insert(rij);
  if (error) redirect('/leden?fout=opslaan');
  await meldBeheer(`nieuwe aanvraag · ${rij.naam}`, [
    ['soort', geldig],
    ['e-mail', rij.email],
    ['huis', rij.huis ?? ''],
    ['bedrijf', rij.bedrijf ?? ''],
    ['telefoon', rij.telefoon ?? ''],
    ['bericht', rij.bericht ?? ''],
  ]);
  redirect('/leden');
}


async function stelVraag(formData: FormData) {
  'use server';
  const { sb, user, profiel } = await hubSessie();
  if (!user || profiel?.status !== 'actief') redirect('/leden');
  const soort = tekst(formData.get('soort'), 30);
  const wat = tekst(formData.get('wat'), 2000);
  // Met huizen in de hub kiest het lid er één; de naam gaat mee als tekst in de vraag.
  const huisId = tekst(formData.get('huis_id'), 60) || null;
  const { data: gekozen } = huisId ? await sb.from('hub_huizen').select('id,naam,gemeente').eq('id', huisId).eq('profiel_id', user.id).maybeSingle() : { data: null };
  if (huisId && !gekozen) redirect('/leden?fout=vraag#vraag');
  const huis = gekozen ? huisLabel(gekozen) : tekst(formData.get('huis'), 200) || profiel.huis || 'mijn huis';
  const tegen = brusselNaarISO(tekst(formData.get('tegen'), 20));
  if (!wat) redirect('/leden?fout=vraag#vraag');
  const { data, error } = await sb
    .from('hub_vragen')
    .insert({ eigenaar: user.id, eigenaar_naam: profiel.naam, huis, huis_id: gekozen?.id ?? null, soort: soorten.some((x) => x.sleutel === soort) ? soort : 'andere', wat, tegen, kanaal: 'hub', status: 'binnen' })
    .select('id')
    .single();
  if (error || !data) redirect('/leden?fout=vraag#vraag');
  await hubBeheerClient().from('hub_vraag_updates').insert({ vraag_id: data.id, wie: 'moroww', tekst: berichten.binnen });
  await meldBeheer(`nieuwe vraag · ${huis}`, [['van', profiel.naam], ['wat', wat], ['klaar tegen', tegen ?? 'geen deadline']]);
  revalidatePath('/hub/leden');
  redirect('/leden?gesteld=1#vragen');
}

async function geefScore(formData: FormData) {
  'use server';
  const { sb, user } = await hubSessie();
  if (!user) redirect('/inloggen');
  const score = Number(tekst(formData.get('score'), 2));
  if (score >= 1 && score <= 5) await sb.from('hub_vragen').update({ score }).eq('id', tekst(formData.get('id'), 60)).eq('eigenaar', user.id);
  revalidatePath('/hub/leden');
}

// Een lid zonder actief lidmaatschap koppelt hier zijn kaart in Stripe.
async function betaal() {
  'use server';
  const { user, profiel } = await hubSessie();
  if (!user || !profiel || profiel.rol !== 'lid' || profiel.status !== 'aangevraagd') redirect('/leden');
  let link: string | null = null;
  try {
    link = await betaalLink(profiel);
  } catch (e) {
    console.error('[hub/leden] stripe', e);
  }
  redirect(link ?? '/leden?betalen=fout');
}

export default async function Leden({ searchParams }: { searchParams: Promise<{ fout?: string; gesteld?: string; huis?: string; toon?: string; vraag?: string; huizen?: string; betalen?: string; welkom?: string }> }) {
  const sp = await searchParams;
  const { sb, user, profiel, beheerder } = await hubSessie();
  if (!user) redirect('/inloggen?naar=/leden');

  if (!profiel) {
    return (
      <>
        <section className="held">
          <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 22, maxWidth: 760 }}>
            <span className="boven">moroww hub · aanvraag</span>
            <h1 className="titel-1">Nog even <i>voorstellen.</i></h1>
            <p className="inleiding">Je bent ingelogd als {user.email}. Vertel ons wie je bent; we kijken je aanvraag na en laten je weten wanneer je toegang hebt.</p>
          </div>
        </section>
        <Sectie>
          <form action={vraagAan} className="hub-form" style={{ maxWidth: 720 }}>
            <div className="rij-velden">
              <div className="veld"><label htmlFor="naam">Naam</label><input id="naam" name="naam" required autoComplete="name" /></div>
              <div className="veld">
                <label htmlFor="soort">Ik ben</label>
                <select id="soort" name="soort" defaultValue="eigenaar">
                  <option value="eigenaar">Eigenaar of host</option>
                  <option value="property-manager">Property manager</option>
                  <option value="partner">Een merk of vakman</option>
                </select>
              </div>
            </div>
            <div className="rij-velden">
              <div className="veld"><label htmlFor="huis">Je huis of je portefeuille</label><input id="huis" name="huis" placeholder="naam en gemeente" /></div>
              <div className="veld"><label htmlFor="bedrijf">Bedrijf</label><input id="bedrijf" name="bedrijf" /></div>
            </div>
            <div className="veld"><label htmlFor="telefoon">Telefoon</label><input id="telefoon" name="telefoon" type="tel" autoComplete="tel" /></div>
            <div className="veld"><label htmlFor="bericht">Waarom de hub?</label><textarea id="bericht" name="bericht" /></div>
            {sp.fout === 'naam' ? <p className="hub-fout">Vul je naam in.</p> : null}
            {sp.fout === 'opslaan' ? <p className="hub-fout">Opslaan lukte niet. Probeer het opnieuw, of mail ons.</p> : null}
            <button type="submit" className="btn btn-primair">Verstuur mijn aanvraag</button>
          </form>
        </Sectie>
      </>
    );
  }

  if (profiel.status !== 'actief') {
    const geweigerd = profiel.status === 'geweigerd';
    if (profiel.rol === 'partner' && !geweigerd) redirect('/partner');
    const voornaam = profiel.naam.split(' ')[0];
    const uit = <form action="/uitloggen" method="post"><button type="submit" className="btn btn-lijn">Uitloggen</button></form>;
    if (geweigerd) {
      return (
        <div className="aanmeld">
          <div className="aanmeld-kaart">
            <h1 className="aanmeld-titel">Nog niet.</h1>
            <p className="klein">We kunnen je aanvraag nu niet goedkeuren. Wil je weten waarom, of is er iets veranderd? Mail ons op info@moroww.com.</p>
            {uit}
          </div>
        </div>
      );
    }
    if (hubBetalenAan()) {
      return (
        <div className="aanmeld">
          <Stappenbalk nu={3} />
          <div className="aanmeld-kaart">
            <h1 className="aanmeld-titel">Nog één stap, {voornaam}.</h1>
            <p className="klein">Koppel je kaart en je zit er meteen in. Je betaalt per huis, per maand. Stripe schrijft het elke maand van je kaart af.</p>
            {sp.betalen === 'gestopt' ? <p className="hub-fout">Je hebt het betalen niet afgerond. Je account staat klaar, je kan zo verder.</p> : null}
            {sp.betalen === 'fout' ? <p className="hub-fout">Betalen openen lukte niet. Probeer het opnieuw, of mail ons op info@moroww.com.</p> : null}
            <form action={betaal}><button type="submit" className="btn btn-primair">Koppel je kaart</button></form>
            {uit}
          </div>
        </div>
      );
    }
    return <AanvraagBinnen titel={<>Bedankt, {voornaam}. Je aanvraag is binnen.</>} inleiding="Je hoort van ons binnen enkele werkdagen. Je hoeft nu niets te doen." voet={uit} />;
  }

  // Een partner hoort in zijn portaal, niet in de ledenzone.
  if (profiel.rol === 'partner') redirect('/partner');
  // Eerst de opstart afronden, dan pas de hub.
  if (inOpstart(profiel, beheerder)) redirect('/leden/start');

  const { data: rijen } = await sb.from('hub_vragen').select('*').eq('eigenaar', user.id).order('created_at', { ascending: false }).limit(500);
  const vragen = (rijen ?? []) as Vraag[];
  const ids = vragen.map((v) => v.id);
  const db = hubBeheerClient();
  const [{ data: ups }, { data: ptn }, { data: hzn }, { count: eigen }] = await Promise.all([
    ids.length ? sb.from('hub_vraag_updates').select('*').in('vraag_id', ids).order('created_at') : Promise.resolve({ data: [] }),
    db.from('hub_partners').select('id,naam').in('id', [...new Set(vragen.map((v) => v.partner_id).filter(Boolean))] as string[]),
    sb.from('hub_huizen').select('id,naam,gemeente').eq('profiel_id', user.id).order('naam'),
    sb.from('hub_eigen_partners').select('id', { count: 'exact', head: true }).eq('profiel_id', user.id),
  ]);
  const huizen = (hzn ?? []) as Pick<Huis, 'id' | 'naam' | 'gemeente'>[];
  const updates = (ups ?? []) as VraagUpdate[];
  const partnerNaam = new Map(((ptn ?? []) as { id: string; naam: string }[]).map((p) => [p.id, p.naam]));
  const fotos = await fotoLinks([...vragen.map((v) => v.foto), ...updates.map((u) => u.foto)]);
  const loopt = vragen.filter((v) => v.status === 'binnen' || v.status === 'ingepland');
  const doorlooptijden = vragen.filter((v) => v.geregeld_om).map((v) => new Date(v.geregeld_om!).getTime() - new Date(v.created_at).getTime()).sort((a, b) => a - b);
  const mediaan = doorlooptijden.length ? doorlooptijden[Math.floor(doorlooptijden.length / 2)] : null;

  // Opstarten: huizen en vaste partners. Zolang dat niet rond is, staat het bovenaan.
  const over = (await cookies()).get('hub_start_over')?.value === '1';
  const start: { titel: string; tekst: string; href: string; knop: string; klaar: boolean }[] = [
    { titel: 'Zet je huizen in de hub', tekst: 'Adres, toegang en bedden. Eén keer invullen.', href: '/leden/huizen', knop: 'Huis toevoegen', klaar: huizen.length > 0 },
    { titel: 'Geef je vaste partners door', tekst: 'Zij krijgen je vraag eerst. Heb je er geen, dan zoekt de hub.', href: '/leden/mijn-partners', knop: 'Partners kiezen', klaar: (eigen ?? 0) > 0 || over },
  ];
  const gedaan = start.filter((x) => x.klaar).length;
  const opstarten = gedaan < start.length;

  const voornaam = profiel.naam.split(' ')[0];
  const uur = Number(new Intl.DateTimeFormat('nl-BE', { hour: 'numeric', hour12: false, timeZone: 'Europe/Brussels' }).format(new Date()));
  const groet = uur < 12 ? 'Goeiemorgen' : uur < 18 ? 'Goeiemiddag' : 'Goeienavond';

  return (
    <>
      <header className="plat-kop">
        <div>
          <span className="boven">{profiel.huis || 'je overzicht'}</span>
          <h1 className="titel-1 plat-titel">{opstarten ? 'Welkom' : groet}, <i>{voornaam}.</i></h1>
        </div>
        <div className="hub-cijfers">
          <div><b>{loopt.length}</b><span>Lopen nu</span></div>
          <div><b>{vragen.filter((v) => v.status === 'geregeld').length}</b><span>Geregeld</span></div>
          {mediaan !== null ? <div><b>{duur(mediaan)}</b><span>Van vraag tot geregeld</span></div> : null}
          <a href="#vraag" className="hub-knopklein primair plat-nieuw">Nieuwe vraag</a>
        </div>
      </header>

      {sp.welkom ? <p className="plat-ok">Je hub staat klaar. Stel hieronder je eerste vraag.</p> : null}

      {opstarten ? (
        <section className="opstart" aria-labelledby="opstart-titel">
          <div className="opstart-kop">
            <h2 id="opstart-titel">Opstarten</h2>
            <span>{gedaan} van {start.length} klaar</span>
          </div>
          <div className="opstart-balk"><span style={{ width: `${(gedaan / start.length) * 100}%` }} /></div>
          <ol>
            {start.map((x, i) => (
              <li key={x.href} className={x.klaar ? 'klaar' : ''}>
                <span className="opstart-nr" aria-hidden>{x.klaar ? '✓' : i + 1}</span>
                <div><strong>{x.titel}</strong><p>{x.tekst}</p></div>
                {x.klaar ? <span className="hub-label s-ok">Klaar</span> : <Link href={x.href} className="hub-knopklein">{x.knop}</Link>}
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <div className="plat-blok">
        {sp.gesteld ? <p className="plat-ok" style={{ margin: 0 }}>Je vraag is binnen. Je ziet hieronder hoe het loopt.</p> : null}
        <VragenOverzicht
          vragen={vragen}
          huizen={huizen}
          updates={updates}
          partnerNaam={partnerNaam}
          fotos={fotos}
          scoreActie={geefScore}
          filter={{ huis: sp.huis, toon: sp.toon, vraag: sp.vraag, huizen: sp.huizen }}
        />
        <section id="vraag" className="plat-paneel plat-vraag" aria-labelledby="vraag-titel">
          <h2 id="vraag-titel" className="plat-paneel-titel">Vraag het <i>moroww.</i></h2>
          <p className="klein">Wij kiezen de partner die het snelst kan en volgen op tot het klaar is. Je ziet het met een foto.</p>
          <form action={stelVraag} className="hub-form">
            <fieldset className="hub-chips">
              <legend className="klein" style={{ marginBottom: 10 }}>Wat moet er gebeuren</legend>
              {soorten.map((s, i) => (
                <label key={s.sleutel}>
                  <input type="radio" name="soort" value={s.sleutel} defaultChecked={i === 0} />
                  <span>{s.label}</span>
                </label>
              ))}
            </fieldset>
            {huizen.length ? (
              <div className="veld">
                <label htmlFor="huis_id">Voor welk huis</label>
                <select id="huis_id" name="huis_id" required defaultValue={huizen[0].id}>
                  {huizen.map((h) => <option key={h.id} value={h.id}>{huisLabel(h)}</option>)}
                </select>
              </div>
            ) : (
              <>
                <div className="veld"><label htmlFor="huis">Voor welk huis</label><input id="huis" name="huis" defaultValue={profiel.huis ?? ''} required /></div>
                <p className="klein" style={{ margin: 0 }}><Link href="/leden/huizen">Zet je huizen in de hub</Link>, dan hoef je adres en toegang maar één keer te geven.</p>
              </>
            )}
            <div className="veld"><label htmlFor="tegen">Klaar tegen</label><input id="tegen" name="tegen" type="datetime-local" /></div>
            <div className="veld"><label htmlFor="wat">Je vraag</label><textarea id="wat" name="wat" required placeholder="Kunnen de ramen gepoetst zijn tegen 19 uur? Er komen gasten." /></div>
            {sp.fout === 'vraag' ? <p className="hub-fout">Je vraag kon niet bewaard worden. Probeer het opnieuw, of bel ons.</p> : null}
            <button type="submit" className="btn btn-primair">Vraag het moroww</button>
          </form>
          <p className="klein">Liever bellen of een bericht sturen? <a href={`tel:${site.contact.telefoon.replace(/\s/g, '')}`}>{site.contact.telefoon}</a></p>
        </section>
      </div>
    </>
  );
}
