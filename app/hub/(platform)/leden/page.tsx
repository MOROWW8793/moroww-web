import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { Sectie } from '@/components/merk/Shell';
import { hubSessie, hubBeheerClient, tekst, inOpstart } from '@/lib/hub/supabase';
import { duur, fotoLinks, soortLabel, statusNaam, wanneer, type Vraag } from '@/lib/hub/vragen';
import { meldBeheer } from '@/lib/hub/mail';
import type { Huis } from '@/lib/hub/huizen';
import { haalEigenPartners, partnerRijen, partnerKort } from '@/lib/hub/eigen-partners';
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


async function geefScore(formData: FormData) {
  'use server';
  const { sb, user } = await hubSessie();
  if (!user) redirect('/inloggen');
  const score = Number(tekst(formData.get('score'), 2));
  if (score >= 1 && score <= 5) await sb.from('hub_vragen').update({ score }).eq('id', tekst(formData.get('id'), 60)).eq('eigenaar', user.id);
  revalidatePath('/hub/leden');
  revalidatePath('/hub/leden/vragen');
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
  const loopt = vragen.filter((v) => v.status === 'binnen' || v.status === 'ingepland');
  const wacht = vragen.filter((v) => v.status === 'geregeld' && !v.score).slice(0, 3);
  const eerder = vragen.filter((v) => v.status === 'geregeld' && v.score).slice(0, 4);
  const [{ data: ptn }, { data: hzn }, eigen, { data: ups }] = await Promise.all([
    hubBeheerClient().from('hub_partners').select('id,naam').in('id', [...new Set(vragen.map((v) => v.partner_id).filter(Boolean))] as string[]),
    sb.from('hub_huizen').select('id,naam,gemeente').eq('profiel_id', user.id).order('naam'),
    haalEigenPartners(sb, user.id),
    wacht.length ? sb.from('hub_vraag_updates').select('vraag_id,foto').in('vraag_id', wacht.map((v) => v.id)).not('foto', 'is', null) : Promise.resolve({ data: [] }),
  ]);
  const partnerNaam = new Map(((ptn ?? []) as { id: string; naam: string }[]).map((p) => [p.id, p.naam]));
  const huizen = (hzn ?? []) as Pick<Huis, 'id' | 'naam' | 'gemeente'>[];
  const fotoPer = new Map(((ups ?? []) as { vraag_id: string; foto: string }[]).map((u) => [u.vraag_id, u.foto]));
  const fotos = await fotoLinks([...fotoPer.values()]);

  const maand = new Date().toISOString().slice(0, 7);
  const dezeMaand = vragen.filter((v) => v.geregeld_om?.slice(0, 7) === maand).length;
  const doorlooptijden = vragen.filter((v) => v.geregeld_om).map((v) => new Date(v.geregeld_om!).getTime() - new Date(v.created_at).getTime()).sort((a, b) => a - b);
  const mediaan = doorlooptijden.length ? doorlooptijden[Math.floor(doorlooptijden.length / 2)] : null;
  const zonderPartner = partnerRijen.filter((r) => !eigen.has(r.sleutel)).map((r) => partnerKort(r.label).toLowerCase());

  const voornaam = profiel.naam.split(' ')[0];
  const uur = Number(new Intl.DateTimeFormat('nl-BE', { hour: 'numeric', hour12: false, timeZone: 'Europe/Brussels' }).format(new Date()));
  const groet = uur < 12 ? 'Goeiemorgen' : uur < 18 ? 'Goeiemiddag' : 'Goeienavond';
  const stand = [
    loopt.length === 0 ? 'Er loopt niets.' : loopt.length === 1 ? 'Eén vraag loopt.' : `${loopt.length} vragen lopen.`,
    wacht.length === 1 ? 'Eén wacht op jou.' : wacht.length > 1 ? `${wacht.length} wachten op jou.` : '',
  ].filter(Boolean).join(' ');
  const vink = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7FA0C9" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;

  return (
    <div className="hb">
      <header className="hb-kopregel">
        <div className="hb-kop">
          <h1 className="hb-titel">{groet}, {voornaam}.</h1>
          <p>{stand}</p>
        </div>
        <Link href="/leden/vraag" className="btn btn-primair hb-nieuw">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
          Nieuwe vraag
        </Link>
      </header>

      {sp.welkom ? <p className="plat-ok">Je hub staat klaar. Stel je eerste vraag wanneer je iets nodig hebt.</p> : null}
      {sp.gesteld ? <p className="plat-ok">Je vraag is binnen. Je ziet hieronder hoe het loopt.</p> : null}

      <div className="hb-cijfers">
        <div><b>{loopt.length}</b><span>Lopen nu</span></div>
        <div><b>{dezeMaand}</b><span>Geregeld deze maand</span></div>
        <div><b>{mediaan !== null ? duur(mediaan) : '–'}</b><span>Van vraag tot geregeld</span></div>
      </div>

      <div className="hb-kolommen">
        <div className="hb-hoofd">
          {wacht.length ? (
            <section aria-labelledby="hb-wacht" className="hb-sectie">
              <h2 id="hb-wacht">Wacht op jou</h2>
              {wacht.map((v) => {
                const foto = fotoPer.get(v.id);
                const url = foto ? fotos.get(foto) : undefined;
                const door = v.partner_id ? partnerNaam.get(v.partner_id) : undefined;
                return (
                  <div key={v.id} className="hb-wacht">
                    <Link href={`/leden/vragen?vraag=${v.id}#vragen`} className="hb-foto" aria-label="Bekijk de vraag en de foto">
                      {url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={url} alt="" />
                      ) : <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></svg>}
                    </Link>
                    <div className="hb-wacht-tekst">
                      <strong>{soortLabel(v.soort)} · {v.huis}</strong>
                      <span>Geregeld {v.geregeld_om ? wanneer(v.geregeld_om) : ''}{door ? ` door ${door}` : ''}. Hoe ging het?</span>
                    </div>
                    <form action={geefScore} className="hb-sterren" aria-label="Geef een score">
                      <input type="hidden" name="id" value={v.id} />
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button key={n} type="submit" name="score" value={n} aria-label={`${n} op 5`}>
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F7BE97" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z" /></svg>
                        </button>
                      ))}
                    </form>
                  </div>
                );
              })}
            </section>
          ) : null}

          <section aria-labelledby="hb-loopt" className="hb-sectie">
            <h2 id="hb-loopt">Loopt nu</h2>
            {loopt.length ? loopt.map((v) => {
              const door = v.partner_id ? partnerNaam.get(v.partner_id) : undefined;
              const stap = v.status === 'ingepland' ? 2 : 1;
              return (
                <Link key={v.id} href={`/leden/vragen?vraag=${v.id}#vragen`} className="hb-loopt">
                  <div className="hb-loopt-kop">
                    <div>
                      <strong>{soortLabel(v.soort)} · {v.huis}</strong>
                      <span>{v.status === 'ingepland' ? `${door ?? 'Een partner'} komt ${v.ingepland_om ? wanneer(v.ingepland_om) : 'zo snel mogelijk'}.` : `We zoeken een partner in de buurt. Gevraagd ${wanneer(v.created_at)}.`}</span>
                    </div>
                    <span className={`hb-status${v.status === 'ingepland' ? ' blauw' : ''}`}>{statusNaam[v.status]}</span>
                  </div>
                  <div className="hb-stappen" aria-hidden>{[0, 1, 2, 3].map((i) => <span key={i} className={i < stap ? 'aan' : ''} />)}</div>
                </Link>
              );
            }) : (
              <div className="hb-leeg">
                <strong>{vragen.length ? 'Alles is geregeld.' : 'Nog geen vragen.'}</strong>
                <span>Heb je iets nodig in een van je huizen? <Link href="/leden/vraag">Vraag het moroww.</Link></span>
              </div>
            )}
          </section>

          {eerder.length ? (
            <section aria-labelledby="hb-eerder" className="hb-sectie">
              <div className="hb-sectie-kop"><h2 id="hb-eerder">Eerder geregeld</h2><Link href="/leden/vragen">Alle vragen</Link></div>
              <div className="hb-lijst">
                {eerder.map((v) => (
                  <Link key={v.id} href={`/leden/vragen?vraag=${v.id}#vragen`}>
                    <span className="hb-zacht">{new Intl.DateTimeFormat('nl-BE', { day: 'numeric', month: 'short', timeZone: 'Europe/Brussels' }).format(new Date(v.geregeld_om ?? v.created_at))}</span>
                    <span>{soortLabel(v.soort)}</span>
                    <span className="hb-zacht">{v.huis}</span>
                    <span className="hb-score">{v.score}/5</span>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <aside className="hb-zij">
          <section aria-labelledby="hb-huizen" className="hb-blok">
            <div className="hb-sectie-kop"><h2 id="hb-huizen">Je huizen</h2><Link href="/leden/huizen">Beheer</Link></div>
            {huizen.map((h) => {
              const n = loopt.filter((v) => v.huis_id === h.id).length;
              return (
                <div key={h.id} className="hb-huis">
                  <div><span>{h.naam}</span><span className="hb-zacht">{h.gemeente}{n ? ` · ${n} loopt` : ''}</span></div>
                  <Link href={`/leden/vraag?huis=${h.id}`} className="hb-pil">Vraag</Link>
                </div>
              );
            })}
            {!huizen.length ? <Link href="/leden/huizen?nieuw=1">Zet je eerste huis in de hub</Link> : null}
          </section>
          <section aria-labelledby="hb-partners" className="hb-blok">
            <h2 id="hb-partners">Je vaste partners</h2>
            <div className="hb-balk"><div><span style={{ width: `${(eigen.size / partnerRijen.length) * 100}%` }} /></div><span>{eigen.size} van {partnerRijen.length}</span></div>
            {zonderPartner.length ? <p className="hb-zacht">Voor {zonderPartner.length > 1 ? `${zonderPartner.slice(0, -1).join(', ')} en ${zonderPartner[zonderPartner.length - 1]}` : zonderPartner[0]} zoekt het netwerk.</p> : <p className="hb-zacht">{vink} Voor elk soort werk heb je een vaste partner.</p>}
            <Link href="/leden/mijn-partners">{zonderPartner.length ? 'Vul aan' : 'Bekijk'}</Link>
          </section>
          <section aria-labelledby="hb-advisory" className="hb-blok hb-advisory">
            <h2 id="hb-advisory">Verkoop, btw of je verhuur organiseren?</h2>
            <p className="hb-zacht">moroww advisory neemt die vragen op.</p>
            <Link href="/leden/vraag?soort=operationeel">Stel je vraag</Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
