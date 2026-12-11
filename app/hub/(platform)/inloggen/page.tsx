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

// De begroeting volgt het uur in Brussel.
function groet() {
  const uur = Number(new Intl.DateTimeFormat('nl-BE', { hour: 'numeric', hour12: false, timeZone: 'Europe/Brussels' }).format(new Date()));
  if (uur < 6) return 'Goeienacht';
  if (uur < 12) return 'Goeiemorgen';
  if (uur < 18) return 'Goeiemiddag';
  return 'Goeienavond';
}

export const metadata: Metadata = { title: 'Inloggen', robots: { index: false } };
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
  const { user } = await hubSessie();
  if (user) redirect(veiligNaar(sp.naar || '/leden'));
  const naar = veiligNaar(sp.naar || '/leden');

  if (sp.link) {
    return (
      <section className="held" style={{ minHeight: '70vh' }}>
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 26, maxWidth: 640 }}>
          <span className="boven">moroww hub · wachtwoord</span>
          <h1 className="titel-1">Een link <i>per mail.</i></h1>
          {sp.verstuurd ? (
            <p className="inleiding">Is dat adres bij ons gekend, dan staat er nu een link in je mailbox. Hij werkt één keer en een uur lang. Daarna kies je een nieuw wachtwoord.</p>
          ) : (
            <>
              <p className="inleiding">Wachtwoord vergeten, of nog nooit een gekozen? Vul je e-mailadres in. Je krijgt een link, en daarna kies je een wachtwoord.</p>
              <form action={stuurLink} className="hub-form">
                <label htmlFor="email">E-mail</label>
                <input id="email" name="email" type="email" required autoComplete="email" />
                {sp.fout === 'email' ? <p className="hub-fout">Dat e-mailadres klopt niet.</p> : null}
                {sp.fout === 'teveel' ? <p className="hub-fout">Er zijn op korte tijd te veel links aangevraagd. Probeer het binnen een uur opnieuw.</p> : null}
                <button type="submit" className="btn btn-primair">Stuur me een link</button>
              </form>
            </>
          )}
          <p className="klein"><Link href="/inloggen">Terug naar inloggen</Link></p>
        </div>
      </section>
    );
  }

  const fout =
    sp.fout === 'gegevens' ? 'Dat e-mailadres en wachtwoord passen niet bij elkaar.'
    : sp.fout === 'bevestig' ? 'Bevestig eerst je e-mailadres, met de link die we je stuurden.'
    : sp.fout === 'teveel' ? 'Te veel pogingen op korte tijd. Wacht even en probeer het opnieuw.'
    : sp.fout === 'link' ? 'Die link werkt niet meer. Was je adres al bevestigd, log dan gewoon in. Anders vraag je hieronder een nieuwe link.'
    : null;
  const tel = site.contact.telefoon;

  return (
    <div className="tg">
      <section className="tg-paneel" aria-labelledby="tg-titel">
        <Link href="/" className="tg-logo" aria-label="moroww hub, naar de website"><MerkTeken merk="hub" op="donker" size={26} /></Link>

        <div className="tg-midden">
          <h1 id="tg-titel" className="tg-groet">{groet()}.</h1>
          <p className="tg-uitleg">Log in om je huizen, je vragen en je partners op te volgen.</p>

          <form action={logIn} className="tg-form">
            <input type="hidden" name="naar" value={naar} />
            <div className="tg-veld">
              <label htmlFor="email">E-mailadres</label>
              <input id="email" name="email" type="email" required autoComplete="email" autoFocus aria-invalid={sp.fout === 'gegevens' || undefined} />
            </div>
            <div className="tg-veld">
              <div className="tg-veld-kop">
                <label htmlFor="wachtwoord">Wachtwoord</label>
                <Link href="/inloggen?link=1">Vergeten?</Link>
              </div>
              <input id="wachtwoord" name="wachtwoord" type="password" required autoComplete="current-password" aria-invalid={sp.fout === 'gegevens' || undefined} />
            </div>
            {fout ? <p className="tg-fout" role="alert">{fout}</p> : null}
            <button type="submit" className="tg-knop">Inloggen</button>
          </form>

          <p className="tg-nieuw">Nog geen lid? <Link href="/aanmelden">Meld je aan</Link>. {hubBetalenAan() ? 'Je zit er meteen in.' : 'We bekijken je aanvraag en mailen je zodra je erin kan.'}</p>
        </div>

        <footer className="tg-voet">
          <p>Liever even bellen? Noam neemt op: <a href={`tel:${tel.replace(/\s/g, '')}`}>{tel}</a></p>
          <p><Link href="/">Wat is moroww hub</Link><a href={`${SITE_URL}/privacy`}>Privacy</a></p>
        </footer>
      </section>

      <ToegangBeeld />
    </div>
  );
}
