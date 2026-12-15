'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { Stappenbalk } from '@/components/hub/Stappenbalk';
import { TaalKeuze } from '@/components/hub/TaalKeuze';
import { toegangTekst } from '@/lib/hub/tekst-toegang';
import type { Locale } from '@/lib/woningen';

// Aanmelden in twee schermen: eerst het account, dan wie je bent. Eén formulier,
// één keer versturen; "ga verder" kijkt alleen het e-mailadres en het wachtwoord na.
export function AanmeldStappen({ actie, fout, startOp, minWachtwoord, betalen = false, taal = 'nl' }: { actie: (f: FormData) => Promise<void>; fout?: string; startOp: 1 | 2; minWachtwoord: number; betalen?: boolean; taal?: Locale }) {
  const t = toegangTekst(taal).aanmelden;
  const [stap, zetStap] = useState<1 | 2>(startOp);
  const email = useRef<HTMLInputElement>(null);
  const wachtwoord = useRef<HTMLInputElement>(null);
  const verder = () => {
    if (email.current?.reportValidity() && wachtwoord.current?.reportValidity()) zetStap(2);
  };

  return (
    <div className="aanmeld">
      <Stappenbalk nu={stap} taal={taal} />
      <form action={actie} className="hub-form aanmeld-kaart">
        <div hidden={stap !== 1} className="aanmeld-deel">
          <h1 className="aanmeld-titel">{t.accountTitel}</h1>
          <p className="klein">{betalen ? t.accountMet : t.accountZonder}</p>
          <div className="veld"><label htmlFor="email">{t.email}</label><input ref={email} id="email" name="email" type="email" required autoComplete="email" placeholder={t.emailVoorbeeld} /></div>
          <div className="veld"><label htmlFor="wachtwoord">{t.wachtwoord}</label><input ref={wachtwoord} id="wachtwoord" name="wachtwoord" type="password" required minLength={minWachtwoord} autoComplete="new-password" /></div>
          <p className="klein">{t.minstens(minWachtwoord)}</p>
          {fout && stap === 1 ? <p className="hub-fout">{fout}</p> : null}
          <button type="button" className="btn btn-primair" onClick={verder}>{t.verder}</button>
          <p className="klein">{t.alLid} <Link href="/inloggen">{t.logIn}</Link></p>
          <TaalKeuze taal={taal} pad="/aanmelden" />
        </div>
        <div hidden={stap !== 2} className="aanmeld-deel">
          <h1 className="aanmeld-titel">{t.wieTitel}</h1>
          <p className="klein">{betalen ? t.wieMet : t.wieZonder}</p>
          <div className="veld"><label htmlFor="naam">{t.naam}</label><input id="naam" name="naam" required={stap === 2} autoComplete="name" /></div>
          <fieldset className="hub-chips">
            <legend>{t.ikBen}</legend>
            <label><input type="radio" name="soort" value="eigenaar" defaultChecked /><span>{t.eigenaar}</span></label>
            <label><input type="radio" name="soort" value="property-manager" /><span>{t.beheerder}</span></label>
          </fieldset>
          <div className="rij-velden">
            <div className="veld"><label htmlFor="aantal">{t.aantal}</label><input id="aantal" name="aantal" type="number" min={1} max={999} inputMode="numeric" required={betalen && stap === 2} defaultValue={betalen ? 1 : undefined} /></div>
            <div className="veld"><label htmlFor="telefoon">{t.telefoon}</label><input id="telefoon" name="telefoon" type="tel" autoComplete="tel" placeholder="04.." /></div>
          </div>
          <div className="veld"><label htmlFor="streek">{t.streek}</label><input id="streek" name="streek" placeholder={t.streekVoorbeeld} /></div>
          {betalen ? <p className="klein">{t.betaalUitleg}</p> : null}
          {fout && stap === 2 ? <p className="hub-fout">{fout}</p> : null}
          <button type="submit" className="btn btn-primair">{betalen ? t.naarBetalen : t.verstuur}</button>
          <button type="button" className="aanmeld-terug" onClick={() => zetStap(1)}>{t.terug}</button>
        </div>
      </form>
    </div>
  );
}
