import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { eisLid } from '@/lib/hub/supabase';
import { soortLabel, wanneer, type Vraag } from '@/lib/hub/vragen';

export const metadata: Metadata = { title: 'Je vraag is binnen', robots: { index: false } };
export const dynamic = 'force-dynamic';

const ADVISORY = ['verkoop', 'btw', 'operationeel'];

export default async function VraagVerstuurd({ searchParams }: { searchParams: Promise<{ v?: string }> }) {
  const sp = await searchParams;
  const { sb, user } = await eisLid('/leden/vraag');
  if (!sp.v) redirect('/leden');
  const { data } = await sb.from('hub_vragen').select('*').eq('id', sp.v).eq('eigenaar', user.id).maybeSingle();
  if (!data) redirect('/leden');
  const v = data as Vraag;
  const { data: eigen } = await sb.from('hub_eigen_partners').select('naam').eq('profiel_id', user.id).eq('soort', v.soort).maybeSingle();
  const advisory = ADVISORY.includes(v.soort);
  const eerst = advisory
    ? { titel: 'Bij moroww advisory', tekst: 'Een adviseur van moroww neemt je vraag op.' }
    : eigen
      ? { titel: `Bij ${eigen.naam}`, tekst: 'Je vaste partner. Kan die niet, dan zoekt de hub verder.' }
      : { titel: 'We zoeken een partner', tekst: 'De hub zoekt wie in de buurt het snelst kan.' };
  const om = new Intl.DateTimeFormat('nl-BE', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Brussels' }).format(new Date(v.created_at)).replace(':', 'u');
  const stappen = [
    { titel: 'Je vraag komt binnen', tekst: 'Nu', aan: true },
    { titel: eerst.titel, tekst: eerst.tekst, aan: false, volgend: true },
    { titel: 'Ingepland', tekst: 'Je ziet wie komt en wanneer.', aan: false },
    { titel: 'Geregeld, met foto', tekst: 'Je ziet het resultaat en zegt hoe het ging.', aan: false },
  ];

  return (
    <div className="hb-los">
      <span className="hb-badge">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7FA0C9" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        Verstuurd om {om}
      </span>
      <div className="hb-kop">
        <h1 className="hb-titel hb-groot">Je vraag is binnen.</h1>
        <p>{soortLabel(v.soort)} in {v.huis}{v.tegen ? `, klaar tegen ${wanneer(v.tegen)}` : ''}. Je krijgt een mail zodra er iets verandert.</p>
      </div>
      <ol className="hb-tijdlijn">
        {stappen.map((s) => (
          <li key={s.titel} className={s.aan ? 'aan' : s.volgend ? 'volgend' : ''}>
            <span aria-hidden />
            <div><strong>{s.titel}</strong><span>{s.tekst}</span></div>
          </li>
        ))}
      </ol>
      <p className="hb-zacht"><b>Binnen 2 uur</b> een antwoord, ook als niemand kan.</p>
      <div className="hb-knoppen">
        <Link href="/leden" className="btn btn-primair">Volg je vraag</Link>
        <Link href="/leden/vraag" className="btn btn-lijn">Nog een vraag stellen</Link>
      </div>
    </div>
  );
}
