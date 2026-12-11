'use client';

import Link from 'next/link';
import { useState } from 'react';

// Een vraag stellen in drie korte keuzes: wat, waar, tegen wanneer. Rechts een
// samenvatting die meeloopt, met naar wie de vraag eerst gaat.
// Ontwerp: canvas "moroww hub · opstart na betaling", Vraag stellen.

export type VraagSoort = { sleutel: string; label: string; voorbeeld: string; eerst: string; uitleg: string; advisory?: boolean };
type HuisKeuze = { id: string; naam: string; gemeente: string };

const ICOON: Record<string, string> = {
  schoonmaak: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6',
  ramen: 'M4 4h16v16H4zM12 4v16M4 12h16',
  herstelling: 'M14.5 5.5a4 4 0 0 0-5.3 5.3L4 16l4 4 5.2-5.2a4 4 0 0 0 5.3-5.3l-2.4 2.4-2.6-.6-.6-2.6z',
  linnen: 'M4 7h16M4 12h16M4 17h16',
  koelkast: 'M5 8h14l-1.5 12h-11zM9 8V6a3 3 0 0 1 6 0v2',
  tuin: 'M12 21V11M12 11c0-4 3-7 7-7 0 4-3 7-7 7zM12 14c0-3-2.5-5.5-6-5.5 0 3 2.5 5.5 6 5.5z',
  operationeel: 'M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z',
  andere: 'M6 12h.01M12 12h.01M18 12h.01',
};

const MOMENTEN = [
  { id: 'snel', label: 'Zo snel mogelijk' },
  { id: 'vandaag', label: 'Vandaag' },
  { id: 'morgen', label: 'Morgen' },
  { id: 'weekend', label: 'Voor het weekend' },
  { id: 'kies', label: 'Kies een dag' },
];
const UREN = ['09:00', '11:00', '14:00', '16:00', '18:00'];
const uurTekst = (u: string) => u.replace(':', 'u');

export function VraagStellen({
  actie,
  soorten,
  huizen,
  start,
  fout,
  telefoon,
}: {
  actie: (f: FormData) => Promise<void>;
  soorten: VraagSoort[];
  huizen: HuisKeuze[];
  start: { soort?: string; huis?: string };
  fout?: string;
  telefoon: string;
}) {
  const eerste = soorten.find((s) => s.sleutel === start.soort) ?? soorten[0];
  const [soort, zetSoort] = useState(eerste.sleutel);
  const [huis, zetHuis] = useState(huizen.find((h) => h.id === start.huis)?.id ?? huizen[0]?.id ?? '');
  const [moment, zetMoment] = useState('snel');
  const [uur, zetUur] = useState('14:00');
  const [dag, zetDag] = useState('');
  const [tekst, zetTekst] = useState(eerste.voorbeeld);
  const [foto, zetFoto] = useState('');

  const gekozen = soorten.find((s) => s.sleutel === soort) ?? soorten[0];
  const gekozenHuis = huizen.find((h) => h.id === huis);
  const kies = (s: VraagSoort) => {
    // Het voorbeeld volgt de keuze, zolang de eigenaar nog niets eigens schreef.
    if (!tekst.trim() || soorten.some((x) => x.voorbeeld === tekst)) zetTekst(s.voorbeeld);
    zetSoort(s.sleutel);
  };
  const metUur = moment === 'vandaag' || moment === 'morgen' || moment === 'weekend';
  const momentTekst =
    moment === 'snel' ? 'Zo snel mogelijk'
    : moment === 'kies' ? (dag ? new Date(dag).toLocaleString('nl-BE', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) : 'Kies een dag')
    : `${moment === 'vandaag' ? 'Vandaag' : moment === 'morgen' ? 'Morgen' : 'Vrijdag'} voor ${uurTekst(uur)}`;

  return (
    <form action={actie} className="hub-form vs">
      <input type="hidden" name="soort" value={soort} />
      <input type="hidden" name="huis_id" value={huis} />
      <input type="hidden" name="moment" value={moment} />
      <input type="hidden" name="uur" value={uur} />

      <div className="vs-links">
        <h1 className="hb-titel">Wat heb je nodig?</h1>
        {fout ? <p className="hub-fout">{fout}</p> : null}

        <section className="vs-deel" aria-labelledby="vs-wat">
          <h2 id="vs-wat">1 · Wat</h2>
          <div className="vs-soorten">
            {soorten.map((s) => (
              <button key={s.sleutel} type="button" aria-pressed={soort === s.sleutel} className={s.advisory ? 'advisory' : ''} onClick={() => kies(s)}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICOON[s.sleutel] ?? ICOON.andere} /></svg>
                <span>{s.label}</span>
              </button>
            ))}
          </div>
          <div className="veld">
            <label htmlFor="vs-tekst">Vertel kort wat er moet gebeuren</label>
            <textarea id="vs-tekst" name="wat" rows={3} required value={tekst} onChange={(e) => zetTekst(e.target.value)} />
          </div>
          <label className="vs-foto">
            <input type="file" name="foto" accept="image/*" onChange={(e) => zetFoto(e.target.files?.[0]?.name ?? '')} />
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></svg>
            <span>{foto ? `Foto: ${foto}` : 'Foto toevoegen'}</span>
          </label>
        </section>

        <section className="vs-deel" aria-labelledby="vs-waar">
          <h2 id="vs-waar">2 · Waar</h2>
          {huizen.length ? (
            <div className="vs-huizen">
              {huizen.map((h) => (
                <button key={h.id} type="button" aria-pressed={huis === h.id} onClick={() => zetHuis(h.id)}>
                  <strong>{h.naam}</strong>
                  <span>{h.gemeente}</span>
                </button>
              ))}
            </div>
          ) : (
            <>
              <div className="veld"><label htmlFor="vs-huis">Voor welk huis</label><input id="vs-huis" name="huis" required /></div>
              <p className="hb-zacht"><Link href="/leden/huizen?nieuw=1">Zet je huizen in de hub</Link>, dan hoef je adres en toegang maar één keer te geven.</p>
            </>
          )}
        </section>

        <section className="vs-deel" aria-labelledby="vs-wanneer">
          <h2 id="vs-wanneer">3 · Tegen wanneer</h2>
          <div className="vs-momenten">
            {MOMENTEN.map((m) => (
              <button key={m.id} type="button" aria-pressed={moment === m.id} onClick={() => zetMoment(m.id)}>{m.label}</button>
            ))}
          </div>
          {metUur ? (
            <div className="vs-uur">
              <label htmlFor="vs-uur">Klaar voor</label>
              <select id="vs-uur" value={uur} onChange={(e) => zetUur(e.target.value)}>
                {UREN.map((u) => <option key={u} value={u}>{uurTekst(u)}</option>)}
              </select>
            </div>
          ) : null}
          {moment === 'kies' ? (
            <div className="veld vs-dag"><label htmlFor="vs-dag">Klaar tegen</label><input id="vs-dag" name="tegen" type="datetime-local" required value={dag} onChange={(e) => zetDag(e.target.value)} /></div>
          ) : null}
        </section>
      </div>

      <aside className="vs-samenvatting" aria-label="Je vraag">
        <div className="vs-kaart">
          <span className="hb-klein">Je vraag</span>
          <dl>
            <div><dt>Wat</dt><dd>{gekozen.label}</dd></div>
            <div><dt>Waar</dt><dd>{gekozenHuis ? `${gekozenHuis.naam}, ${gekozenHuis.gemeente}` : 'Je huis'}</dd></div>
            <div><dt>Tegen</dt><dd>{momentTekst}</dd></div>
          </dl>
          <div className="vs-eerst">
            <span>Gaat eerst naar</span>
            <strong>{gekozen.eerst}</strong>
            <span>{gekozen.uitleg}</span>
          </div>
          <button type="submit" className="btn btn-primair">Verstuur naar moroww</button>
          <span className="hb-klein vs-belofte">Binnen 2 uur een antwoord, ook als niemand kan.</span>
        </div>
        <span className="hb-klein vs-belofte">Liever bellen? <a href={`tel:${telefoon.replace(/\s/g, '')}`}>{telefoon}</a></span>
      </aside>
    </form>
  );
}
