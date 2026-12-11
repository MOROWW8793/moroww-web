'use client';

import { useState } from 'react';

// Stap 2 van de opstart: een tegel per soort praktisch werk. Zonder eigen
// partner zoekt het netwerk. Een tegel klapt open om een partner toe te voegen;
// de velden blijven in het formulier, ook als de tegel dicht is.

type Rij = { sleutel: string; label: string };
type Partner = { naam: string; telefoon: string | null; email: string | null; uitgenodigd_op: string | null };

function Tegel({ r, p }: { r: Rij; p?: Partner }) {
  const [open, zetOpen] = useState(false);
  const [naam, zetNaam] = useState(p?.naam ?? '');
  const [tel, zetTel] = useState(p?.telefoon ?? '');
  const [mail, zetMail] = useState(p?.email ?? '');
  const [uitnodigen, zetUitnodigen] = useState(true);
  const gevuld = !!naam.trim();
  const voornaam = naam.trim().split(' ')[0] || 'je partner';

  return (
    <div className={`os-tegel${open ? ' open' : gevuld ? ' gevuld' : ''}`}>
      <strong>{r.label}</strong>
      {!open && !gevuld ? (
        <>
          <span className="os-hint">Het netwerk zoekt</span>
          <button type="button" className="os-tegel-knop" onClick={() => zetOpen(true)}>Eigen partner toevoegen</button>
        </>
      ) : null}
      {!open && gevuld ? (
        <>
          <span>{naam}</span>
          {tel ? <span className="os-hint">{tel}</span> : null}
          {mail ? <span className="os-hint">{mail}</span> : null}
          <span className="os-labels">
            <span className="os-label">Krijgt je vraag eerst</span>
            {p?.uitgenodigd_op && p.email === mail ? <span className="os-label os-label-perzik">Uitnodiging verstuurd</span> : null}
          </span>
          <button type="button" className="os-zacht os-tegel-pas" onClick={() => zetOpen(true)}>Pas aan</button>
        </>
      ) : null}
      <div className="os-tegel-velden" hidden={!open}>
        <div className="veld"><label htmlFor={`naam-${r.sleutel}`}>Naam</label><input id={`naam-${r.sleutel}`} name={`naam-${r.sleutel}`} maxLength={120} value={naam} onChange={(e) => zetNaam(e.target.value)} /></div>
        <div className="veld"><label htmlFor={`telefoon-${r.sleutel}`}>Telefoon</label><input id={`telefoon-${r.sleutel}`} name={`telefoon-${r.sleutel}`} type="tel" value={tel} onChange={(e) => zetTel(e.target.value)} /></div>
        <div className="veld"><label htmlFor={`email-${r.sleutel}`}>E-mailadres</label><input id={`email-${r.sleutel}`} name={`email-${r.sleutel}`} type="email" value={mail} onChange={(e) => zetMail(e.target.value)} /></div>
        {p?.uitgenodigd_op && p.email === mail ? null : (
          <label className="os-vink">
            <input type="checkbox" name={`uitnodigen-${r.sleutel}`} value="1" checked={uitnodigen} onChange={(e) => zetUitnodigen(e.target.checked)} />
            <span>Nodig {voornaam} uit in de hub. {voornaam === 'je partner' ? 'Die krijgt' : 'Hij of zij krijgt'} een mail van moroww, met jouw naam erin.</span>
          </label>
        )}
        <button type="button" className="os-tegel-klaar" onClick={() => zetOpen(false)}>Klaar</button>
      </div>
    </div>
  );
}

export function OpstartPartners({ rijen, per }: { rijen: Rij[]; per: Record<string, Partner> }) {
  return (
    <div className="os-tegels">
      {rijen.map((r) => (
        <Tegel key={r.sleutel} r={r} p={per[r.sleutel]} />
      ))}
    </div>
  );
}
