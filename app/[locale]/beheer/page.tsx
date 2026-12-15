import { setRequestLocale } from 'next-intl/server'
import { ContactForm } from '@/components/merk/ContactForm'
import { ZHeld, ZSectie, ZSectieTwee, ZRaster, ZTijdlijn, ZFaq, ZVink } from '@/components/merk/Zwitsers'
import { site } from '@/lib/merk/site'
import { EigenaarsKop, EigenaarsVoet } from '@/components/merk/EigenaarsKader'
import { siteMetadata } from '@/lib/seo/siteMetadata'
import { ServiceJsonLd } from '@/components/JsonLd'
import { liveWoningen, sortForCollectie, type Locale } from '@/lib/woningen'
import { eigenaarsPad, hubAdres, naarLocale } from '@/lib/eigenaars/taal'
import '@/components/merk/merk.css'
import '@/components/merk/zwitsers.css'

// Tarieven staan bewust niet op deze pagina: die bespreken we in het eerste
// gesprek (zie het tarieven-embargo in de projectinstructies).

type Item = { titel: string; tekst: string }
type Stap = { titel: string; wanneer: string; tekst: string }

interface Tekst {
  metaTitel: string
  metaBeschrijving: string
  dienstNaam: string
  dienstBeschrijving: string
  dienstSoort: string
  cta: string
  nr: string
  titel: [string, string]
  lead: string
  knopGesprek: string
  linkWat: string
  objectKop: [string, string]
  vanJou: string[]
  objectVoet: string
  watNr: string
  watTitel: string
  overnemen: Item[]
  stappenNr: string
  stappenTitel: string
  stappen: Stap[]
  faqNr: string
  faqTitel: string
  faq: [string, string][]
  aanvraagNr: string
  aanvraagTitel: string
  aanvraagTekst: string
  hubLink: string
  velden: { naam: string; email: string; telefoon: string; adres: string; wie: string; wieOpties: string[]; bericht: string }
}

const TEKST: Record<Locale, Tekst> = {
  nl: {
    metaTitel: 'Volledig beheer van je vakantiewoning',
    metaBeschrijving:
      'Volledig beheer van je vakantiewoning door moroww, samen met zijn gecertificeerde partner: listings, prijzen, gasten, schoonmaak en onderhoud. moroww bewaakt de standaard.',
    dienstNaam: 'volledig beheer via moroww',
    dienstBeschrijving:
      'moroww neemt, samen met zijn gecertificeerde partner, het beheer van een vakantiewoning volledig over: listings, prijzen, gastencommunicatie, schoonmaak, linnen en onderhoud. moroww bewaakt de standaard over het beheer. De eigenaar volgt alles in een eigen portaal.',
    dienstSoort: 'beheer van vakantiewoningen',
    cta: 'Plan een gesprek',
    nr: 'volledig beheer',
    titel: ['volledig beheer,', 'onder onze standaard.'],
    lead: 'moroww neemt alles over, samen met zijn gecertificeerde partner: de listings, de prijzen, de gasten, de schoonmaak en het onderhoud. Wij bewaken de standaard. Jij volgt alles mee in je eigen portaal.',
    knopGesprek: 'plan een gesprek',
    linkWat: 'wat je uit handen geeft',
    objectKop: ['wat jij nog doet', 'jouw huis'],
    vanJou: [
      'je huis blijft van jou, je beslist mee over prijzen en regels',
      'je blokkeert zelf de nachten die je wil gebruiken',
      'je ziet elke boeking en elke review',
    ],
    objectVoet: 'De rest regelen wij, samen met onze gecertificeerde partner. Wij bewaken de standaard.',
    watNr: 'wat je uit handen geeft',
    watTitel: 'alles tussen boeking en vertrek.',
    overnemen: [
      { titel: 'je listings', tekst: 'Op de platformen en op moroww.com, met foto\'s en teksten volgens de moroww-standaard.' },
      { titel: 'je prijzen', tekst: 'Per nacht bijgestuurd op seizoen, vraag en wat vergelijkbare huizen effectief halen.' },
      { titel: 'je gasten', tekst: 'Elke vraag, voor, tijdens en na het verblijf. In hun taal, ook \'s avonds en in het weekend.' },
      { titel: 'schoonmaak en linnen', tekst: 'Vaste partners, aan de standaard gehouden. Vers linnen bij elke wissel.' },
      { titel: 'onderhoud en techniek', tekst: 'Smart lock, sensoren, herstellingen. Wat stuk is, wordt hersteld voor een gast het merkt.' },
      { titel: 'je cijfers', tekst: 'Boekingen, bezetting en opbrengst, per maand, in je eigen portaal.' },
    ],
    stappenNr: 'van gesprek tot beheer',
    stappenTitel: 'zo starten we.',
    stappen: [
      { titel: 'het gesprek', wanneer: 'eerst', tekst: 'Over je huis, wat je ermee wil, en wat je zelf wil blijven doen.' },
      { titel: 'het bezoek', wanneer: 'ter plaatse', tekst: 'We komen langs. Haalt je huis de standaard, dan krijgt het het label.' },
      { titel: 'de opstart', wanneer: 'enkele weken', tekst: 'Foto\'s, listings, techniek, partners voor schoonmaak en linnen.' },
      { titel: 'het beheer', wanneer: 'doorlopend', tekst: 'Wij verhuren samen met onze partner en bewaken de standaard. Jij volgt mee in je portaal.' },
    ],
    faqNr: 'vaak gevraagd',
    faqTitel: 'kort beantwoord.',
    faq: [
      ['Wie beheert mijn huis?', 'moroww, samen met zijn gecertificeerde partner. moroww bewaakt de standaard over het beheer.'],
      ['Moet mijn huis het label hebben?', 'Ja. We beheren enkel huizen die de standaard halen. Het bezoek is de eerste stap.'],
      ['Wat kost het?', 'Dat hangt af van je huis en van wat je uit handen geeft. Je weet het na het eerste gesprek, vooraf.'],
      ['Kan ik een deel zelf blijven doen?', 'Ja. Wil je bijvoorbeeld zelf de gasten ontvangen, dan spreken we dat af.'],
      ['Kan ik later stoppen?', 'Ja. De voorwaarden daarvoor staan in de overeenkomst, die je vooraf leest.'],
    ],
    aanvraagNr: 'aanvraag',
    aanvraagTitel: 'vertel ons over je huis.',
    aanvraagTekst: 'Wat het kost, hangt af van je huis en van wat je uit handen geeft. Dat bespreken we in een eerste gesprek.',
    hubLink: 'liever zelf verhuren? naar moroww hub',
    velden: { naam: 'naam', email: 'e-mail', telefoon: 'telefoon', adres: 'waar staat je huis', wie: 'wie verhuurt vandaag', wieOpties: ['ik zelf', 'een beheerder', 'nog niemand'], bericht: 'iets dat we moeten weten' },
  },
  en: {
    metaTitel: 'Full management of your holiday home',
    metaBeschrijving:
      'Full management of your holiday home by moroww, together with its certified partner: listings, prices, guests, cleaning and maintenance. moroww guards the standard.',
    dienstNaam: 'full management through moroww',
    dienstBeschrijving:
      'moroww, together with its certified partner, takes over the management of a holiday home entirely: listings, prices, guest communication, cleaning, linen and maintenance. moroww guards the standard over the management. The owner follows everything in a portal of their own.',
    dienstSoort: 'holiday home management',
    cta: 'Plan a call',
    nr: 'full management',
    titel: ['full management,', 'under our standard.'],
    lead: 'moroww takes over everything, together with its certified partner: the listings, the prices, the guests, the cleaning and the maintenance. We guard the standard. You follow it all in your own portal.',
    knopGesprek: 'plan a call',
    linkWat: 'what you hand over',
    objectKop: ['what you still do', 'your home'],
    vanJou: [
      'your home stays yours, you have a say in prices and rules',
      'you block the nights you want to use yourself',
      'you see every booking and every review',
    ],
    objectVoet: 'We take care of the rest, together with our certified partner. We guard the standard.',
    watNr: 'what you hand over',
    watTitel: 'everything between booking and departure.',
    overnemen: [
      { titel: 'your listings', tekst: 'On the platforms and on moroww.com, with photos and texts to the moroww standard.' },
      { titel: 'your prices', tekst: 'Adjusted per night to season, demand and what comparable homes actually achieve.' },
      { titel: 'your guests', tekst: 'Every question, before, during and after the stay. In their language, evenings and weekends too.' },
      { titel: 'cleaning and linen', tekst: 'Regular partners, held to the standard. Fresh linen at every turnover.' },
      { titel: 'maintenance and technology', tekst: 'Smart lock, sensors, repairs. What is broken gets fixed before a guest notices.' },
      { titel: 'your figures', tekst: 'Bookings, occupancy and revenue, per month, in your own portal.' },
    ],
    stappenNr: 'from first call to management',
    stappenTitel: 'this is how we start.',
    stappen: [
      { titel: 'the conversation', wanneer: 'first', tekst: 'About your home, what you want with it, and what you want to keep doing yourself.' },
      { titel: 'the visit', wanneer: 'on site', tekst: 'We come by. If your home meets the standard, it receives the label.' },
      { titel: 'the start-up', wanneer: 'a few weeks', tekst: 'Photos, listings, technology, partners for cleaning and linen.' },
      { titel: 'the management', wanneer: 'ongoing', tekst: 'We rent out together with our partner and guard the standard. You follow along in your portal.' },
    ],
    faqNr: 'often asked',
    faqTitel: 'briefly answered.',
    faq: [
      ['Who manages my home?', 'moroww, together with its certified partner. moroww guards the standard over the management.'],
      ['Does my home need the label?', 'Yes. We only manage homes that meet the standard. The visit is the first step.'],
      ['What does it cost?', 'That depends on your home and on what you hand over. You know it after the first conversation, in advance.'],
      ['Can I keep doing part of it myself?', 'Yes. If you want to welcome the guests yourself, for example, we agree on that.'],
      ['Can I stop later?', 'Yes. The conditions for that are in the agreement, which you read beforehand.'],
    ],
    aanvraagNr: 'request',
    aanvraagTitel: 'tell us about your home.',
    aanvraagTekst: 'What it costs depends on your home and on what you hand over. We discuss that in a first conversation.',
    hubLink: 'prefer to rent out yourself? to moroww hub',
    velden: { naam: 'name', email: 'email', telefoon: 'phone', adres: 'where is your home', wie: 'who rents it out today', wieOpties: ['I do', 'a manager', 'nobody yet'], bericht: 'anything we should know' },
  },
  fr: {
    metaTitel: 'Gestion complète de votre maison de vacances',
    metaBeschrijving:
      'Gestion complète de votre maison de vacances par moroww, avec son partenaire certifié : annonces, prix, voyageurs, nettoyage et entretien. moroww veille au standard.',
    dienstNaam: 'gestion complète via moroww',
    dienstBeschrijving:
      'moroww, avec son partenaire certifié, reprend entièrement la gestion d’une maison de vacances : annonces, prix, communication avec les voyageurs, nettoyage, linge et entretien. moroww veille au standard de la gestion. Le propriétaire suit tout dans son propre portail.',
    dienstSoort: 'gestion de maisons de vacances',
    cta: 'Planifier un entretien',
    nr: 'gestion complète',
    titel: ['gestion complète,', 'sous notre standard.'],
    lead: 'moroww reprend tout, avec son partenaire certifié : les annonces, les prix, les voyageurs, le nettoyage et l’entretien. Nous veillons au standard. Vous suivez tout dans votre propre portail.',
    knopGesprek: 'planifier un entretien',
    linkWat: 'ce que vous confiez',
    objectKop: ['ce que vous faites encore', 'votre maison'],
    vanJou: [
      'votre maison reste la vôtre, vous décidez avec nous des prix et des règles',
      'vous bloquez vous-même les nuits que vous voulez utiliser',
      'vous voyez chaque réservation et chaque avis',
    ],
    objectVoet: 'Nous nous chargeons du reste, avec notre partenaire certifié. Nous veillons au standard.',
    watNr: 'ce que vous confiez',
    watTitel: 'tout, de la réservation au départ.',
    overnemen: [
      { titel: 'vos annonces', tekst: 'Sur les plateformes et sur moroww.com, avec des photos et des textes selon le standard moroww.' },
      { titel: 'vos prix', tekst: 'Ajustés par nuit selon la saison, la demande et ce que des maisons comparables obtiennent réellement.' },
      { titel: 'vos voyageurs', tekst: 'Chaque question, avant, pendant et après le séjour. Dans leur langue, y compris le soir et le week-end.' },
      { titel: 'nettoyage et linge', tekst: 'Des partenaires attitrés, tenus au standard. Du linge frais à chaque changement.' },
      { titel: 'entretien et technique', tekst: 'Serrure connectée, capteurs, réparations. Ce qui est cassé est réparé avant qu’un voyageur ne le remarque.' },
      { titel: 'vos chiffres', tekst: 'Réservations, occupation et revenus, par mois, dans votre propre portail.' },
    ],
    stappenNr: 'de l’entretien à la gestion',
    stappenTitel: 'voici comment nous commençons.',
    stappen: [
      { titel: 'l’entretien', wanneer: 'd’abord', tekst: 'Sur votre maison, ce que vous voulez en faire, et ce que vous voulez continuer à faire vous-même.' },
      { titel: 'la visite', wanneer: 'sur place', tekst: 'Nous passons. Si votre maison atteint le standard, elle reçoit le label.' },
      { titel: 'le lancement', wanneer: 'quelques semaines', tekst: 'Photos, annonces, technique, partenaires pour le nettoyage et le linge.' },
      { titel: 'la gestion', wanneer: 'en continu', tekst: 'Nous louons avec notre partenaire et veillons au standard. Vous suivez dans votre portail.' },
    ],
    faqNr: 'souvent demandé',
    faqTitel: 'réponses brèves.',
    faq: [
      ['Qui gère ma maison ?', 'moroww, avec son partenaire certifié. moroww veille au standard de la gestion.'],
      ['Ma maison doit-elle avoir le label ?', 'Oui. Nous ne gérons que des maisons qui atteignent le standard. La visite est la première étape.'],
      ['Combien cela coûte-t-il ?', 'Cela dépend de votre maison et de ce que vous confiez. Vous le savez après le premier entretien, à l’avance.'],
      ['Puis-je continuer à faire une partie moi-même ?', 'Oui. Si vous voulez par exemple accueillir vous-même les voyageurs, nous en convenons.'],
      ['Puis-je arrêter plus tard ?', 'Oui. Les conditions figurent dans le contrat, que vous lisez à l’avance.'],
    ],
    aanvraagNr: 'demande',
    aanvraagTitel: 'parlez-nous de votre maison.',
    aanvraagTekst: 'Le coût dépend de votre maison et de ce que vous confiez. Nous en parlons lors d’un premier entretien.',
    hubLink: 'vous préférez louer vous-même ? vers moroww hub',
    velden: { naam: 'nom', email: 'e-mail', telefoon: 'téléphone', adres: 'où se trouve votre maison', wie: 'qui loue aujourd’hui', wieOpties: ['moi-même', 'un gestionnaire', 'personne encore'], bericht: 'quelque chose que nous devons savoir' },
  },
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const l = naarLocale((await params).locale)
  const t = TEKST[l]
  return siteMetadata({
    titel: t.metaTitel,
    beschrijving: t.metaBeschrijving,
    pad: eigenaarsPad('beheer', l),
    locale: l,
    ogBeeld: '/images/og-eigenaar.jpg',
    hreflang: { nl: eigenaarsPad('beheer', 'nl'), en: eigenaarsPad('beheer', 'en'), fr: eigenaarsPad('beheer', 'fr') },
  })
}

export default async function BeheerPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const l = naarLocale(locale)
  const t = TEKST[l]
  const fotos = sortForCollectie(liveWoningen())
    .slice(0, 4)
    .map((w) => ({ src: w.heroFoto, alt: `${w.naam}, ${w.locatie}` }))

  return (
    <div className="merk merk-moroww">
      <ServiceJsonLd
        naam={t.dienstNaam}
        beschrijving={t.dienstBeschrijving}
        url={`https://www.moroww.com${eigenaarsPad('beheer', l)}`}
        soort={t.dienstSoort}
      />
      <div className="hp ve hp-warm tak-beheer">
      <EigenaarsKop actief="beheer" warm locale={l} cta={{ href: '#aanvraag', label: t.cta }} />
      <div className="z z-warm">
        <div className="wrap">
          <ZHeld
            nr={t.nr}
            titel={<>{t.titel[0]}<br />{t.titel[1]}</>}
            fotos={fotos}
            lead={t.lead}
            acties={
              <>
                <a href="#aanvraag" className="z-knop">{t.knopGesprek}</a>
                <a href="#wat" className="z-link">{t.linkWat}</a>
              </>
            }
            object={
              <figure className="z-object" style={{ margin: 0 }}>
                <div className="z-object-kop"><span>{t.objectKop[0]}</span><span className="z-nr">{t.objectKop[1]}</span></div>
                {t.vanJou.map((regel) => (
                  <div key={regel} className="z-object-rij">
                    <ZVink />
                    <span>{regel}</span>
                  </div>
                ))}
                <figcaption className="z-object-voet">{t.objectVoet}</figcaption>
              </figure>
            }
          />

          <ZSectie id="wat" nr={t.watNr} titel={t.watTitel}>
            <ZRaster items={t.overnemen} />
          </ZSectie>

          <ZSectie nr={t.stappenNr} titel={t.stappenTitel}>
            <ZTijdlijn items={t.stappen} />
          </ZSectie>

          <ZSectieTwee nr={t.faqNr} titel={t.faqTitel}>
            <ZFaq items={t.faq} />
          </ZSectieTwee>

          <ZSectieTwee
            id="aanvraag"
            nr={t.aanvraagNr}
            titel={t.aanvraagTitel}
            tekst={t.aanvraagTekst}
            extra={
              <p className="z-tekst" style={{ fontWeight: 400, lineHeight: 1.7 }}>
                {site.contact.naam}
                <br />
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
                <br />
                <a href={`tel:${site.contact.telefoon.replace(/\s/g, '')}`}>{site.contact.telefoon}</a>
                <br />
                <a href={hubAdres(l)} className="z-link" style={{ fontSize: 15 }}>{t.hubLink}</a>
              </p>
            }
          >
            <ContactForm
              merk="moroww"
              soort="beheer"
              knop={t.knopGesprek}
              taal={l}
              velden={[
                { naam: 'naam', label: t.velden.naam, verplicht: true },
                { naam: 'email', label: t.velden.email, type: 'email', verplicht: true },
                { naam: 'telefoon', label: t.velden.telefoon, type: 'tel' },
                { naam: 'adres', label: t.velden.adres, verplicht: true },
                { naam: 'wie_verhuurt', label: t.velden.wie, type: 'select', opties: t.velden.wieOpties },
                { naam: 'bericht', label: t.velden.bericht, type: 'textarea' },
              ]}
            />
          </ZSectieTwee>
        </div>
      </div>
      <EigenaarsVoet locale={l} />
      </div>
    </div>
  )
}
