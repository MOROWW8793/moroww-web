'use client';

import Link from 'next/link';
import { useState } from 'react';
import { toegangSoorten, type ToegangSoort } from '@/lib/hub/toegang-soorten';
import type { Huis } from '@/lib/hub/huizen';

// Stap 1 van de opstart: één huis, in drie kaarten, met ernaast hoe een partner
// het huis ziet bij een opdracht. Het voorbeeld volgt wat je typt.

function Teller({ naam, label, waarde, zet }: { naam: string; label: string; waarde: number; zet: (n: number) => void }) {
  return (
    <div className="os-teller">
      <span id={`${naam}-label`}>{label}</span>
      <span className="os-teller-knoppen">
        <button type="button" aria-label={`Minder ${label.toLowerCase()}`} onClick={() => zet(Math.max(0, waarde - 1))}>−</button>
        <output aria-labelledby={`${naam}-label`}>{waarde}</output>
        <button type="button" aria-label={`Meer ${label.toLowerCase()}`} onClick={() => zet(Math.min(50, waarde + 1))}>+</button>
      </span>
      <input type="hidden" name={naam} value={waarde} />
    </div>
  );
}

export function OpstartHuis({
  actie,
  h,
  eerste,
  fout,
  terug,
}: {
  actie: (f: FormData) => Promise<void>;
  h?: Huis | null;
  eerste: boolean;
  fout?: string;
  terug: { href: string; label: string };
}) {
  const [v, zetV] = useState({
    naam: h?.naam ?? '',
    adres: h?.adres ?? '',
    postcode: h?.postcode ?? '',
    gemeente: h?.gemeente ?? '',
    bedden: h?.bedden ?? '',
    parkeren: h?.parkeren ?? '',
  });
  const [soort, zetSoort] = useState<ToegangSoort>(h?.toegang_soort ?? 'kluis');
  const [kamers, zetKamers] = useState(h?.slaapkamers ?? 2);
  const [baden, zetBaden] = useState(h?.badkamers ?? 1);
  const veld = (k: keyof typeof v) => ({
    name: k,
    id: `os-${k}`,
    value: v[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => zetV((x) => ({ ...x, [k]: e.target.value })),
  });
  const keuze = toegangSoorten.find((t) => t.sleutel === soort) ?? toegangSoorten[0];
  const adres = [v.adres, [v.postcode, v.gemeente].filter(Boolean).join(' ')].filter(Boolean).join(', ');
  const titel = [v.naam || 'Je huis', v.gemeente].filter(Boolean).join(', ');

  return (
    <div className="os-huis">
      <form action={actie} className="hub-form os-formulier">
        {h ? <input type="hidden" name="id" value={h.id} /> : null}
        <input type="hidden" name="toegang_soort" value={soort} />
        <div className="os-kop">
          <h1>{h ? `${h.naam} aanpassen.` : eerste ? 'Je eerste huis.' : 'Nog een huis.'}</h1>
          <p>Eén keer invullen. Bij een vraag kies je gewoon het huis.</p>
        </div>
        {fout ? <p className="hub-fout">{fout}</p> : null}

        <section className="os-kaart" aria-labelledby="os-waar">
          <h2 id="os-waar">Waar ligt het?</h2>
          <div className="veld"><label htmlFor="os-naam">Naam van het huis</label><input {...veld('naam')} required maxLength={120} placeholder="Villa Duinzicht" /></div>
          <div className="veld"><label htmlFor="os-adres">Straat en nummer</label><input {...veld('adres')} required autoComplete="street-address" /></div>
          <div className="os-rij">
            <div className="veld"><label htmlFor="os-postcode">Postcode</label><input {...veld('postcode')} required autoComplete="postal-code" inputMode="numeric" /></div>
            <div className="veld os-breed"><label htmlFor="os-gemeente">Gemeente</label><input {...veld('gemeente')} required autoComplete="address-level2" /></div>
          </div>
        </section>

        <section className="os-kaart" aria-labelledby="os-binnen">
          <h2 id="os-binnen">Hoe komen we binnen?</h2>
          <div className="os-keuzes" role="group" aria-labelledby="os-binnen">
            {toegangSoorten.map((t) => (
              <button key={t.sleutel} type="button" aria-pressed={soort === t.sleutel} onClick={() => zetSoort(t.sleutel)}>{t.label}</button>
            ))}
          </div>
          <div className="veld">
            <label htmlFor="os-toegang">{keuze.vraag}</label>
            <textarea id="os-toegang" name="toegang" rows={2} defaultValue={h?.toegang ?? ''} />
            <span className="os-hint">Een partner ziet dit pas als hij een opdracht aanvaardt.</span>
          </div>
          <div className="veld"><label htmlFor="os-parkeren">Parkeren</label><input {...veld('parkeren')} placeholder="Oprit, straat of betalend" /></div>
        </section>

        <section className="os-kaart" aria-labelledby="os-wat">
          <h2 id="os-wat">Wat staat er?</h2>
          <div className="os-rij-2">
            <Teller naam="slaapkamers" label="Slaapkamers" waarde={kamers} zet={zetKamers} />
            <Teller naam="badkamers" label="Badkamers" waarde={baden} zet={zetBaden} />
          </div>
          <div className="veld"><label htmlFor="os-bedden">Bedden</label><input {...veld('bedden')} placeholder="2 dubbele bedden, 1 stapelbed" /></div>
          <details className="os-meer" open={!!(h?.contact_naam || h?.opmerkingen)}>
            <summary>Iemand ter plaatse of iets wat we nog moeten weten (niet verplicht)</summary>
            <div className="os-rij-2">
              <div className="veld"><label htmlFor="os-cn">Contact ter plaatse</label><input id="os-cn" name="contact_naam" defaultValue={h?.contact_naam ?? ''} /></div>
              <div className="veld"><label htmlFor="os-ct">Telefoon van dat contact</label><input id="os-ct" name="contact_telefoon" type="tel" defaultValue={h?.contact_telefoon ?? ''} /></div>
            </div>
            <div className="veld"><label htmlFor="os-opm">Wat we nog moeten weten</label><textarea id="os-opm" name="opmerkingen" rows={2} placeholder="Alarm, huisdieren, waar het poetsmateriaal staat" defaultValue={h?.opmerkingen ?? ''} /></div>
          </details>
        </section>

        <div className="os-knoppen">
          <Link href={terug.href} className="os-zacht">{terug.label}</Link>
          <button type="submit" className="btn btn-primair">Bewaar het huis</button>
        </div>
      </form>

      <aside className="os-voorbeeld" aria-label="Voorbeeld voor de partner">
        <span className="os-hint">Zo ziet een partner je huis bij een opdracht</span>
        <div className="os-fiche">
          <div>
            <span className="os-fiche-boven">Opdracht · Extra schoonmaak</span>
            <strong>{titel}</strong>
          </div>
          <dl>
            <div><dt>Adres</dt><dd>{adres || 'Straat, postcode en gemeente'}</dd></div>
            <div><dt>Binnenkomen</dt><dd>{keuze.label}</dd></div>
            <div><dt>Kamers</dt><dd>{kamers} slaapkamers · {baden} badkamers</dd></div>
            {v.bedden ? <div><dt>Bedden</dt><dd>{v.bedden}</dd></div> : null}
            {v.parkeren ? <div><dt>Parkeren</dt><dd>{v.parkeren}</dd></div> : null}
          </dl>
        </div>
        <span className="os-hint">Alleen jij en moroww zien je huis. Een partner krijgt het per opdracht.</span>
      </aside>
    </div>
  );
}
