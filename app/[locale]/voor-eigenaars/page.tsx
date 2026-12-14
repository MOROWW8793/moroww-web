import Image from 'next/image'
import Link from 'next/link'
import { setRequestLocale } from 'next-intl/server'
import { Logo, BLAADJES } from '@/components/merk/Logo'
import { HUB_URL } from '@/lib/hub/adres'
import { siteMetadata } from '@/lib/seo/siteMetadata'
import '@/components/merk/merk.css'
import '@/components/hub/product.css'
import '@/components/merk/eigenaars.css'

// moroww voor eigenaars: de B2B-kant van moroww.com. Donker, in de stijl van de
// hub, zodat het verschil met de site voor gasten meteen duidelijk is. Drie
// manieren om samen te werken: hub, advisory, volledig beheer.
// Ontwerp: canvas "moroww hub · opstart na betaling", moroww.com voor eigenaars.

export const metadata = siteMetadata({
  titel: 'Voor eigenaars · hub, advisory en volledig beheer',
  beschrijving:
    'moroww brengt eigenaars en beheerders samen met de juiste mensen rond hun huis: partners die je huis draaiende houden, iemand die de weg al kent, en gasten die bij je huis passen.',
  pad: '/voor-eigenaars',
  ogBeeld: '/images/og-eigenaar.jpg',
})

const GESPREK = 'https://calendar.app.google/BH8wYeA9AGf6KrUz7'

function Blaadjes({ kleur, size = 34 }: { kleur: string; size?: number }) {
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

const pijl = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)

type Poort = { kleur: string; merk: string; titel: string; tekst: string; punten: string[]; prijs: string; knop: string; href: string; primair?: boolean }
const poorten: Poort[] = [
  {
    kleur: BLAADJES.hub,
    merk: 'moroww hub',
    titel: 'Je huis draaiende houden.',
    tekst: 'Moet er tussen twee gasten iets gebeuren? Vraag het in de hub. Wij kiezen de partner die het snelst kan en volgen op tot het geregeld is, met foto.',
    punten: ['Vakmensen en experts in de buurt', 'Je eigen vaste partners krijgen voorrang', 'Merken en software voor je verhuur'],
    prijs: 'Vanaf € 29,99 per maand per listing, excl. btw',
    knop: 'Word lid van de hub',
    href: `${HUB_URL}/aanmelden`,
    primair: true,
  },
  {
    kleur: BLAADJES.advisory,
    merk: 'moroww advisory',
    titel: 'Iemand die de weg al kent.',
    tekst: 'Een vergunning, een opstart, een eigen boekingssite, de verkoop van je woning of een vraag over btw. Je zit samen met iemand die het al deed en krijgt een plan op papier.',
    punten: ['Een gesprek binnen twee werkdagen', 'Het plan vooraf, zwart op wit', 'Jij of wij voert het uit'],
    prijs: 'Het plan en de prijs bespreken we vooraf',
    knop: 'Naar moroww advisory',
    href: '/advisory',
  },
  {
    kleur: BLAADJES.moroww,
    merk: 'Volledig beheer',
    titel: 'Gasten die bij je huis passen.',
    tekst: 'Liever alles uit handen? moroww verhuurt je huis voor je, aan gasten die weten waarvoor ze betalen.',
    punten: ['Listings en prijzen', 'Gasten, schoonmaak en onderhoud', 'Je cijfers in een eigen portaal'],
    prijs: 'Wat het inhoudt en kost, bespreken we in een eerste gesprek',
    knop: 'Over volledig beheer',
    href: '/beheer',
  },
]

const situaties = [
  { kleur: BLAADJES.hub, vraag: 'Tussen twee gasten moet er iets gebeuren.', wie: 'moroww hub', tekst: 'Je vraagt het, wij plannen een partner in en volgen op.', href: HUB_URL },
  { kleur: BLAADJES.advisory, vraag: 'Mag ik hier wel verhuren?', wie: 'moroww advisory', tekst: 'We zoeken uit wat geldt voor jouw adres en wat eerst moet.', href: '/advisory' },
  { kleur: BLAADJES.advisory, vraag: 'Ik wil rechtstreeks boekingen.', wie: 'moroww advisory', tekst: 'Een eigen boekingswebsite in jouw naam, zonder platformcommissie.', href: '/advisory/website' },
  { kleur: BLAADJES.moroww, vraag: 'Ik wil het niet zelf doen.', wie: 'Volledig beheer', tekst: 'Gasten, prijzen, schoonmaak en onderhoud nemen wij over.', href: '/beheer' },
  { kleur: BLAADJES.hub, vraag: 'Ik beheer huizen voor anderen.', wie: 'moroww hub voor beheerders', tekst: 'Eén aanspreekpunt voor al je huizen, en de academy voor je team.', href: `${HUB_URL}/property-managers` },
  { kleur: '#C9D6E8', vraag: 'Ik wil eerst zelf lezen.', wie: 'Kennis', tekst: 'Regels en belasting, wat een nacht kost, verzekering. In gewone taal.', href: '/kennis' },
]

export default async function VoorEigenaarsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  return (
    <div className="merk merk-moroww">
    <div className="hp ve">
      <div className="ve-balk">
        <div className="hp-wrap ve-balk-binnen">
          <span>Je bekijkt moroww voor eigenaars en beheerders.</span>
          <Link href="/">Op zoek naar een verblijf? Naar de huizen</Link>
        </div>
      </div>

      <header className="hp-kop">
        <div className="hp-wrap hp-kop-binnen ve-kop">
          <Link href="/" className="hp-logo" aria-label="moroww, naar de site voor gasten"><Logo ink="#ffffff" height={20} /></Link>
          <nav aria-label="Kies je kant" className="ve-kant">
            <Link href="/">Gasten</Link>
            <span aria-current="page">Eigenaars</span>
          </nav>
          <nav aria-label="Voor eigenaars" className="hp-nav">
            <a href={HUB_URL}>Hub</a>
            <Link href="/advisory">Advisory</Link>
            <Link href="/beheer">Volledig beheer</Link>
            <Link href="/kennis">Kennis</Link>
          </nav>
          <a href={`${HUB_URL}/inloggen`} className="hp-knop-lijn ve-inloggen">Inloggen</a>
        </div>
      </header>

      <section className="hp-held">
        <div className="hp-wrap ve-held">
          <div className="ve-held-tekst">
            <span className="ve-badge">Voor eigenaars en beheerders</span>
            <h1 className="hp-titel">De juiste mensen rond je huis.</h1>
            <p className="hp-lead">Partners die je huis draaiende houden, iemand die de weg al kent, en gasten die bij je huis passen. Jij kiest hoeveel je uit handen geeft.</p>
            <div className="ve-acties">
              <a href="#samenwerken" className="hp-knop">Kies wat bij je past</a>
              <a href={GESPREK} target="_blank" rel="noopener noreferrer" className="hp-knop-lijn">Plan een gesprek met Noam</a>
            </div>
          </div>
          <div className="ve-held-beeld">
            <div className="ve-foto">
              <Image src="/images/over-hero.jpg" alt="Een gast komt binnen in de living van een moroww-huis" fill priority sizes="(min-width: 1000px) 46vw, 100vw" style={{ objectFit: 'cover' }} />
            </div>
            <div className="ve-voorbeeld" aria-hidden="true">
              <span className="ve-klein">moroww hub · voorbeeld</span>
              <strong>Extra schoonmaak, Villa Duinzicht</strong>
              <span className="ve-status"><span />Ingepland morgen om 11u00</span>
              <span className="ve-klein">Binnen 2 uur een antwoord, ook als niemand kan.</span>
            </div>
          </div>
        </div>
      </section>

      <section id="samenwerken" className="ve-sectie">
        <div className="hp-wrap">
          <div className="ve-kop-tekst">
            <h2 className="hp-h2">Drie manieren om samen te werken.</h2>
            <p className="hp-intro">Van een vakman tussen twee gasten tot het volledige beheer. Je kan klein beginnen en later meer uit handen geven.</p>
          </div>
          <div className="ve-poorten">
            {poorten.map((p) => (
              <article key={p.merk} className="ve-poort">
                <div className="ve-poort-merk"><Blaadjes kleur={p.kleur} /><span>{p.merk}</span></div>
                <h3>{p.titel}</h3>
                <p>{p.tekst}</p>
                <ul>{p.punten.map((x) => <li key={x}><span style={{ background: p.kleur }} />{x}</li>)}</ul>
                <div className="ve-poort-voet">
                  <span className="ve-klein">{p.prijs}</span>
                  {p.href.startsWith('http') ? (
                    <a href={p.href} className={p.primair ? 'hp-knop' : 'hp-knop-lijn'}>{p.knop}{pijl}</a>
                  ) : (
                    <Link href={p.href} className={p.primair ? 'hp-knop' : 'hp-knop-lijn'}>{p.knop}{pijl}</Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ve-sectie" aria-labelledby="ve-waar">
        <div className="hp-wrap ve-waar">
          <div className="ve-kop-tekst ve-smal">
            <h2 id="ve-waar" className="hp-h2">Waar sta je?</h2>
            <p className="hp-intro">Zes vragen waar eigenaars mee komen, en bij wie je terechtkomt.</p>
          </div>
          <div className="ve-situaties">
            {situaties.map((s) => {
              const binnen = (
                <>
                  <span className="ve-vraag">{s.vraag}</span>
                  <span className="ve-wie"><span style={{ color: s.kleur }}><i style={{ background: s.kleur }} />{s.wie}</span><span className="ve-klein">{s.tekst}</span></span>
                  {pijl}
                </>
              )
              return s.href.startsWith('http') ? <a key={s.vraag} href={s.href}>{binnen}</a> : <Link key={s.vraag} href={s.href}>{binnen}</Link>
            })}
          </div>
        </div>
      </section>

      <section className="ve-sectie">
        <div className="hp-wrap ve-tegels">
          <div className="ve-tegel ve-tegel-gesprek">
            <Image src="/images/noam-portret.jpg" alt="Noam, oprichter van moroww" width={112} height={112} className="ve-portret" />
            <div>
              <h3>Liever eerst praten?</h3>
              <p>Over je huis en wat je wil bereiken. Je spreekt met Noam.</p>
              <a href={GESPREK} target="_blank" rel="noopener noreferrer" className="hp-knop">Plan een gesprek</a>
            </div>
          </div>
          <div className="ve-tegel">
            <span className="ve-klein">Dinsdag 15 december, 19u30 · gratis webinar</span>
            <h3>Samen met andere eigenaars?</h3>
            <p>45 minuten over waar moroww naartoe gaat, en wat dat betekent voor wie verhuurt.</p>
            <Link href="/webinar" className="ve-link">Meld je aan{pijl}</Link>
          </div>
        </div>
      </section>

      <footer className="ve-voet">
        <div className="hp-wrap ve-voet-binnen">
          <span className="ve-familie"><Blaadjes kleur={BLAADJES.moroww} size={26} /><Blaadjes kleur={BLAADJES.hub} size={26} /><Blaadjes kleur={BLAADJES.advisory} size={26} /><span>moroww · hub · advisory</span></span>
          <nav aria-label="Voet"><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link><Link href="/">Naar de huizen</Link></nav>
        </div>
      </footer>
    </div>
    </div>
  )
}
