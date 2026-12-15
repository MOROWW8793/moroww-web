import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { hubClient, hubBeheerClient, hubSessie, tekst } from '@/lib/hub/supabase';
import { basisUrl, geldigEmail, MIN_WACHTWOORD } from '@/lib/hub/toegang';
import { meldBeheer } from '@/lib/hub/mail';
import { AanmeldStappen } from '@/components/hub/AanmeldStappen';
import { AanvraagBinnen } from '@/components/hub/AanvraagBinnen';
import { activeerSessie, betaalLink, hubBetalenAan } from '@/lib/hub/lidmaatschap';
import { hubPad } from '@/lib/hub/taal';
import { toegangTekst } from '@/lib/hub/tekst-toegang';
import { taalVanVerzoek } from '@/lib/eigenaars/verzoek';

export async function generateMetadata(): Promise<Metadata> {
  return { title: toegangTekst(await taalVanVerzoek()).aanmelden.metaTitel, robots: { index: false } };
}
export const dynamic = 'force-dynamic';

async function meldAan(formData: FormData) {
  'use server';
  const email = tekst(formData.get('email'), 200).toLowerCase();
  const wachtwoord = String(formData.get('wachtwoord') ?? '');
  const naam = tekst(formData.get('naam'), 120);
  const soort = tekst(formData.get('soort'), 30) === 'property-manager' ? 'property-manager' : 'eigenaar';
  const telefoon = tekst(formData.get('telefoon'), 40) || null;
  const aantal = Number(tekst(formData.get('aantal'), 4));
  const huizen = Number.isInteger(aantal) && aantal > 0 ? String(aantal) : '';
  const streek = tekst(formData.get('streek'), 200);
  const huis = streek || null;
  const bericht = [huizen ? `aantal huizen: ${huizen}` : '', streek ? `streek: ${streek}` : ''].filter(Boolean).join('\n');

  if (!naam) redirect('/aanmelden?fout=naam');
  if (!geldigEmail(email)) redirect('/aanmelden?fout=email');
  if (wachtwoord.length < MIN_WACHTWOORD) redirect('/aanmelden?fout=kort');

  const sb = await hubClient();
  const { data, error } = await sb.auth.signUp({
    email,
    password: wachtwoord,
    options: { data: { naam }, emailRedirectTo: `${await basisUrl()}/auth/callback?naar=${encodeURIComponent('/leden')}` },
  });
  if (error) {
    const code = (error as { code?: string }).code;
    if (code === 'user_already_exists') redirect('/aanmelden?fout=bestaat');
    if (code === 'weak_password') redirect('/aanmelden?fout=zwak');
    if (error.status === 429) redirect('/aanmelden?fout=teveel');
    redirect('/aanmelden?fout=opslaan');
  }
  // Bestaat het adres al, dan geeft Supabase een gebruiker zonder identities terug.
  if (!data.user || (data.user.identities && data.user.identities.length === 0)) redirect('/aanmelden?fout=bestaat');

  const db = hubBeheerClient();
  await db.from('hub_profielen').upsert(
    {
      id: data.user.id,
      email,
      naam,
      soort,
      rol: 'lid',
      status: 'aangevraagd',
      huis,
      telefoon,
      bericht: bericht || null,
      huizen: Number(huizen) || 1,
    },
    { onConflict: 'id', ignoreDuplicates: true },
  );
  await meldBeheer(`nieuwe aanmelding · ${naam}`, [
    ['soort', soort],
    ['e-mail', email],
    ['aantal huizen', huizen],
    ['streek', streek],
    ['telefoon', telefoon ?? ''],
  ]);
  // Betalen staat aan: meteen door naar Stripe om de kaart te koppelen.
  if (hubBetalenAan()) {
    let link: string | null = null;
    try {
      link = await betaalLink({ id: data.user.id, email, huizen: Number(huizen) || 1, stripe_klant: null });
    } catch (e) {
      console.error('[hub/aanmelden] stripe', e);
    }
    if (link) redirect(link);
    // Stripe lukte niet: het account staat. In de hub staat de knop om te betalen.
    redirect(data.session ? '/leden?betalen=fout' : '/aanmelden?verstuurd=1');
  }
  if (data.session) redirect('/leden');
  redirect('/aanmelden?verstuurd=1');
}

export default async function Aanmelden({ searchParams }: { searchParams: Promise<{ fout?: string; verstuurd?: string; betaald?: string }> }) {
  const sp = await searchParams;
  const l = await taalVanVerzoek();
  const t = toegangTekst(l).aanmelden;
  const { user } = await hubSessie();

  // Terug uit Stripe. De webhook activeert ook; dit wacht er niet op.
  if (sp.betaald) {
    let ok = false;
    try {
      ok = await activeerSessie(sp.betaald);
    } catch (e) {
      console.error('[hub/aanmelden] sessie nakijken', e);
    }
    if (user) redirect(ok ? '/leden' : '/leden?betalen=fout');
    return (
      <AanvraagBinnen
        taal={l}
        titel={ok ? t.gelukt : t.betalingBinnen}
        inleiding={ok ? t.geluktTekst : t.betalingTekst}
        stappen={t.naBetalen}
        voet={<Link href="/inloggen" className="btn btn-primair">{t.inloggen}</Link>}
      />
    );
  }
  if (user) redirect('/leden');

  if (sp.verstuurd) {
    return (
      <AanvraagBinnen
        taal={l}
        titel={t.bedankt}
        inleiding={t.bedanktTekst}
        voet={<Link href={hubPad(l, '/')} className="btn btn-lijn">{toegangTekst(l).naarHub}</Link>}
      />
    );
  }

  const fout = sp.fout === 'kort' ? t.kort(MIN_WACHTWOORD) : sp.fout && sp.fout in t.fouten ? t.fouten[sp.fout as keyof typeof t.fouten] : undefined;
  return <AanmeldStappen taal={l} actie={meldAan} fout={fout} startOp={sp.fout === 'naam' ? 2 : 1} minWachtwoord={MIN_WACHTWOORD} betalen={hubBetalenAan()} />;
}
