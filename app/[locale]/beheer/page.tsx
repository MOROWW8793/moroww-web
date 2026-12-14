import Link from 'next/link'
import { setRequestLocale } from 'next-intl/server'
import { ContactForm } from '@/components/merk/ContactForm'
import { ZHeld, ZSectie, ZSectieTwee, ZRaster, ZTijdlijn, ZFaq, ZVink } from '@/components/merk/Zwitsers'
import { site } from '@/lib/merk/site'
import { EigenaarsKop, EigenaarsVoet } from '@/components/merk/EigenaarsKader'
import { siteMetadata } from '@/lib/seo/siteMetadata'
import { ServiceJsonLd } from '@/components/JsonLd'
import { liveWoningen, sortForCollectie } from '@/lib/woningen'
import '@/components/merk/merk.css'
import '@/components/merk/zwitsers.css'

export const metadata = siteMetadata({
  titel: 'Volledig beheer van je vakantiewoning',
  beschrijving:
    'Volledig beheer van je vakantiewoning door moroww, samen met zijn gecertificeerde partner: listings, prijzen, gasten, schoonmaak en onderhoud. moroww bewaakt de standaard.',
  pad: '/beheer',
  ogBeeld: '/images/og-eigenaar.jpg',
})

// Tarieven staan bewust niet op deze pagina: die bespreken we in het eerste
// gesprek (zie het tarieven-embargo in de projectinstructies).

const overnemen = [
  { titel: 'je listings', tekst: 'Op de platformen en op moroww.com, met foto\'s en teksten volgens de moroww-standaard.' },
  { titel: 'je prijzen', tekst: 'Per nacht bijgestuurd op seizoen, vraag en wat vergelijkbare huizen effectief halen.' },
  { titel: 'je gasten', tekst: 'Elke vraag, voor, tijdens en na het verblijf. In hun taal, ook \'s avonds en in het weekend.' },
  { titel: 'schoonmaak en linnen', tekst: 'Vaste partners, aan de standaard gehouden. Vers linnen bij elke wissel.' },
  { titel: 'onderhoud en techniek', tekst: 'Smart lock, sensoren, herstellingen. Wat stuk is, wordt hersteld voor een gast het merkt.' },
  { titel: 'je cijfers', tekst: 'Boekingen, bezetting en opbrengst, per maand, in je eigen portaal.' },
]

const stappen = [
  { titel: 'het gesprek', wanneer: 'eerst', tekst: 'Over je huis, wat je ermee wil, en wat je zelf wil blijven doen.' },
  { titel: 'het bezoek', wanneer: 'ter plaatse', tekst: 'We komen langs. Haalt je huis de standaard, dan krijgt het het label.' },
  { titel: 'de opstart', wanneer: 'enkele weken', tekst: 'Foto\'s, listings, techniek, partners voor schoonmaak en linnen.' },
  { titel: 'het beheer', wanneer: 'doorlopend', tekst: 'Wij verhuren samen met onze partner en bewaken de standaard. Jij volgt mee in je portaal.' },
]

const vanJou = [
  'je huis blijft van jou, je beslist mee over prijzen en regels',
  'je blokkeert zelf de nachten die je wil gebruiken',
  'je ziet elke boeking en elke review',
]

const faq: [string, string][] = [
  ['Wie beheert mijn huis?', 'moroww, samen met zijn gecertificeerde partner. moroww bewaakt de standaard over het beheer.'],
  ['Moet mijn huis het label hebben?', 'Ja. We beheren enkel huizen die de standaard halen. Het bezoek is de eerste stap.'],
  ['Wat kost het?', 'Dat hangt af van je huis en van wat je uit handen geeft. Je weet het na het eerste gesprek, vooraf.'],
  ['Kan ik een deel zelf blijven doen?', 'Ja. Wil je bijvoorbeeld zelf de gasten ontvangen, dan spreken we dat af.'],
  ['Kan ik later stoppen?', 'Ja. De voorwaarden daarvoor staan in de overeenkomst, die je vooraf leest.'],
]

export default async function BeheerPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const fotos = sortForCollectie(liveWoningen())
    .slice(0, 4)
    .map((w) => ({ src: w.heroFoto, alt: `${w.naam}, ${w.locatie}` }))

  return (
    <div className="merk merk-moroww">
      <ServiceJsonLd
        naam="volledig beheer via moroww"
        beschrijving="moroww neemt, samen met zijn gecertificeerde partner, het beheer van een vakantiewoning volledig over: listings, prijzen, gastencommunicatie, schoonmaak, linnen en onderhoud. moroww bewaakt de standaard over het beheer. De eigenaar volgt alles in een eigen portaal."
        url="https://www.moroww.com/beheer"
        soort="beheer van vakantiewoningen"
      />
      <div className="hp ve hp-warm tak-beheer">
      <EigenaarsKop actief="beheer" warm cta={{ href: '#aanvraag', label: 'Plan een gesprek' }} />
      <div className="z z-warm">
        <div className="wrap">
          <ZHeld
            nr="volledig beheer"
            titel={<>volledig beheer,<br />onder onze standaard.</>}
            fotos={fotos}
            lead="moroww neemt alles over, samen met zijn gecertificeerde partner: de listings, de prijzen, de gasten, de schoonmaak en het onderhoud. Wij bewaken de standaard. Jij volgt alles mee in je eigen portaal."
            acties={
              <>
                <a href="#aanvraag" className="z-knop">plan een gesprek</a>
                <a href="#wat" className="z-link">wat je uit handen geeft</a>
              </>
            }
            object={
              <figure className="z-object" style={{ margin: 0 }}>
                <div className="z-object-kop"><span>wat jij nog doet</span><span className="z-nr">jouw huis</span></div>
                {vanJou.map((t) => (
                  <div key={t} className="z-object-rij">
                    <ZVink />
                    <span>{t}</span>
                  </div>
                ))}
                <figcaption className="z-object-voet">De rest regelen wij, samen met onze gecertificeerde partner. Wij bewaken de standaard.</figcaption>
              </figure>
            }
          />

          <ZSectie id="wat" nr="wat je uit handen geeft" titel="alles tussen boeking en vertrek.">
            <ZRaster items={overnemen} />
          </ZSectie>

          <ZSectie nr="van gesprek tot beheer" titel="zo starten we.">
            <ZTijdlijn items={stappen} />
          </ZSectie>

          <ZSectieTwee nr="vaak gevraagd" titel="kort beantwoord.">
            <ZFaq items={faq} />
          </ZSectieTwee>

          <ZSectieTwee
            id="aanvraag"
            nr="aanvraag"
            titel="vertel ons over je huis."
            tekst="Wat het kost, hangt af van je huis en van wat je uit handen geeft. Dat bespreken we in een eerste gesprek."
            extra={
              <p className="z-tekst" style={{ fontWeight: 400, lineHeight: 1.7 }}>
                {site.contact.naam}
                <br />
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
                <br />
                <a href={`tel:${site.contact.telefoon.replace(/\s/g, '')}`}>{site.contact.telefoon}</a>
                <br />
                <Link href="https://hub.moroww.com" className="z-link" style={{ fontSize: 15 }}>liever zelf verhuren? naar moroww hub</Link>
              </p>
            }
          >
            <ContactForm
              merk="moroww"
              soort="beheer"
              knop="plan een gesprek"
              velden={[
                { naam: 'naam', label: 'naam', verplicht: true },
                { naam: 'email', label: 'e-mail', type: 'email', verplicht: true },
                { naam: 'telefoon', label: 'telefoon', type: 'tel' },
                { naam: 'adres', label: 'waar staat je huis', verplicht: true },
                { naam: 'wie_verhuurt', label: 'wie verhuurt vandaag', type: 'select', opties: ['ik zelf', 'een beheerder', 'nog niemand'] },
                { naam: 'bericht', label: 'iets dat we moeten weten', type: 'textarea' },
              ]}
            />
          </ZSectieTwee>
        </div>
      </div>
      <EigenaarsVoet />
      </div>
    </div>
  )
}
