'use client';
import { useMemo, useState } from 'react';
import { leesHuizen, naamSleutel, sjabloonKop } from '@/lib/hub/huizen-import';

// Huizen in bulk: plakken uit een spreadsheet, eerst nakijken, dan pas bewaren.
// De server leest de lijst opnieuw, dus wat hier staat is alleen de voorvertoning.
export function HuizenImport({
  lid,
  bestaand,
  actie,
}: {
  lid: string;
  bestaand: string[];
  actie: (formData: FormData) => void | Promise<void>;
}) {
  const [tekst, setTekst] = useState('');
  const res = useMemo(() => leesHuizen(tekst), [tekst]);
  const al = useMemo(() => new Set(bestaand.map(naamSleutel)), [bestaand]);
  const nieuw = res.rijen.filter((r) => !al.has(naamSleutel(r.naam))).length;
  const bij = res.rijen.length - nieuw;

  const sjabloon = () => {
    const blob = new Blob(['﻿' + sjabloonKop.join(';') + '\n'], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'moroww-hub-huizen.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <form action={actie} className="hub-form" style={{ maxWidth: 'none', marginTop: 12 }}>
      <input type="hidden" name="lid" value={lid} />
      <p className="klein" style={{ margin: 0 }}>
        Kopieer de lijst uit Google Sheets of Excel, met de kopregel erbij, en plak ze hieronder.
        Herkende kolommen: {sjabloonKop.join(', ')}. Engelse namen uit Hostaway of Guesty werken ook.
        Staat een huis met dezelfde naam er al, dan vullen we het aan in plaats van het dubbel te zetten.
      </p>
      <div><button type="button" className="hub-knopklein" onClick={sjabloon}>download het sjabloon</button></div>
      <label htmlFor="lijst">lijst</label>
      <textarea id="lijst" name="lijst" rows={8} value={tekst} onChange={(e) => setTekst(e.target.value)}
        placeholder={'naam\tadres\tpostcode\tgemeente\tslaapkamers\nThe Millhouse\tMolenstraat 1\t8790\tWaregem\t4'}
        style={{ fontFamily: 'ui-monospace, monospace', fontSize: 13 }} />

      {tekst.trim() ? (
        <>
          <p className="klein" style={{ margin: 0 }}>
            {res.rijen.length ? `${nieuw} nieuw${bij ? `, ${bij} aangevuld` : ''}.` : 'Nog geen huis herkend.'}
            {res.fouten.length ? ` ${res.fouten.length} ${res.fouten.length === 1 ? 'regel' : 'regels'} overgeslagen.` : ''}
            {res.onbekendeKolommen.length ? ` Niet gebruikt: ${res.onbekendeKolommen.join(', ')}.` : ''}
          </p>
          {res.rijen.length ? (
            <div className="hub-tabel-wrap">
              <table className="hub-tabel">
                <thead><tr><th>naam</th><th>adres</th><th>kamers</th><th>toegang</th><th>contact</th><th></th></tr></thead>
                <tbody>
                  {res.rijen.map((r) => (
                    <tr key={r.naam}>
                      <td>{r.naam}</td>
                      <td>{r.adres}, {r.postcode} {r.gemeente}</td>
                      <td>{[r.slaapkamers != null ? `${r.slaapkamers} slpk` : '', r.badkamers != null ? `${r.badkamers} bdk` : ''].filter(Boolean).join(' · ') || '—'}</td>
                      <td>{r.toegang ? 'ja' : '—'}</td>
                      <td>{[r.contact_naam, r.contact_telefoon].filter(Boolean).join(' · ') || '—'}</td>
                      <td><span className={`hub-label ${al.has(naamSleutel(r.naam)) ? '' : 's-ok'}`}>{al.has(naamSleutel(r.naam)) ? 'aanvullen' : 'nieuw'}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
          {res.fouten.length ? (
            <ul className="klein" style={{ margin: 0, paddingLeft: 18 }}>
              {res.fouten.map((f) => <li key={f.regel}>regel {f.regel}{f.naam ? ` (${f.naam})` : ''}: {f.reden}</li>)}
            </ul>
          ) : null}
        </>
      ) : null}

      <button type="submit" className="btn btn-primair" disabled={!res.rijen.length}>
        {res.rijen.length ? `zet ${res.rijen.length} ${res.rijen.length === 1 ? 'huis' : 'huizen'} in de hub` : 'zet de huizen in de hub'}
      </button>
    </form>
  );
}
