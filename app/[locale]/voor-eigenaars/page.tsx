import Image from 'next/image'
import Link from 'next/link'
import { setRequestLocale } from 'next-intl/server'
import { BLAADJES } from '@/components/merk/Logo'
import { Blaadjes, EigenaarsKop, EigenaarsVoet } from '@/components/merk/EigenaarsKader'
import { eigenaarsPad, hubAdres, naarLocale } from '@/lib/eigenaars/taal'
import type { Locale } from '@/lib/woningen'
import { siteMetadata } from '@/lib/seo/siteMetadata'
import '@/components/merk/merk.css'
import '@/components/hub/product.css'
import '@/components/merk/eigenaars.css'

// moroww voor eigenaars: de B2B-kant van moroww.com. Donker, in de stijl van de
// hub, zodat het verschil met de site voor gasten meteen duidelijk is. Drie
// manieren om samen te werken: hub, advisory, volledig beheer.
// Ontwerp: canvas "moroww hub · opstart na betaling", moroww.com voor eigenaars.

const GESPREK = 'https://calendar.app.google/BH8wYeA9AGf6KrUz7'

const pijl = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)

type Poort = { kleur: string; merk: string; titel: string; tekst: string; punten: string[]; prijs: string; knop: string; href: string; primair?: boolean }
type Situatie = { kleur: string; vraag: string; wie: string; tekst: string; href: string }

interface Tekst {
  metaTitel: string
  metaBeschrijving: string
  badge: string
  h1: string
  lead: string
  kies: string
  gesprekNoam: string
  fotoAlt: string
  voorbeeld: [string, string, string, string]
  samenH2: string
  samenIntro: string
  poorten: Poort[]
  waarH2: string
  waarIntro: string
  situaties: Situatie[]
  pratenH3: string
  pratenP: string
  pratenKnop: string
  noamAlt: string
}

const tekst = (l: Locale): Tekst => {
  const hub = hubAdres(l)
  const advisory = eigenaarsPad('advisory', l)
  const website = eigenaarsPad('advisoryWebsite', l)
  const beheer = eigenaarsPad('beheer', l)
  if (l === 'en') {
    return {
      metaTitel: 'For owners · hub, advisory and full management',
      metaBeschrijving:
        'moroww brings owners and managers together with the right people around their home: partners who keep your home running, someone who already knows the way, and guests who fit your home.',
      badge: 'For owners and managers',
      h1: 'The right people around your home.',
      lead: 'Partners who keep your home running, someone who already knows the way, and guests who fit your home. You choose how much you hand over.',
      kies: 'Choose what suits you',
      gesprekNoam: 'Plan a call with Noam',
      fotoAlt: 'A guest walks into the living room of a moroww home',
      voorbeeld: ['moroww hub · example', 'Extra cleaning, Villa Duinzicht', 'Scheduled tomorrow at 11:00', 'An answer within 2 hours, even if nobody is available.'],
      samenH2: 'Three ways to work together.',
      samenIntro: 'From a craftsperson between two guests to full management. You can start small and hand over more later.',
      poorten: [
        {
          kleur: BLAADJES.hub, merk: 'moroww hub', titel: 'Keeping your home running.',
          tekst: 'Does something need to happen between two guests? Ask in the hub. We choose the partner who can come soonest and follow up until it is done, with a photo.',
          punten: ['Craftspeople and experts nearby', 'Your own regular partners get priority', 'Brands and software for your rental'],
          prijs: 'From € 29.99 per month per listing, excl. VAT', knop: 'Join the hub', href: `${hub}/aanmelden`, primair: true,
        },
        {
          kleur: BLAADJES.advisory, merk: 'moroww advisory', titel: 'Someone who already knows the way.',
          tekst: 'A permit, a start-up, your own booking site, the sale of your home or a question about VAT. You sit down with someone who has done it before and get a plan on paper.',
          punten: ['A conversation within two working days', 'The plan up front, in black and white', 'You or we carry it out'],
          prijs: 'We discuss the plan and the price beforehand', knop: 'To moroww advisory', href: advisory,
        },
        {
          kleur: BLAADJES.moroww, merk: 'Full management', titel: 'Guests who fit your home.',
          tekst: 'Prefer to hand over everything? moroww rents out your home for you, together with its certified partner. We guard the standard.',
          punten: ['Listings and prices', 'Guests, cleaning and maintenance', 'Your figures in your own portal'],
          prijs: 'What it includes and costs, we discuss in a first conversation', knop: 'About full management', href: beheer,
        },
      ],
      waarH2: 'Where do you stand?',
      waarIntro: 'Five questions owners come to us with, and who you end up with.',
      situaties: [
        { kleur: BLAADJES.hub, vraag: 'Something needs to happen between two guests.', wie: 'moroww hub', tekst: 'You ask, we schedule a partner and follow up.', href: hub },
        { kleur: BLAADJES.advisory, vraag: 'Am I allowed to rent out here?', wie: 'moroww advisory', tekst: 'We find out what applies to your address and what comes first.', href: advisory },
        { kleur: BLAADJES.advisory, vraag: 'I want direct bookings.', wie: 'moroww advisory', tekst: 'Your own booking website in your name, without platform commission.', href: website },
        { kleur: BLAADJES.moroww, vraag: 'I do not want to do it myself.', wie: 'Full management', tekst: 'We take over guests, prices, cleaning and maintenance, together with our partner.', href: beheer },
        { kleur: BLAADJES.hub, vraag: 'I manage homes for others.', wie: 'moroww hub for managers', tekst: 'One point of contact for all your homes, and the academy for your team.', href: `${hub}/property-managers` },
      ],
      pratenH3: 'Prefer to talk first?',
      pratenP: 'About your home and what you want to achieve. You speak with Noam.',
      pratenKnop: 'Plan a call',
      noamAlt: 'Noam, founder of moroww',
    }
  }
  if (l === 'fr') {
    return {
      metaTitel: 'Pour les propriétaires · hub, advisory et gestion complète',
      metaBeschrijving:
        'moroww réunit les propriétaires et les gestionnaires avec les bonnes personnes autour de leur maison : des partenaires qui la font tourner, quelqu’un qui connaît déjà le chemin, et des voyageurs qui lui correspondent.',
      badge: 'Pour les propriétaires et les gestionnaires',
      h1: 'Les bonnes personnes autour de votre maison.',
      lead: 'Des partenaires qui font tourner votre maison, quelqu’un qui connaît déjà le chemin, et des voyageurs qui correspondent à votre maison. Vous choisissez ce que vous confiez.',
      kies: 'Choisissez ce qui vous convient',
      gesprekNoam: 'Planifier un entretien avec Noam',
      fotoAlt: 'Un voyageur entre dans le séjour d’une maison moroww',
      voorbeeld: ['moroww hub · exemple', 'Nettoyage supplémentaire, Villa Duinzicht', 'Planifié demain à 11 h', 'Une réponse dans les 2 heures, même si personne n’est disponible.'],
      samenH2: 'Trois façons de travailler ensemble.',
      samenIntro: 'D’un artisan entre deux voyageurs à la gestion complète. Vous pouvez commencer petit et confier davantage plus tard.',
      poorten: [
        {
          kleur: BLAADJES.hub, merk: 'moroww hub', titel: 'Faire tourner votre maison.',
          tekst: 'Quelque chose doit se faire entre deux voyageurs ? Demandez-le dans le hub. Nous choisissons le partenaire disponible le plus vite et nous assurons le suivi jusqu’à ce que ce soit réglé, photo à l’appui.',
          punten: ['Des artisans et des experts près de chez vous', 'Vos propres partenaires habituels ont la priorité', 'Des marques et des logiciels pour votre location'],
          prijs: 'À partir de 29,99 € par mois et par annonce, hors TVA', knop: 'Rejoindre le hub', href: `${hub}/aanmelden`, primair: true,
        },
        {
          kleur: BLAADJES.advisory, merk: 'moroww advisory', titel: 'Quelqu’un qui connaît déjà le chemin.',
          tekst: 'Une autorisation, un lancement, votre propre site de réservation, la vente de votre bien ou une question de TVA. Vous vous asseyez avec quelqu’un qui l’a déjà fait et vous recevez un plan écrit.',
          punten: ['Un entretien dans les deux jours ouvrables', 'Le plan à l’avance, noir sur blanc', 'Vous l’exécutez, ou nous'],
          prijs: 'Nous discutons du plan et du prix à l’avance', knop: 'Vers moroww advisory', href: advisory,
        },
        {
          kleur: BLAADJES.moroww, merk: 'Gestion complète', titel: 'Des voyageurs qui correspondent à votre maison.',
          tekst: 'Vous préférez tout confier ? moroww loue votre maison pour vous, avec son partenaire certifié. Nous veillons au standard.',
          punten: ['Annonces et prix', 'Voyageurs, nettoyage et entretien', 'Vos chiffres dans votre propre portail'],
          prijs: 'Ce que cela comprend et coûte, nous en parlons lors d’un premier entretien', knop: 'À propos de la gestion complète', href: beheer,
        },
      ],
      waarH2: 'Où en êtes-vous ?',
      waarIntro: 'Cinq questions avec lesquelles les propriétaires viennent nous voir, et vers qui elles mènent.',
      situaties: [
        { kleur: BLAADJES.hub, vraag: 'Quelque chose doit se faire entre deux voyageurs.', wie: 'moroww hub', tekst: 'Vous demandez, nous planifions un partenaire et assurons le suivi.', href: hub },
        { kleur: BLAADJES.advisory, vraag: 'Ai-je le droit de louer ici ?', wie: 'moroww advisory', tekst: 'Nous cherchons ce qui s’applique à votre adresse et ce qui doit venir en premier.', href: advisory },
        { kleur: BLAADJES.advisory, vraag: 'Je veux des réservations directes.', wie: 'moroww advisory', tekst: 'Votre propre site de réservation à votre nom, sans commission de plateforme.', href: website },
        { kleur: BLAADJES.moroww, vraag: 'Je ne veux pas le faire moi-même.', wie: 'Gestion complète', tekst: 'Nous reprenons les voyageurs, les prix, le nettoyage et l’entretien, avec notre partenaire.', href: beheer },
        { kleur: BLAADJES.hub, vraag: 'Je gère des maisons pour d’autres.', wie: 'moroww hub pour les gestionnaires', tekst: 'Un seul interlocuteur pour toutes vos maisons, et l’academy pour votre équipe.', href: `${hub}/property-managers` },
      ],
      pratenH3: 'Vous préférez d’abord en parler ?',
      pratenP: 'De votre maison et de ce que vous voulez atteindre. Vous parlez avec Noam.',
      pratenKnop: 'Planifier un entretien',
      noamAlt: 'Noam, fondateur de moroww',
    }
  }
  return {
    metaTitel: 'Voor eigenaars · hub, advisory en volledig beheer',
    metaBeschrijving:
      'moroww brengt eigenaars en beheerders samen met de juiste mensen rond hun huis: partners die je huis draaiende houden, iemand die de weg al kent, en gasten die bij je huis passen.',
    badge: 'Voor eigenaars en beheerders',
    h1: 'De juiste mensen rond je huis.',
    lead: 'Partners die je huis draaiende houden, iemand die de weg al kent, en gasten die bij je huis passen. Jij kiest hoeveel je uit handen geeft.',
    kies: 'Kies wat bij je past',
    gesprekNoam: 'Plan een gesprek met Noam',
    fotoAlt: 'Een gast komt binnen in de living van een moroww-huis',
    voorbeeld: ['moroww hub · voorbeeld', 'Extra schoonmaak, Villa Duinzicht', 'Ingepland morgen om 11u00', 'Binnen 2 uur een antwoord, ook als niemand kan.'],
    samenH2: 'Drie manieren om samen te werken.',
    samenIntro: 'Van een vakman tussen twee gasten tot het volledige beheer. Je kan klein beginnen en later meer uit handen geven.',
    poorten: [
      {
        kleur: BLAADJES.hub, merk: 'moroww hub', titel: 'Je huis draaiende houden.',
        tekst: 'Moet er tussen twee gasten iets gebeuren? Vraag het in de hub. Wij kiezen de partner die het snelst kan en volgen op tot het geregeld is, met foto.',
        punten: ['Vakmensen en experts in de buurt', 'Je eigen vaste partners krijgen voorrang', 'Merken en software voor je verhuur'],
        prijs: 'Vanaf € 29,99 per maand per listing, excl. btw', knop: 'Word lid van de hub', href: `${hub}/aanmelden`, primair: true,
      },
      {
        kleur: BLAADJES.advisory, merk: 'moroww advisory', titel: 'Iemand die de weg al kent.',
        tekst: 'Een vergunning, een opstart, een eigen boekingssite, de verkoop van je woning of een vraag over btw. Je zit samen met iemand die het al deed en krijgt een plan op papier.',
        punten: ['Een gesprek binnen twee werkdagen', 'Het plan vooraf, zwart op wit', 'Jij of wij voert het uit'],
        prijs: 'Het plan en de prijs bespreken we vooraf', knop: 'Naar moroww advisory', href: advisory,
      },
      {
        kleur: BLAADJES.moroww, merk: 'Volledig beheer', titel: 'Gasten die bij je huis passen.',
        tekst: 'Liever alles uit handen? moroww verhuurt je huis voor je, samen met zijn gecertificeerde partner. Wij bewaken de standaard.',
        punten: ['Listings en prijzen', 'Gasten, schoonmaak en onderhoud', 'Je cijfers in een eigen portaal'],
        prijs: 'Wat het inhoudt en kost, bespreken we in een eerste gesprek', knop: 'Over volledig beheer', href: beheer,
      },
    ],
    waarH2: 'Waar sta je?',
    waarIntro: 'Zes vragen waar eigenaars mee komen, en bij wie je terechtkomt.',
    situaties: [
      { kleur: BLAADJES.hub, vraag: 'Tussen twee gasten moet er iets gebeuren.', wie: 'moroww hub', tekst: 'Je vraagt het, wij plannen een partner in en volgen op.', href: hub },
      { kleur: BLAADJES.advisory, vraag: 'Mag ik hier wel verhuren?', wie: 'moroww advisory', tekst: 'We zoeken uit wat geldt voor jouw adres en wat eerst moet.', href: advisory },
      { kleur: BLAADJES.advisory, vraag: 'Ik wil rechtstreeks boekingen.', wie: 'moroww advisory', tekst: 'Een eigen boekingswebsite in jouw naam, zonder platformcommissie.', href: website },
      { kleur: BLAADJES.moroww, vraag: 'Ik wil het niet zelf doen.', wie: 'Volledig beheer', tekst: 'Gasten, prijzen, schoonmaak en onderhoud nemen wij over, samen met onze partner.', href: beheer },
      { kleur: BLAADJES.hub, vraag: 'Ik beheer huizen voor anderen.', wie: 'moroww hub voor beheerders', tekst: 'Eén aanspreekpunt voor al je huizen, en de academy voor je team.', href: `${hub}/property-managers` },
      { kleur: '#C9D6E8', vraag: 'Ik wil eerst zelf lezen.', wie: 'Kennis', tekst: 'Regels en belasting, wat een nacht kost, verzekering. In gewone taal.', href: '/kennis' },
    ],
    pratenH3: 'Liever eerst praten?',
    pratenP: 'Over je huis en wat je wil bereiken. Je spreekt met Noam.',
    pratenKnop: 'Plan een gesprek',
    noamAlt: 'Noam, oprichter van moroww',
  }
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const l = naarLocale((await params).locale)
  const t = tekst(l)
  return siteMetadata({
    titel: t.metaTitel,
    beschrijving: t.metaBeschrijving,
    pad: eigenaarsPad('overzicht', l),
    locale: l,
    ogBeeld: '/images/og-eigenaar.jpg',
    hreflang: { nl: eigenaarsPad('overzicht', 'nl'), en: eigenaarsPad('overzicht', 'en'), fr: eigenaarsPad('overzicht', 'fr') },
  })
}

export default async function VoorEigenaarsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const l = naarLocale(locale)
  const t = tekst(l)
  return (
    <div className="merk merk-moroww">
    <div className="hp ve">
      <EigenaarsKop locale={l} />

      <section className="hp-held">
        <div className="hp-wrap ve-held">
          <div className="ve-held-tekst">
            <span className="ve-badge">{t.badge}</span>
            <h1 className="hp-titel">{t.h1}</h1>
            <p className="hp-lead">{t.lead}</p>
            <div className="ve-acties">
              <a href="#samenwerken" className="hp-knop">{t.kies}</a>
              <a href={GESPREK} target="_blank" rel="noopener noreferrer" className="hp-knop-lijn">{t.gesprekNoam}</a>
            </div>
          </div>
          <div className="ve-held-beeld">
            <div className="ve-foto">
              <Image src="/images/over-hero.jpg" alt={t.fotoAlt} fill priority sizes="(min-width: 1000px) 46vw, 100vw" style={{ objectFit: 'cover' }} />
            </div>
            <div className="ve-voorbeeld" aria-hidden="true">
              <span className="ve-klein">{t.voorbeeld[0]}</span>
              <strong>{t.voorbeeld[1]}</strong>
              <span className="ve-status"><span />{t.voorbeeld[2]}</span>
              <span className="ve-klein">{t.voorbeeld[3]}</span>
            </div>
          </div>
        </div>
      </section>

      <section id="samenwerken" className="ve-sectie">
        <div className="hp-wrap">
          <div className="ve-kop-tekst">
            <h2 className="hp-h2">{t.samenH2}</h2>
            <p className="hp-intro">{t.samenIntro}</p>
          </div>
          <div className="ve-poorten">
            {t.poorten.map((p) => (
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
            <h2 id="ve-waar" className="hp-h2">{t.waarH2}</h2>
            <p className="hp-intro">{t.waarIntro}</p>
          </div>
          <div className="ve-situaties">
            {t.situaties.map((s) => {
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
            <Image src="/images/noam-portret.jpg" alt={t.noamAlt} width={112} height={112} className="ve-portret" />
            <div>
              <h3>{t.pratenH3}</h3>
              <p>{t.pratenP}</p>
              <a href={GESPREK} target="_blank" rel="noopener noreferrer" className="hp-knop">{t.pratenKnop}</a>
            </div>
          </div>
          {l === 'nl' && (
          <div className="ve-tegel">
            <span className="ve-klein">Dinsdag 15 december, 19u30 · gratis webinar</span>
            <h3>Samen met andere eigenaars?</h3>
            <p>45 minuten over waar moroww naartoe gaat, en wat dat betekent voor wie verhuurt.</p>
            <Link href="/webinar" className="ve-link">Meld je aan{pijl}</Link>
          </div>
          )}
        </div>
      </section>

      <EigenaarsVoet locale={l} />
    </div>
    </div>
  )
}
