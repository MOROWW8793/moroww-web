import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { hubClient, hubBeheerClient, hubSessie, tekst } from '@/lib/hub/supabase';
import { basisUrl, geldigEmail, MIN_WACHTWOORD } from '@/lib/hub/toegang';
import { meldBeheer } from '@/lib/hub/mail';
import { TaalKeuze } from '@/components/hub/TaalKeuze';
import { hubPad } from '@/lib/hub/taal';
import { toegangTekst } from '@/lib/hub/tekst-toegang';
import { taalVanVerzoek } from '@/lib/eigenaars/verzoek';

export async function generateMetadata(): Promise<Metadata> {
  return { title: toegangTekst(await taalVanVerzoek()).merk.metaTitel, robots: { index: false } };
}
export const dynamic = 'force-dynamic';

// De waarde blijft Nederlands (zo staat ze in de databank); het label volgt de taal.
const plekken = ['in de badkamer', 'in de keuken', 'in de living', 'in de slaapkamer', 'aan de voordeur', 'buiten', 'ergens anders'];

async function meldMerkAan(formData: FormData) {
  'use server';
  const email = tekst(formData.get('email'), 200).toLowerCase();
  const wachtwoord = String(formData.get('wachtwoord') ?? '');
  const naam = tekst(formData.get('naam'), 120);
  const merk = tekst(formData.get('merk'), 120);
  const wat = tekst(formData.get('wat'), 300);
  const plekIn = tekst(formData.get('plek'), 80);
  const plek = plekken.includes(plekIn) ? plekIn : null;
  const url = tekst(formData.get('url'), 300) || null;
  const voordeel = tekst(formData.get('voordeel'), 300) || null;
  const telefoon = tekst(formData.get('telefoon'), 40) || null;
  const bericht = tekst(formData.get('bericht'), 2000) || null;

  if (!naam || !merk || !wat) redirect('/merk-aanmelden?fout=leeg');
  if (!geldigEmail(email)) redirect('/merk-aanmelden?fout=email');
  if (wachtwoord.length < MIN_WACHTWOORD) redirect('/merk-aanmelden?fout=kort');
  if (wachtwoord !== String(formData.get('herhaal') ?? '')) redirect('/merk-aanmelden?fout=anders');

  const sb = await hubClient();
  const { data, error } = await sb.auth.signUp({
    email,
    password: wachtwoord,
    options: { data: { naam }, emailRedirectTo: `${await basisUrl()}/auth/callback?naar=${encodeURIComponent('/partner')}` },
  });
  if (error) {
    const code = (error as { code?: string }).code;
    if (code === 'user_already_exists') redirect('/merk-aanmelden?fout=bestaat');
    if (code === 'weak_password') redirect('/merk-aanmelden?fout=zwak');
    if (error.status === 429) redirect('/merk-aanmelden?fout=teveel');
    redirect('/merk-aanmelden?fout=opslaan');
  }
  // Bestaat het adres al, dan geeft Supabase een gebruiker zonder identities terug.
  if (!data.user || (data.user.identities && data.user.identities.length === 0)) redirect('/merk-aanmelden?fout=bestaat');

  // Vóór de bevestiging van het e-mailadres is er nog geen sessie: profiel en
  // fiche gaan daarom via de service role, altijd als aanvraag en als concept.
  const db = hubBeheerClient();
  await db.from('hub_profielen').upsert(
    { id: data.user.id, email, naam, soort: 'partner', rol: 'partner', status: 'aangevraagd', bedrijf: merk, telefoon, bericht },
    { onConflict: 'id', ignoreDuplicates: true },
  );
  const { error: ficheFout } = await db.from('hub_partners').insert({
    eigenaar: data.user.id,
    naam: merk,
    categorie: 'huis',
    soort: 'merk',
    wat,
    plek,
    voordeel,
    url,
    contact: email,
    status: 'concept',
  });
  await meldBeheer(`nieuw merk · ${merk}`, [
    ['contact', naam],
    ['e-mail', email],
    ['telefoon', telefoon ?? ''],
    ['wat', wat],
    ['waar in het huis', plek ?? ''],
    ['voordeel voor eigenaars', voordeel ?? ''],
    ['website', url ?? ''],
    ['bericht', bericht ?? ''],
    ...(ficheFout ? ([['let op', `fiche niet bewaard: ${ficheFout.message}`]] as [string, string][]) : []),
  ]);
  if (data.session) redirect('/partner');
  redirect('/merk-aanmelden?verstuurd=1');
}

export default async function MerkAanmelden({ searchParams }: { searchParams: Promise<{ fout?: string; verstuurd?: string }> }) {
  const sp = await searchParams;
  const l = await taalVanVerzoek();
  const t = toegangTekst(l).merk;
  const fout = sp.fout === 'kort' ? t.kort(MIN_WACHTWOORD) : sp.fout && sp.fout in t.fouten ? t.fouten[sp.fout as keyof typeof t.fouten] : null;
  const { user } = await hubSessie();
  if (user) redirect('/leden');

  if (sp.verstuurd) {
    return (
      <section className="held" style={{ minHeight: '70vh' }}>
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 22, maxWidth: 680 }}>
          <span className="boven">{t.boven}</span>
          <h1 className="titel-1">{t.mailTitel[0]} <i>{t.mailTitel[1]}</i></h1>
          <p className="inleiding">{t.mailTekst}</p>
          <p className="klein"><Link href={hubPad(l, '/')} style={{ color: '#C9D8E8' }}>{toegangTekst(l).naarHub}</Link></p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="held" style={{ paddingBottom: 48 }}>
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <span className="boven">{t.boven}</span>
          <h1 className="titel-1">{t.titel[0]} <i>{t.titel[1]}</i></h1>
          <p className="inleiding">{t.inleiding}</p>
        </div>
      </section>
      <section className="plat-los-vlak">
        <div className="wrap">
          <form action={meldMerkAan} className="hub-form" style={{ maxWidth: 720 }}>
            <div className="rij-velden">
              <div className="veld"><label htmlFor="merk">{t.merk}</label><input id="merk" name="merk" required autoComplete="organization" /></div>
              <div className="veld"><label htmlFor="naam">{t.naam}</label><input id="naam" name="naam" required autoComplete="name" /></div>
            </div>
            <div className="rij-velden">
              <div className="veld"><label htmlFor="email">{t.email}</label><input id="email" name="email" type="email" required autoComplete="email" /></div>
              <div className="veld"><label htmlFor="telefoon">{t.telefoon}</label><input id="telefoon" name="telefoon" type="tel" autoComplete="tel" /></div>
            </div>
            <div className="rij-velden">
              <div className="veld"><label htmlFor="wachtwoord">{t.wachtwoord}</label><input id="wachtwoord" name="wachtwoord" type="password" required minLength={MIN_WACHTWOORD} autoComplete="new-password" /></div>
              <div className="veld"><label htmlFor="herhaal">{t.herhaal}</label><input id="herhaal" name="herhaal" type="password" required minLength={MIN_WACHTWOORD} autoComplete="new-password" /></div>
            </div>
            <p className="klein" style={{ margin: 0 }}>{t.minstens(MIN_WACHTWOORD)}</p>
            <div className="veld"><label htmlFor="wat">{t.wat}</label><input id="wat" name="wat" required maxLength={300} /></div>
            <div className="rij-velden">
              <div className="veld">
                <label htmlFor="plek">{t.plek}</label>
                <select id="plek" name="plek" defaultValue={plekken[0]}>
                  {plekken.map((p) => <option key={p} value={p}>{t.plekken[p] ?? p}</option>)}
                </select>
              </div>
              <div className="veld"><label htmlFor="url">{t.website}</label><input id="url" name="url" type="url" placeholder="https://" /></div>
            </div>
            <div className="veld"><label htmlFor="voordeel">{t.voordeel}</label><input id="voordeel" name="voordeel" maxLength={300} /></div>
            <div className="veld"><label htmlFor="bericht">{t.bericht}</label><textarea id="bericht" name="bericht" /></div>
            {fout ? <p className="hub-fout">{fout}</p> : null}
            <button type="submit" className="btn btn-primair">{t.knop}</button>
            <p className="klein">{t.alAccount} <Link href="/inloggen?naar=/partner">{t.logIn}</Link> · {t.vakman} <Link href={hubPad(l, '/partner-worden#aanmelden')}>{t.vertel}</Link></p>
            <TaalKeuze taal={l} pad="/merk-aanmelden" />
          </form>
        </div>
      </section>
    </>
  );
}
