import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { hubClient, hubSessie, tekst } from '@/lib/hub/supabase';
import { basisUrl, geldigEmail, veiligNaar } from '@/lib/hub/toegang';
import { MerkTeken } from '@/components/merk/Logo';
import { ToegangBeeld } from '@/components/hub/ToegangBeeld';
import { SITE_URL } from '@/lib/hub/adres';
import { site } from '@/lib/merk/site';
import { hubBetalenAan } from '@/lib/stripe';
import { TaalKeuze } from '@/components/hub/TaalKeuze';
import { eigenaarsPad } from '@/lib/eigenaars/taal';
import { hubPad } from '@/lib/hub/taal';
import { toegangTekst } from '@/lib/hub/tekst-toegang';
import { taalVanVerzoek } from '@/lib/eigenaars/verzoek';

// De begroeting volgt het uur in Brussel.
function groet(groeten: [string, string, string, string]) {
  const uur = Number(new Intl.DateTimeFormat('nl-BE', { hour: 'numeric', hour12: false, timeZone: 'Europe/Brussels' }).format(new Date()));
  return groeten[uur < 6 ? 0 : uur < 12 ? 1 : uur < 18 ? 2 : 3];
}

export async function generateMetadata(): Promise<Metadata> {
  return { title: toegangTekst(await taalVanVerzoek()).inloggen.metaTitel, robots: { index: false } };
}
export const dynamic = 'force-dynamic';

async function logIn(formData: FormData) {
  'use server';
  const email = tekst(formData.get('email'), 200).toLowerCase();
  const wachtwoord = String(formData.get('wachtwoord') ?? '');
  const naar = veiligNaar(tekst(formData.get('naar'), 100));
  const q = `naar=${encodeURIComponent(naar)}`;
  if (!geldigEmail(email) || !wachtwoord) redirect(`/inloggen?fout=gegevens&${q}`);
  const sb = await hubClient();
  const { error } = await sb.auth.signInWithPassword({ email, password: wachtwoord });
  if (error) {
    const code = (error as { code?: string }).code;
    if (code === 'email_not_confirmed') redirect(`/inloggen?fout=bevestig&${q}`);
    if (error.status === 429) redirect(`/inloggen?fout=teveel&${q}`);
    redirect(`/inloggen?fout=gegevens&${q}`);
  }
  redirect(naar);
}

async function stuurLink(formData: FormData) {
  'use server';
  const email = tekst(formData.get('email'), 200).toLowerCase();
  if (!geldigEmail(email)) redirect('/inloggen?link=1&fout=email');
  const sb = await hubClient();
  const { error } = await sb.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: false, emailRedirectTo: `${await basisUrl()}/auth/callback?naar=${encodeURIComponent('/leden/wachtwoord')}` },
  });
  // Ook als het adres onbekend is, zeggen we hetzelfde: zo verklappen we niet wie lid is.
  if (error && error.status === 429) redirect('/inloggen?link=1&fout=teveel');
  redirect('/inloggen?link=1&verstuurd=1');
}

export default async function Inloggen({ searchParams }: { searchParams: Promise<{ verstuurd?: string; fout?: string; naar?: string; link?: string }> }) {
  const sp = await searchParams;
  const l = await taalVanVerzoek();
  const t = toegangTekst(l).inloggen;
  const { user } = await hubSessie();
  if (user) redirect(veiligNaar(sp.naar || '/leden'));
  const naar = veiligNaar(sp.naar || '/leden');

  if (sp.link) {
    return (
      <section className="held" style={{ minHeight: '70vh' }}>
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 26, maxWidth: 640 }}>
          <span className="boven">{t.link.boven}</span>
          <h1 className="titel-1">{t.link.titel[0]} <i>{t.link.titel[1]}</i></h1>
          {sp.verstuurd ? (
            <p className="inleiding">{t.link.verstuurd}</p>
          ) : (
            <>
              <p className="inleiding">{t.link.uitleg}</p>
              <form action={stuurLink} className="hub-form">
                <label htmlFor="email">{t.link.email}</label>
                <input id="email" name="email" type="email" required autoComplete="email" />
                {sp.fout === 'email' ? <p className="hub-fout">{t.link.foutEmail}</p> : null}
                {sp.fout === 'teveel' ? <p className="hub-fout">{t.link.foutTeveel}</p> : null}
                <button type="submit" className="btn btn-primair">{t.link.knop}</button>
              </form>
            </>
          )}
          <p className="klein"><Link href="/inloggen">{t.link.terug}</Link></p>
        </div>
      </section>
    );
  }

  const fout = sp.fout && sp.fout in t.fouten ? t.fouten[sp.fout as keyof typeof t.fouten] : null;
  const tel = site.contact.telefoon;

  return (
    <div className="tg">
      <section className="tg-paneel" aria-labelledby="tg-titel">
        <Link href={hubPad(l, '/')} className="tg-logo" aria-label={t.logoAria}><MerkTeken merk="hub" op="donker" size={26} /></Link>

        <div className="tg-midden">
          <h1 id="tg-titel" className="tg-groet">{groet(t.groet)}.</h1>
          <p className="tg-uitleg">{t.uitleg}</p>

          <form action={logIn} className="tg-form">
            <input type="hidden" name="naar" value={naar} />
            <div className="tg-veld">
              <label htmlFor="email">{t.email}</label>
              <input id="email" name="email" type="email" required autoComplete="email" autoFocus aria-invalid={sp.fout === 'gegevens' || undefined} />
            </div>
            <div className="tg-veld">
              <div className="tg-veld-kop">
                <label htmlFor="wachtwoord">{t.wachtwoord}</label>
                <Link href="/inloggen?link=1">{t.vergeten}</Link>
              </div>
              <input id="wachtwoord" name="wachtwoord" type="password" required autoComplete="current-password" aria-invalid={sp.fout === 'gegevens' || undefined} />
            </div>
            {fout ? <p className="tg-fout" role="alert">{fout}</p> : null}
            <button type="submit" className="tg-knop">{t.knop}</button>
          </form>

          <p className="tg-nieuw">{t.nogGeenLid} <Link href="/aanmelden">{t.meldAan}</Link>. {hubBetalenAan() ? t.meteenIn : t.weBekijken}</p>
        </div>

        <footer className="tg-voet">
          <p>{t.bellen} <a href={`tel:${tel.replace(/\s/g, '')}`}>{tel}</a></p>
          <p><Link href={hubPad(l, '/')}>{t.watIs}</Link><a href={`${SITE_URL}${eigenaarsPad('privacy', l)}`}>Privacy</a></p>
          <TaalKeuze taal={l} pad="/inloggen" />
        </footer>
      </section>

      <ToegangBeeld taal={l} />
    </div>
  );
}
