'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { Stappenbalk } from '@/components/hub/Stappenbalk';

// Aanmelden in twee schermen: eerst het account, dan wie je bent. Eén formulier,
// één keer versturen; "ga verder" kijkt alleen het e-mailadres en het wachtwoord na.
export function AanmeldStappen({ actie, fout, startOp, minWachtwoord, betalen = false }: { actie: (f: FormData) => Promise<void>; fout?: string; startOp: 1 | 2; minWachtwoord: number; betalen?: boolean }) {
  const [stap, zetStap] = useState<1 | 2>(startOp);
  const email = useRef<HTMLInputElement>(null);
  const wachtwoord = useRef<HTMLInputElement>(null);
  const verder = () => {
    if (email.current?.reportValidity() && wachtwoord.current?.reportValidity()) zetStap(2);
  };

  return (
    <div className="aanmeld">
      <Stappenbalk nu={stap} />
      <form action={actie} className="hub-form aanmeld-kaart">
        <div hidden={stap !== 1} className="aanmeld-deel">
          <h1 className="aanmeld-titel">Maak je account aan</h1>
          <p className="klein">{betalen ? 'Daarna stel je jezelf kort voor en koppel je je kaart. Dan zit je er meteen in.' : 'Daarna stel je jezelf kort voor. Je betaalt nog niets.'}</p>
          <div className="veld"><label htmlFor="email">E-mailadres</label><input ref={email} id="email" name="email" type="email" required autoComplete="email" placeholder="naam@voorbeeld.be" /></div>
          <div className="veld"><label htmlFor="wachtwoord">Wachtwoord</label><input ref={wachtwoord} id="wachtwoord" name="wachtwoord" type="password" required minLength={minWachtwoord} autoComplete="new-password" /></div>
          <p className="klein">Minstens {minWachtwoord} tekens.</p>
          {fout && stap === 1 ? <p className="hub-fout">{fout}</p> : null}
          <button type="button" className="btn btn-primair" onClick={verder}>Ga verder</button>
          <p className="klein">Al lid? <Link href="/inloggen">Log in</Link></p>
        </div>
        <div hidden={stap !== 2} className="aanmeld-deel">
          <h1 className="aanmeld-titel">Wie ben je?</h1>
          <p className="klein">{betalen ? 'Hiermee weten we voor wie we werken.' : 'We keuren elk lid persoonlijk goed. Hiermee weten we voor wie we werken.'}</p>
          <div className="veld"><label htmlFor="naam">Naam</label><input id="naam" name="naam" required={stap === 2} autoComplete="name" /></div>
          <fieldset className="hub-chips">
            <legend>Ik ben</legend>
            <label><input type="radio" name="soort" value="eigenaar" defaultChecked /><span>Eigenaar die zelf verhuurt</span></label>
            <label><input type="radio" name="soort" value="property-manager" /><span>Property manager</span></label>
          </fieldset>
          <div className="rij-velden">
            <div className="veld"><label htmlFor="aantal">Aantal huizen</label><input id="aantal" name="aantal" type="number" min={1} max={999} inputMode="numeric" required={betalen && stap === 2} defaultValue={betalen ? 1 : undefined} /></div>
            <div className="veld"><label htmlFor="telefoon">Telefoon</label><input id="telefoon" name="telefoon" type="tel" autoComplete="tel" placeholder="04.." /></div>
          </div>
          <div className="veld"><label htmlFor="streek">In welke streek liggen je huizen</label><input id="streek" name="streek" placeholder="gemeente of regio" /></div>
          {betalen ? <p className="klein">Je betaalt per huis, per maand. Stripe schrijft het elke maand van je kaart af.</p> : null}
          {fout && stap === 2 ? <p className="hub-fout">{fout}</p> : null}
          <button type="submit" className="btn btn-primair">{betalen ? 'Ga verder naar betalen' : 'Verstuur mijn aanvraag'}</button>
          <button type="button" className="aanmeld-terug" onClick={() => zetStap(1)}>Terug naar je account</button>
        </div>
      </form>
    </div>
  );
}
