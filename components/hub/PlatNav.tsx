'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MerkTeken } from '@/components/merk/Logo';

type Item = { href: string; label: string; exact?: boolean; teller?: number };

export function PlatNav({ naam, huis, rol, beheerder, open, telefoon }: { naam: string; huis: string | null; rol: 'lid' | 'partner'; beheerder: boolean; open: number; telefoon: string }) {
  const pad = usePathname();
  const actief = (i: Item) => (i.exact ? pad === i.href : pad === i.href || pad.startsWith(i.href + '/'));
  // Een partner ziet alleen zijn portaal: opdrachten, fiche en producten.
  const partner: Item[] = [{ href: '/partner', label: 'Opdrachten en fiche' }];
  const start = rol === 'partner' ? '/partner' : '/leden';
  const leden: Item[] = [
    { href: '/leden', label: 'Overzicht', exact: true },
    { href: '/leden/vraag', label: 'Vraag het moroww' },
    { href: '/leden/vragen', label: 'Je vragen' },
    { href: '/leden/huizen', label: 'Mijn huizen' },
    { href: '/leden/mijn-partners', label: 'Mijn partners' },
    { href: '/leden/partners', label: 'Netwerk' },
    { href: '/leden/merken', label: 'Merken' },
    { href: '/leden/academy', label: 'Academy en ledenbrief' },
  ];
  const regie: Item[] = [
    { href: '/beheer/vragen', label: 'Vragen opvolgen', teller: open },
    { href: '/beheer/reservaties', label: 'Reservaties' },
    { href: '/beheer', label: 'Leden, partners, academy', exact: true },
  ];
  const lijst = (items: Item[]) => (
    <ul>
      {items.map((i) => (
        <li key={i.href}>
          <Link href={i.href} aria-current={actief(i) ? 'page' : undefined}>
            <span>{i.label}</span>
            {i.teller ? <b className="plat-teller">{i.teller}</b> : null}
          </Link>
        </li>
      ))}
    </ul>
  );
  const voornaam = naam.split(' ')[0];

  return (
    <aside className="plat-zij">
      <div className="plat-zij-top">
        <Link href={start} className="plat-logo" aria-label="moroww hub, naar je overzicht"><MerkTeken merk="hub" op="donker" size={24} /></Link>
        <div className="plat-wie">
          <span className="plat-avatar" aria-hidden>{voornaam.slice(0, 1).toUpperCase()}</span>
          <div>
            <strong>{naam}</strong>
            {huis ? <span>{huis}</span> : null}
          </div>
        </div>
      </div>
      <nav aria-label="Platform" className="plat-nav">
        {lijst(rol === 'partner' ? partner : leden)}
        {beheerder ? (
          <>
            <p className="plat-groep">Regie</p>
            {lijst(regie)}
          </>
        ) : null}
      </nav>
      <div className="plat-zij-voet">
        <a href={`tel:${telefoon.replace(/\s/g, '')}`} className="plat-bel">
          <span>Liever bellen?</span>
          <strong>{telefoon}</strong>
        </a>
        <div className="plat-zij-links">
          <Link href="/leden/wachtwoord">Wachtwoord</Link>
          <form action="/uitloggen" method="post"><button type="submit">Uitloggen</button></form>
        </div>
      </div>
    </aside>
  );
}
