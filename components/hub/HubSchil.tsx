import Link from 'next/link';
import { MerkTeken, Logo } from '@/components/merk/Logo';
import { EigenaarsKop } from '@/components/merk/EigenaarsKader';
import { site } from '@/lib/merk/site';
import { eigenaarsPad } from '@/lib/eigenaars/taal';
import { SITE_URL } from '@/lib/hub/adres';
import { hubPad } from '@/lib/hub/taal';
import { hubSiteTekst } from '@/lib/hub/tekst-site';
import type { Locale } from '@/lib/woningen';

// Kop en voet van de publieke hub op hub.moroww.com, in de donkere stijl van
// de productpagina (components/hub/product.css). Gebruikt door app/hub/(site).
// De kop is die van de eigenaarskant, met de eigen links van de hub eronder.

export function HubKop({ locale = 'nl' }: { locale?: Locale }) {
  const t = hubSiteTekst(locale).schil;
  return (
    <>
      <EigenaarsKop actief="hub" locale={locale} cta={{ href: hubPad(locale, '/aanmelden'), label: t.wordLid }} />
      <nav aria-label="hub" className="ve-sub">
        <div className="hp-wrap ve-sub-binnen">
          <Link href={hubPad(locale, '/#hoe')}>{t.hoe}</Link>
          <Link href={hubPad(locale, '/property-managers')}>{t.beheerders}</Link>
          <Link href={hubPad(locale, '/partner-worden')}>{t.partner}</Link>
          <Link href={hubPad(locale, '/inloggen')}>{t.inloggen}</Link>
        </div>
      </nav>
    </>
  );
}

export function HubVoet({ locale = 'nl' }: { locale?: Locale }) {
  const tel = site.contact.telefoon;
  return (
    <footer className="hp-voet">
      <div className="hp-wrap hp-voet-binnen">
        <nav aria-label="merkfamilie" className="hp-familie">
          <a href={`${SITE_URL}${eigenaarsPad('gasten', locale)}`}><Logo height={14} ink="#F4EFE9" /></a>
          <a href={`${SITE_URL}${eigenaarsPad('advisory', locale)}`}><MerkTeken merk="advisory" op="donker" size={16} /></a>
          <Link href={hubPad(locale, '/')}><MerkTeken merk="hub" op="donker" size={16} /></Link>
        </nav>
        <p>
          <span>{site.bedrijf}</span>
          <span>{site.ondernemingsnummer}</span>
          <a href={`tel:${tel.replace(/\s/g, '')}`}>{tel}</a>
          <a href={`${SITE_URL}${eigenaarsPad('privacy', locale)}`}>Privacy</a>
        </p>
      </div>
    </footer>
  );
}
