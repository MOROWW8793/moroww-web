import type { Metadata } from 'next';
import Link from 'next/link';
import { eisLid, hubBeheerClient } from '@/lib/hub/supabase';
import { fotoLinks } from '@/lib/hub/vragen';

export const metadata: Metadata = { title: 'Netwerk', robots: { index: false } };
export const dynamic = 'force-dynamic';

interface Partner { id: string; naam: string; vak: string | null; regio: string | null; wat: string | null; voordeel: string | null; code: string | null; url: string | null; logo: string | null; foto: string | null }

const letters = (naam: string) => naam.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join('');

export default async function Netwerk({ searchParams }: { searchParams: Promise<{ vak?: string; regio?: string }> }) {
  const sp = await searchParams;
  const { sb } = await eisLid('/leden/partners');
  const { data } = await sb.from('hub_partners').select('id,naam,vak,regio,wat,voordeel,code,url,logo,foto').eq('status', 'live').eq('soort', 'dienst').order('naam');
  const alle = (data ?? []) as Partner[];
  // Cijfers over alle huizen heen: opdrachten en gemiddelde score per partner.
  const { data: v } = await hubBeheerClient().from('hub_vragen').select('partner_id,score,status').eq('status', 'geregeld').in('partner_id', alle.map((p) => p.id));
  const stats = new Map<string, { n: number; som: number; m: number }>();
  ((v ?? []) as { partner_id: string; score: number | null }[]).forEach((r) => {
    const s = stats.get(r.partner_id) ?? { n: 0, som: 0, m: 0 };
    s.n += 1;
    if (r.score) { s.som += r.score; s.m += 1; }
    stats.set(r.partner_id, s);
  });
  const vakken = [...new Set(alle.map((p) => p.vak).filter((x): x is string => !!x))].sort();
  const regios = [...new Set(alle.map((p) => p.regio).filter((x): x is string => !!x))].sort();
  const partners = alle.filter((p) => (!sp.vak || p.vak === sp.vak) && (!sp.regio || p.regio === sp.regio));
  const beeld = await fotoLinks(partners.map((p) => p.logo ?? p.foto));
  const link = (k: 'vak' | 'regio', w?: string) => {
    const q = new URLSearchParams();
    const vak = k === 'vak' ? w : sp.vak;
    const regio = k === 'regio' ? w : sp.regio;
    if (vak) q.set('vak', vak);
    if (regio) q.set('regio', regio);
    const s = q.toString();
    return `/leden/partners${s ? `?${s}` : ''}`;
  };

  return (
    <div className="hb">
      <header className="hb-kopregel">
        <div className="hb-kop">
          <h1 className="hb-titel">Het netwerk.</h1>
          <p>Vakmensen die in moroww-huizen werken, met de score die eigenaars hen gaven. Je vraag stel je via moroww: wij kiezen wie het snelst kan en volgen op.</p>
        </div>
        <Link href="/leden/vraag" className="btn btn-primair hb-nieuw">Vraag het via moroww</Link>
      </header>

      {vakken.length > 1 || regios.length > 1 ? (
        <div className="hb-filters">
          {vakken.length > 1 ? (
            <nav aria-label="Vak" className="hb-chips">
              <Link href={link('vak')} aria-current={!sp.vak ? 'true' : undefined}>Alle</Link>
              {vakken.map((x) => <Link key={x} href={link('vak', x)} aria-current={sp.vak === x ? 'true' : undefined}>{x}</Link>)}
            </nav>
          ) : <span />}
          {regios.length > 1 ? (
            <nav aria-label="Regio" className="hb-chips">
              <Link href={link('regio')} aria-current={!sp.regio ? 'true' : undefined}>Overal</Link>
              {regios.map((x) => <Link key={x} href={link('regio', x)} aria-current={sp.regio === x ? 'true' : undefined}>{x}</Link>)}
            </nav>
          ) : null}
        </div>
      ) : null}

      {partners.length ? (
        <div className="hb-raster-3">
          {partners.map((p) => {
            const s = stats.get(p.id);
            const url = beeld.get((p.logo ?? p.foto) as string);
            return (
              <article key={p.id} className="hb-blok hb-partner">
                <div className="hb-partner-kop">
                  <span className="hb-avatar" aria-hidden>
                    {url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={url} alt="" />
                    ) : letters(p.naam)}
                  </span>
                  <div><strong>{p.naam}</strong><span className="hb-zacht">{[p.vak, p.regio].filter(Boolean).join(' · ') || 'Partner'}</span></div>
                </div>
                {s ? <p className="hb-partner-score">{s.m ? <span>★ {(s.som / s.m).toFixed(1).replace('.', ',')}</span> : null}<span className="hb-zacht">{s.n} {s.n === 1 ? 'opdracht' : 'opdrachten'} in moroww-huizen</span></p> : null}
                {p.wat ? <p className="hb-zacht">{p.wat}</p> : null}
                {p.voordeel ? <p className="hb-voordeel">{p.voordeel}{p.code ? ` · code ${p.code}` : ''}</p> : null}
                {p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer" className="hb-link">Website</a> : null}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="hb-leeg"><strong>{alle.length ? 'Geen partners voor deze keuze.' : 'De partners worden nog toegevoegd.'}</strong>{alle.length ? <span><Link href="/leden/partners">Toon alle partners</Link></span> : null}</div>
      )}
    </div>
  );
}
