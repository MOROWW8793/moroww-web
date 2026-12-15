import Link from 'next/link';
import { MerkTeken, Logo } from '@/components/merk/Logo';
import { EigenaarsKop } from '@/components/merk/EigenaarsKader';
import { site } from '@/lib/merk/site';

// Kop en voet van de publieke hub op hub.moroww.com, in de donkere stijl van
// de productpagina (components/hub/product.css). Gebruikt door app/hub/(site).
// De kop is die van de eigenaarskant, met de eigen links van de hub eronder.

export function HubKop() {
  return (
    <>
      <EigenaarsKop actief="hub" cta={{ href: '/aanmelden', label: 'Word lid' }} />
      <nav aria-label="hub" className="ve-sub">
        <div className="hp-wrap ve-sub-binnen">
          <Link href="/#hoe">Zo werkt het</Link>
          <Link href="/property-managers">Voor beheerders</Link>
          <Link href="/partner-worden">Partner worden</Link>
          <Link href="/inloggen">Inloggen</Link>
        </div>
      </nav>
    </>
  );
}

export function HubVoet() {
  const tel = site.contact.telefoon;
  return (
    <footer className="hp-voet">
      <div className="hp-wrap hp-voet-binnen">
        <nav aria-label="merkfamilie" className="hp-familie">
          <a href="https://www.moroww.com/"><Logo height={14} ink="#F4EFE9" /></a>
          <a href="https://www.moroww.com/advisory"><MerkTeken merk="advisory" op="donker" size={16} /></a>
          <Link href="/"><MerkTeken merk="hub" op="donker" size={16} /></Link>
        </nav>
        <p>
          <span>{site.bedrijf}</span>
          <span>{site.ondernemingsnummer}</span>
          <a href={`tel:${tel.replace(/\s/g, '')}`}>{tel}</a>
          <a href="https://www.moroww.com/privacy">Privacy</a>
        </p>
      </div>
    </footer>
  );
}
