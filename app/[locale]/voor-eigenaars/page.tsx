import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { setRequestLocale } from 'next-intl/server'
import { Logo, MerkTeken, BLAADJES } from '@/components/merk/Logo'
import { ZHeld, ZSectie, ZSectieTwee, ZRegister } from '@/components/merk/Zwitsers'
import { ZSlides } from '@/components/merk/ZSlides'
import '@/components/merk/merk.css'
import '@/components/merk/zwitsers.css'

export const metadata: Metadata = {
  title: 'Voor eigenaars · hub, advisory en beheer',
  description:
    'moroww brengt eigenaars en beheerders samen met de juiste mensen rond hun huis: partners in de buurt, iemand die de weg kent, en gasten die bij het huis passen.',
  alternates: { canonical: 'https://www.moroww.com/voor-eigenaars' },
}

type Tak = { tab: string; merk: ReactNode; kleur: string; titel: string; tekst: string; punten: string[]; href: string; knop: string; foto: string; alt: string }

const takken: Tak[] = [
  {
    tab: 'de juiste partner',
    foto: '/images/standaard/V2-12.jpg',
    alt: 'Foto van het afgewerkte werk, als bewijs',
    merk: <MerkTeken merk="hub" op="licht" size={26} />,
    kleur: BLAADJES.hub,
    titel: 'de juiste partners rond je huis.',
    tekst: 'De hub brengt je samen met de professionals en de software die je huis versterken en je opbrengst verhogen, en met merken die een plek zoeken voor een shoot of om hun product te laten beleven. Moet er tussen twee gasten iets gebeuren? Wij lossen het op.',
    punten: ['vakmensen en experts in de buurt', 'softwarepartners voor je verhuur', 'merken: shoots en productbeleving in je huis'],
    href: 'https://hub.moroww.com',
    knop: 'naar moroww hub',
  },
  {
    tab: 'de juiste raad',
    foto: '/images/advisory-terras-zee.jpg',
    alt: 'Dakterras met zicht op zee bij een moroww-huis',
    merk: <MerkTeken merk="advisory" op="licht" size={26} />,
    kleur: BLAADJES.advisory,
    titel: 'iemand die de weg al kent.',
    tekst: 'Een vergunning, een opstart, een eigen boekingssite: elke vraag is anders. Je zit samen met iemand die het al deed, en krijgt een plan op papier: wat, wie, wanneer en wat het kost.',
    punten: ['een gesprek binnen twee werkdagen', 'het plan vooraf, zwart op wit', 'jij of wij voert het uit'],
    href: '/advisory',
    knop: 'naar moroww advisory',
  },
  {
    tab: 'de juiste gasten',
    foto: '/images/standaard/V2-40.jpg',
    alt: 'Een gast leest in bed in een moroww-huis',
    merk: <Logo height={22} />,
    kleur: BLAADJES.moroww,
    titel: 'gasten die bij je huis passen.',
    tekst: 'Liever alles uit handen? moroww verhuurt je huis voor je: listings, prijzen, gasten, schoonmaak en onderhoud. Aan gasten die weten waarvoor ze betalen.',
    punten: ['listings en prijzen', 'gasten, schoonmaak en onderhoud', 'je cijfers in een eigen portaal'],
    href: '/beheer',
    knop: 'over volledig beheer',
  },
]

const situaties = [
  { titel: 'tussen twee gasten moet er iets gebeuren.', tekst: 'In moroww hub vraag je het; wij plannen een partner in en volgen op.', href: 'https://hub.moroww.com' },
  { titel: 'mag ik hier wel verhuren?', tekst: 'moroww advisory zoekt uit wat geldt voor jouw adres en wat eerst moet.', href: '/advisory' },
  { titel: 'ik wil rechtstreeks boekingen.', tekst: 'Een eigen boekingswebsite voor je huis, in jouw naam, zonder platformcommissie.', href: '/advisory/website' },
  { titel: 'ik wil het niet zelf doen.', tekst: 'Gasten, prijzen, schoonmaak en onderhoud: moroww kan het volledige beheer van je huis overnemen. Wat dat inhoudt en kost, bespreken we in een eerste gesprek.', href: '/beheer' },
  { titel: 'ik beheer huizen voor anderen.', tekst: 'De hub voor beheerders: één aanspreekpunt voor al je huizen, en de academy voor je team.', href: 'https://hub.moroww.com/property-managers' },
  { titel: 'ik wil eerst zelf lezen.', tekst: 'Regels en belasting, wat een nacht kost, verzekering, de manieren om te verhuren. In gewone taal.', href: '/kennis' },
]

export default async function VoorEigenaarsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <div className="merk merk-moroww">
      <div className="z pt-16 md:pt-24">
        <div className="wrap">
          <ZHeld
            nr="voor eigenaars en beheerders"
            titel={<>de juiste mensen<br />rond je huis.</>}
            fotos={[{ src: '/images/over-hero.jpg', alt: 'Een gast komt binnen in de living van een moroww-huis' }]}
            lead="moroww brengt je samen met de partners, de raad en de gasten die bij je huis passen."
            acties={
              <>
                <a href="#takken" className="z-knop">wie we samenbrengen</a>
                <a href="https://calendar.app.google/BH8wYeA9AGf6KrUz7" target="_blank" rel="noopener noreferrer" className="z-link">plan een gesprek</a>
              </>
            }
          />

          <ZSectie id="takken" nr="hub, advisory, beheer" titel="wie we samenbrengen.">
            <ZSlides slides={takken} />
          </ZSectie>

          <ZSectieTwee nr="waar sta je?" titel="welke past bij jou." tekst="Zes vragen waar eigenaars mee komen, en bij wie je terechtkomt.">
            <ZRegister items={situaties} />
          </ZSectieTwee>

          <section className="z-sectie" data-mw-reveal>
            <div className="z-tegels">
              <div className="z-tegel-accent">
                <span className="z-nr" style={{ color: 'var(--ink)' }}>een gesprek</span>
                <span className="z-h3">liever eerst praten?</span>
                <span className="z-tekst">Over je huis en wat je wil bereiken. Je spreekt met Noam.</span>
                <a href="https://calendar.app.google/BH8wYeA9AGf6KrUz7" target="_blank" rel="noopener noreferrer" className="z-knop z-knop-donker" style={{ alignSelf: 'flex-start' }}>plan een gesprek</a>
              </div>
              <div>
                <span className="z-nr">dinsdag 15 december, 19.30 u.</span>
                <span className="z-h3">samen met andere eigenaars?</span>
                <span className="z-tekst">Een gratis webinar van 45 minuten: waar moroww naartoe gaat, en wat dat betekent voor wie verhuurt.</span>
                <Link href="/webinar" className="z-link" style={{ fontSize: 16 }}>meld je aan →</Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
