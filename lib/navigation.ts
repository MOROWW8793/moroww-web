export type NavHref =
  | '/'
  | '/collectie'
  | '/over-moroww'
  | '/de-standaard'
  | '/moroww-os'
  | '/the-shore'
  | '/the-fields'
  | '/eigenaar-worden'
  | '/beheer'
  | '/voor-eigenaars'
  | '/partners'
  | '/contact'
  | '/privacy'
  | '/vergelijking'

export type NavLabelKey =
  | 'home'
  | 'collection'
  | 'about'
  | 'standard'
  | 'partners'
  | 'for_owners'
  | 'contact'
  | 'privacy'

export type NavItem = {
  labelKey: NavLabelKey
  href: NavHref
}

// Nav-structuur splitst gast en eigenaar. Bouwspec stap 5A.
//
// Gastenkant komt links: waar de collectie is, waar de standaard uitgelegd
// wordt, wie moroww is. Alles wat een gast nodig heeft om te kiezen.
//
// Eigenaarskant zit als ééne ingang rechts, met een dropdown naar de vier
// kennispagina's en de eigenaars-landing zelf. Vanuit hier vindt Google én
// een bezoeker het volledige kennis-cluster.
//
// 'partners' is uit de nav gehaald. De route blijft bestaan en blijft
// bereikbaar via de voettekst; op de site moet partners bewijsmateriaal
// zijn op /over-moroww, geen bestemming.
// Nov 2026: de standaard en over moroww uit de bovenste navigatie gehaald.
// De pagina's blijven bestaan en staan in de voettekst.
export const gastenNavItems: NavItem[] = [
  { labelKey: 'collection', href: '/collectie' },
]

// Legacy — mainNavItems blijft geëxporteerd voor backwards-compat.
// Gebruik in nieuwe code `gastenNavItems`.
export const mainNavItems: NavItem[] = gastenNavItems

// Dropdown onder "voor eigenaars ▾". Elk item krijgt een korte toelichting
// in type-audit onder de titel; die staat hier bij het item zodat we op één
// plek kunnen wijzigen.
export interface EigenaarDropdownItem {
  titel: string
  toelichting: string
  /** Optionele EN-variant van de toelichting. Als leeg gelaten, valt de
   *  Navbar terug op de NL-tekst (de overige items op /kennis zijn
   *  NL-only inhoud, daar heeft een EN-variant geen doel). */
  toelichtingEn?: string
  href: string
  /** kleur van het blaadje van de tak */
  kleur?: string
}
// Drie ingangen, één per tak van de merkfamilie. De kennisartikels staan
// niet meer los in het menu: ze zitten samen achter "kennis voor eigenaars"
// onderaan het paneel (→ /kennis), net als in de voettekst.
export const eigenaarDropdown: EigenaarDropdownItem[] = [
  {
    titel: 'moroww hub',
    toelichting: 'vakmensen, software en merken rond je huis',
    toelichtingEn: 'trades, software and brands around your home',
    href: 'https://hub.moroww.com',
    kleur: '#7fa0c9',
  },
  {
    titel: 'moroww advisory',
    toelichting: 'vergunning, opstart en je eigen website',
    toelichtingEn: 'permits, set-up and your own website',
    href: '/advisory',
    kleur: '#F2C94C',
  },
  {
    titel: 'volledig beheer',
    toelichting: 'wij verhuren je huis, samen met onze partner',
    toelichtingEn: 'we rent out your home, together with our partner',
    href: '/beheer',
    kleur: '#fea05e',
  },
]

// (De vroegere kennisLinks-array is verwijderd. De voettekst toont sinds
//  deze stap één samengevouwen link "kennis voor eigenaars → /kennis".
//  De hub op /kennis toont alle artikels.)

export const footerNavItems: NavItem[] = [
  { labelKey: 'home',       href: '/' },
  { labelKey: 'collection', href: '/collectie' },
  { labelKey: 'about',      href: '/over-moroww' },
  { labelKey: 'standard',   href: '/de-standaard' },
  { labelKey: 'for_owners', href: '/voor-eigenaars' },
  { labelKey: 'partners',   href: '/partners' },
  { labelKey: 'contact',    href: '/contact' },
  { labelKey: 'privacy',    href: '/privacy' },
]

// Voettekst-kolommen. Elke link verwijst naar een messages-key onder de
// footer-namespace zodat NL en EN hetzelfde array delen en de vertaling
// uit één plek komt (messages/{nl,en}.json → "footer.*").
export type FooterLabelKey =
  | 'collection'
  | 'the_shore'
  | 'the_fields'
  | 'standard'
  | 'about'
  | 'partners'
  | 'for_owners'
  | 'knowledge_for_owners'
  | 'management'
  | 'the_label'
  | 'how'
  | 'hub'
  | 'contact'
  | 'calendar_link'
  | 'privacy'
  | 'terms'

export interface FooterLink {
  labelKey: FooterLabelKey
  href: string
  extern?: boolean
}

// Voettekst · drie kolommen, één per publiek.
//   verblijven     → gasten: alles om een huis te kiezen
//   voor eigenaars → het overzicht, beheer, kennis en een gesprek
//   moroww         → het merk en de twee andere takken (advisory, hub)
// Juridisch, cookies en socials staan in de onderste balk, niet in een kolom.
// /partners blijft bestaan maar staat niet meer in de voettekst: partners
// leven in de hub.
export type FooterKolomKey = 'column_stays' | 'column_for_owners' | 'column_moroww'

export interface FooterKolom {
  titelKey: FooterKolomKey
  links: FooterLink[]
}

export const footerKolommen: FooterKolom[] = [
  {
    titelKey: 'column_stays',
    links: [
      { labelKey: 'collection', href: '/collectie' },
      { labelKey: 'the_shore',  href: '/the-shore' },
      { labelKey: 'the_fields', href: '/the-fields' },
      { labelKey: 'standard',   href: '/de-standaard' },
    ],
  },
  {
    titelKey: 'column_for_owners',
    links: [
      { labelKey: 'for_owners',           href: '/voor-eigenaars' },
      { labelKey: 'management',           href: '/beheer' },
      { labelKey: 'knowledge_for_owners', href: '/kennis' },
      {
        labelKey: 'calendar_link',
        href: 'https://calendar.app.google/BH8wYeA9AGf6KrUz7',
        extern: true,
      },
    ],
  },
  {
    titelKey: 'column_moroww',
    links: [
      { labelKey: 'about',   href: '/over-moroww' },
      { labelKey: 'how',     href: '/advisory' },
      { labelKey: 'hub',     href: 'https://hub.moroww.com' },
      { labelKey: 'contact', href: '/contact' },
    ],
  },
]

// Onderste balk
export const footerJuridisch: FooterLink[] = [
  { labelKey: 'privacy', href: '/privacy' },
  { labelKey: 'terms',   href: '/voorwaarden' },
]

// NL-only pagina's: taalwissel-knop is verborgen op deze pagina's, want
// een taalwissel die naar een 404 of home leidt suggereert dat er iets stuk is.
export const nlOnlyRoutes: NavHref[] = [
  '/beheer',
  '/voor-eigenaars',
  '/vergelijking',
  '/privacy',
]

// De kant voor eigenaars (B2B) heeft een eigen donkere kop en voet in de stijl
// van de hub. Daar tonen de kop en voet van de site voor gasten niet.
export function isEigenaarsPad(pathname: string): boolean {
  return /^\/(voor-eigenaars|beheer)\/?$/.test(pathname.replace(/^\/en(?=\/)/, ''))
}

// Pagina's mét een foto-hero die onder de navbar doorloopt. Op alle andere
// pagina's start de Navbar meteen in 'scrolled' state (blush, donker logo).
// Pandpagina, afrekenen en bevestiging openen allemaal met een foto tot bovenaan.
export function isDarkHeroPath(pathname: string): boolean {
  // Home heeft sinds nov 2026 een foto-slideshow als hero.
  if (pathname === '/' || pathname === '') return true
  // /collectie heeft net als de pandpagina's een slideshow onder de navbar.
  if (/\/(collectie|collection)\/?$/.test(pathname)) return true
  // Streekpagina's en de eigenaarspagina's openen met een foto over de volle breedte.
  if (/^\/(the-shore|the-fields)\/?$/.test(pathname.replace(/^\/en(?=\/)/, ''))) return true
  // De pandpagina zelf opent sinds dec 2026 met een lichte kop en een fotomozaïek;
  // de stappen erna (boeken, bevestigd) openen nog met een foto.
  return /\/(collectie|collection)\/[^/]+\/(boeken|book|bevestigd|confirmed)\/?$/.test(pathname)
}
