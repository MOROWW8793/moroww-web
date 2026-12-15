import Link from 'next/link'
import { Logo, BLAADJES } from '@/components/merk/Logo'
import { SITE_URL } from '@/lib/hub/adres'
import { eigenaarsPad, hubAdres, type EigenaarsPad } from '@/lib/eigenaars/taal'
import type { Locale } from '@/lib/woningen'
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

const T = {
  nl: {
    balk: 'Je bekijkt moroww voor eigenaars en beheerders.', naarHuizen: 'Op zoek naar een verblijf? Naar de huizen',
    logoOverzicht: 'moroww, naar het overzicht voor eigenaars', logoGasten: 'moroww, naar de site voor gasten',
    kant: 'Kies je kant', gasten: 'Gasten', eigenaars: 'Eigenaars', nav: 'Voor eigenaars',
    beheer: 'Volledig beheer', kennis: 'Kennis', inloggen: 'Inloggen',
    voet: 'Voet', voorEigenaars: 'Voor eigenaars', contact: 'Contact', privacy: 'Privacy', huizen: 'Naar de huizen',
  },
  en: {
    balk: 'You are viewing moroww for owners and managers.', naarHuizen: 'Looking for a stay? To the homes',
    logoOverzicht: 'moroww, to the overview for owners', logoGasten: 'moroww, to the site for guests',
    kant: 'Choose your side', gasten: 'Guests', eigenaars: 'Owners', nav: 'For owners',
    beheer: 'Full management', kennis: 'Kennis', inloggen: 'Log in',
    voet: 'Footer', voorEigenaars: 'For owners', contact: 'Contact', privacy: 'Privacy', huizen: 'To the homes',
  },
  fr: {
    balk: 'Vous consultez moroww pour les propriétaires et les gestionnaires.', naarHuizen: 'Vous cherchez un séjour ? Vers les maisons',
    logoOverzicht: 'moroww, vers l’aperçu pour les propriétaires', logoGasten: 'moroww, vers le site pour les voyageurs',
    kant: 'Choisissez votre côté', gasten: 'Voyageurs', eigenaars: 'Propriétaires', nav: 'Pour les propriétaires',
    beheer: 'Gestion complète', kennis: 'Kennis', inloggen: 'Se connecter',
    voet: 'Pied de page', voorEigenaars: 'Pour les propriétaires', contact: 'Contact', privacy: 'Confidentialité', huizen: 'Vers les maisons',
  },
} as const

// De hub draait op een eigen domein (hub.moroww.com). Daar wijzen de links
// naar de andere takken met het volledige adres terug naar moroww.com, zodat
// je vanuit de hub even vlot wisselt als op de rest van de eigenaarskant.
// De kennisbank bestaat alleen in het Nederlands en staat daarom niet in de
// Engelse en Franse kop.
export function EigenaarsKop({ actief, cta, warm = false, locale = 'nl' }: { actief?: Tak; cta?: { href: string; label: string }; warm?: boolean; locale?: Locale }) {
  const hier = (t: Tak) => (actief === t ? ('page' as const) : undefined)
  const opHub = actief === 'hub'
  const t = T[locale]
  const Naar = ({ naar, ...rest }: { naar: EigenaarsPad; className?: string; 'aria-label'?: string; 'aria-current'?: 'page'; children: React.ReactNode }) => {
    const href = eigenaarsPad(naar, locale)
    return opHub ? <a href={`${SITE_URL}${href}`} {...rest} /> : <Link href={href} {...rest} />
  }
  return (
    <>
      <div className="ve-balk">
        <div className="hp-wrap ve-balk-binnen">
          <span>{t.balk}</span>
          <Naar naar="gasten">{t.naarHuizen}</Naar>
          {actief !== 'kennis' && (
            <span className="ve-talen">
              {(['nl', 'en', 'fr'] as const).filter((code) => code !== locale).map((code) => (
                <a key={code} href={opHub ? hubAdres(code) : eigenaarsPad(actief === 'advisory' ? 'advisory' : actief === 'beheer' ? 'beheer' : 'overzicht', code)} lang={code} hrefLang={code}>{code.toUpperCase()}</a>
              ))}
            </span>
          )}
        </div>
      </div>

      <header className="hp-kop">
        <div className="hp-wrap hp-kop-binnen ve-kop">
          <Naar naar={actief ? 'overzicht' : 'gasten'} className="hp-logo" aria-label={actief ? t.logoOverzicht : t.logoGasten}><Logo ink={warm ? '#1A1A1A' : '#ffffff'} height={20} /></Naar>
          <nav aria-label={t.kant} className="ve-kant">
            <Naar naar="gasten">{t.gasten}</Naar>
            {actief ? <Naar naar="overzicht" className="ve-kant-aan">{t.eigenaars}</Naar> : <span aria-current="page">{t.eigenaars}</span>}
          </nav>
          <nav aria-label={t.nav} className="hp-nav">
            {opHub ? <Link href={locale === 'nl' ? '/' : `/${locale}`} aria-current="page">Hub</Link> : <a href={hubAdres(locale)}>Hub</a>}
            <Naar naar="advisory" aria-current={hier('advisory')}>Advisory</Naar>
            <Naar naar="beheer" aria-current={hier('beheer')}>{t.beheer}</Naar>
            {locale === 'nl' && (opHub ? <a href={`${SITE_URL}/kennis`}>{t.kennis}</a> : <Link href="/kennis" aria-current={hier('kennis')}>{t.kennis}</Link>)}
          </nav>
          {cta ? (
            <Link href={cta.href} className={opHub ? 'hp-knop hp-knop-klein' : 'hp-knop hp-knop-klein ve-tak-knop'}>{cta.label}</Link>
          ) : (
            <a href={hubAdres(locale, '/inloggen')} className="hp-knop-lijn ve-inloggen">{t.inloggen}</a>
          )}
        </div>
      </header>
    </>
  )
}

export function EigenaarsVoet({ locale = 'nl' }: { locale?: Locale }) {
  const t = T[locale]
  return (
    <footer className="ve-voet">
      <div className="hp-wrap ve-voet-binnen">
        <span className="ve-familie"><Blaadjes kleur={BLAADJES.moroww} size={26} /><Blaadjes kleur={BLAADJES.hub} size={26} /><Blaadjes kleur={BLAADJES.advisory} size={26} /><span>moroww · hub · advisory</span></span>
        <nav aria-label={t.voet}><Link href={eigenaarsPad('overzicht', locale)}>{t.voorEigenaars}</Link><Link href={eigenaarsPad('contact', locale)}>{t.contact}</Link><Link href={eigenaarsPad('privacy', locale)}>{t.privacy}</Link><Link href={eigenaarsPad('gasten', locale)}>{t.huizen}</Link></nav>
      </div>
    </footer>
  )
}
