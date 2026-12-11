import type { ReactNode } from 'react';
import { Stappenbalk } from '@/components/hub/Stappenbalk';

// Het scherm na het versturen van de aanvraag: wat er nu gebeurt, in drie stappen.
const naGoedkeuring: [string, string][] = [
    ['We kijken je aanvraag na', 'Een mens bij moroww leest ze, geen automaat.'],
    ['Je krijgt een mail met je toegang', 'Naar het adres waarmee je je account maakte.'],
    ['Je zet je huizen en je vaste partners in de hub', 'Daarna kan je je eerste vraag stellen.'],
];

export function AanvraagBinnen({ titel, inleiding, voet, stappen = naGoedkeuring }: { titel: ReactNode; inleiding: string; voet?: ReactNode; stappen?: [string, string][] }) {
  return (
    <div className="aanmeld">
      <Stappenbalk nu={3} />
      <div className="aanmeld-kaart">
        <h1 className="aanmeld-titel">{titel}</h1>
        <p className="klein">{inleiding}</p>
        <ol className="aanmeld-lijst">
          {stappen.map(([t, x], i) => (
            <li key={t}><span aria-hidden>{i + 1}</span><div><strong>{t}</strong><p>{x}</p></div></li>
          ))}
        </ol>
        {voet}
      </div>
    </div>
  );
}
