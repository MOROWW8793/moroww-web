import Link from 'next/link'
import { Logo, BLAADJES } from '@/components/merk/Logo'
import { HUB_URL, SITE_URL } from '@/lib/hub/adres'
import '@/components/hub/product.css'
import '@/components/merk/eigenaars.css'

// Kop en voet van de kant voor eigenaars (dec 2026): één donker kader in de
// stijl van de hub, gedeeld door /voor-eigenaars, advisory, volledig beheer en
// de kennisbank. De tak waar je bent kleurt mee via .tak-<naam> op de .hp-wrapper.

export type Tak = 'hub' | 'advisory' | 'beheer' | 'kennis'

export function Blaadjes({ kleur, size = 34 }: { kleur: string; size?: number }) {
  return (
    <svg viewBox="0 0 241 153" width={size} height={Math.round((size * 153) / 241)} aria-hidden="true" style={{ flex: 'none' }}>
      <g fill={kleur}>
        <ellipse cx="44.076" cy="128.483" rx="22.275" ry="44.887" transform="translate(-90.931 143.433) rotate(-77.384)" />
        <path d="M83.973,58.421c13.713,21.956,17.027,45.293,7.403,52.124-9.624,6.831-28.542-5.43-42.255-27.386-13.713-21.956-17.027-45.293-7.403-52.124,9.624-6.831,28.542,5.43,42.255,27.386Z" />
        <ellipse cx="120.703" cy="47.007" rx="47.615" ry="20.999" transform="translate(52.972 157.422) rotate(-79.753)" />
        <path d="M186.441,89.675c-20.561,14.595-42.432,18.095-48.85,7.818-6.418-10.277,5.046-30.439,25.607-45.034,20.561-14.595,42.432-18.095,48.85-7.818,6.418,10.277-5.046,30.439-25.607,45.034Z" />
        <ellipse cx="197.196" cy="128.875" rx="22.275" ry="44.887" transform="translate(28.363 293.163) rotate(-77.384)" />
      </g>
    </svg>
  )
}

// De hub draait op een eigen domein (hub.moroww.com). Daar wijzen de links
// naar de andere takken met het volledige adres terug naar moroww.com, zodat
// je vanuit de hub even vlot wisselt als op de rest van de eigenaarskant.
export function EigenaarsKop({ actief, cta, warm = false }: { actief?: Tak; cta?: { href: string; label: string }; warm?: boolean }) {
  const hier = (t: Tak) => (actief === t ? ('page' as const) : undefined)
  const opHub = actief === 'hub'
  const Naar = ({ href, ...rest }: { href: string; className?: string; 'aria-label'?: string; 'aria-current'?: 'page'; children: React.ReactNode }) =>
    opHub ? <a href={`${SITE_URL}${href}`} {...rest} /> : <Link href={href} {...rest} />
  return (
    <>
      <div className="ve-balk">
        <div className="hp-wrap ve-balk-binnen">
          <span>Je bekijkt moroww voor eigenaars en beheerders.</span>
          <Naar href="/">Op zoek naar een verblijf? Naar de huizen</Naar>
        </div>
      </div>

      <header className="hp-kop">
        <div className="hp-wrap hp-kop-binnen ve-kop">
          <Naar href={actief ? '/voor-eigenaars' : '/'} className="hp-logo" aria-label={actief ? 'moroww, naar het overzicht voor eigenaars' : 'moroww, naar de site voor gasten'}><Logo ink={warm ? '#1A1A1A' : '#ffffff'} height={20} /></Naar>
          <nav aria-label="Kies je kant" className="ve-kant">
            <Naar href="/">Gasten</Naar>
            {actief ? <Naar href="/voor-eigenaars" className="ve-kant-aan">Eigenaars</Naar> : <span aria-current="page">Eigenaars</span>}
          </nav>
          <nav aria-label="Voor eigenaars" className="hp-nav">
            {opHub ? <Link href="/" aria-current="page">Hub</Link> : <a href={HUB_URL}>Hub</a>}
            <Naar href="/advisory" aria-current={hier('advisory')}>Advisory</Naar>
            <Naar href="/beheer" aria-current={hier('beheer')}>Volledig beheer</Naar>
            <Naar href="/kennis" aria-current={hier('kennis')}>Kennis</Naar>
          </nav>
          {cta ? (
            <Link href={cta.href} className={opHub ? 'hp-knop hp-knop-klein' : 'hp-knop hp-knop-klein ve-tak-knop'}>{cta.label}</Link>
          ) : (
            <a href={`${HUB_URL}/inloggen`} className="hp-knop-lijn ve-inloggen">Inloggen</a>
          )}
        </div>
      </header>
    </>
  )
}

export function EigenaarsVoet() {
  return (
    <footer className="ve-voet">
      <div className="hp-wrap ve-voet-binnen">
        <span className="ve-familie"><Blaadjes kleur={BLAADJES.moroww} size={26} /><Blaadjes kleur={BLAADJES.hub} size={26} /><Blaadjes kleur={BLAADJES.advisory} size={26} /><span>moroww · hub · advisory</span></span>
        <nav aria-label="Voet"><Link href="/voor-eigenaars">Voor eigenaars</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link><Link href="/">Naar de huizen</Link></nav>
      </div>
    </footer>
  )
}
