import Link from 'next/link';
import { MerkTeken, Logo } from '@/components/merk/Logo';
import { site } from '@/lib/merk/site';

// Kop en voet van de publieke hub op hub.moroww.com, in de donkere stijl van
// de productpagina (components/hub/product.css). Gebruikt door app/hub/(site).

export function HubKop() {
  return (
    <header className="hp-kop">
      <div className="hp-wrap hp-kop-binnen">
        <Link href="/" className="hp-logo" aria-label="moroww hub"><MerkTeken merk="hub" op="donker" size={24} /></Link>
        <nav aria-label="hub" className="hp-nav">
          <Link href="/#hoe">Zo werkt het</Link>
          <Link href="/property-managers">Voor beheerders</Link>
          <Link href="/partner-worden">Partner worden</Link>
          <Link href="/inloggen">Inloggen</Link>
        </nav>
        <Link href="/aanmelden" className="hp-knop hp-knop-klein">Word lid</Link>
      </div>
    </header>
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
