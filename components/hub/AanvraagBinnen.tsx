import type { ReactNode } from 'react';
import { Stappenbalk } from '@/components/hub/Stappenbalk';
import { toegangTekst } from '@/lib/hub/tekst-toegang';
import type { Locale } from '@/lib/woningen';

// Het scherm na het versturen van de aanvraag: wat er nu gebeurt, in drie stappen.
export function AanvraagBinnen({ titel, inleiding, voet, stappen, taal = 'nl' }: { titel: ReactNode; inleiding: string; voet?: ReactNode; stappen?: [string, string][]; taal?: Locale }) {
  const lijst = stappen ?? toegangTekst(taal).binnen.stappen;
  return (
    <div className="aanmeld">
      <Stappenbalk nu={3} taal={taal} />
      <div className="aanmeld-kaart">
        <h1 className="aanmeld-titel">{titel}</h1>
        <p className="klein">{inleiding}</p>
        <ol className="aanmeld-lijst">
          {lijst.map(([t, x], i) => (
            <li key={t}><span aria-hidden>{i + 1}</span><div><strong>{t}</strong><p>{x}</p></div></li>
          ))}
        </ol>
        {voet}
      </div>
    </div>
  );
}
