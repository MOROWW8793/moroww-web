import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { Register } from '@/components/Register'
import { Beschikbaarheid, type ZoekWoning, type ZoekBegin } from '@/components/sections/Beschikbaarheid'
import { liveWoningen, sortForCollectie } from '@/lib/woningen'
import { listingIdVoor } from '@/lib/boeking'
import { liveLabelWoningen, labelPlaats } from '@/lib/labelWoningen'
import { siteMetadata } from '@/lib/seo/siteMetadata'
import { boekbaarLabelHuis, labelAanvraagHuis } from '@/lib/labelBoeken'
import { isNieuw } from '@/lib/nieuw'

// Boeken op data, over de hele collectie (nov 2026). Eigen pagina zodat de
// homepage rustig blijft; de knop 'maak een boeking' in het menu landt hier.

const COPY = {
  nl: {
    eyebrow: 'boeken',
    h1: 'plan je verblijf.',
    lead: 'Kies je data en met hoeveel je bent. Je ziet meteen welke huizen vrij zijn, en je boekt of vraagt aan via moroww.',
    zeker: [
      'elk huis persoonlijk bezocht en gekeurd',
      'via moroww, zonder servicekosten',
      'meteen boeken of een aanvraag: dat zie je bij elk huis',
    ],
  },
  en: {
    eyebrow: 'book',
    h1: 'plan your stay.',
    lead: 'Choose your dates and how many of you there are. You see right away which homes are free, and you book or request through moroww.',
    zeker: [
      'every home visited and checked in person',
      'through moroww, no service fees',
      'book straight away or send a request: shown for each home',
    ],
  },
  fr: {
    eyebrow: 'réserver',
    h1: 'planifiez votre séjour.',
    lead: 'Choisissez vos dates et le nombre de voyageurs. Vous voyez tout de suite quelles maisons sont libres, et vous réservez ou envoyez une demande via moroww.',
    zeker: [
      'chaque maison visitée et contrôlée en personne',
      'via moroww, sans frais de service',
      'réserver tout de suite ou envoyer une demande : indiqué pour chaque maison',
    ],
  },
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const isNl = locale === 'nl'
  const isFr = locale === 'fr'
  return siteMetadata({
    titel: isNl ? 'Boek een geselecteerde vakantiewoning — moroww' : isFr ? 'Réserver une maison de vacances choisie — moroww' : 'Book a selected holiday home — moroww',
    beschrijving: isNl
      ? 'Kies je data en zie meteen welke karaktervolle vakantiewoningen van moroww vrij zijn. Rechtstreeks boeken, zonder servicekosten.'
      : isFr ? 'Choisissez vos dates et voyez tout de suite quelles maisons moroww sont libres. Réservez en direct, sans frais de service.' : 'Choose your dates and see right away which moroww homes are free. Book directly, without service fees.',
    pad: isNl ? '/boeken' : isFr ? '/fr/reserver' : '/en/book',
    locale: isNl ? 'nl' : isFr ? 'fr' : 'en',
    hreflang: { nl: '/boeken', en: '/en/book', fr: '/fr/reserver' },
  })
}

const ISO = /^\d{4}-\d{2}-\d{2}$/

export default async function BoekenPagina({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const { locale } = await params
  const sp = await searchParams
  const een = (k: string) => (typeof sp[k] === 'string' ? (sp[k] as string) : undefined)
  const stadIn = een('stad')
  const begin: ZoekBegin = {
    stad: stadIn && (liveWoningen().some((w) => w.stad === stadIn) || liveLabelWoningen().some((w) => w.stad === stadIn)) ? stadIn : undefined,
    aankomst: een('aankomst') && ISO.test(een('aankomst')!) ? een('aankomst') : undefined,
    vertrek: een('vertrek') && ISO.test(een('vertrek')!) ? een('vertrek') : undefined,
    gasten: een('gasten') && /^\d{1,2}$/.test(een('gasten')!) ? Number(een('gasten')) : undefined,
  }
  setRequestLocale(locale)
  const c = locale === 'nl' ? COPY.nl : locale === 'fr' ? COPY.fr : COPY.en

  const eigen: ZoekWoning[] = sortForCollectie(liveWoningen())
    .filter((w) => w.maxGasten && w.heroFoto)
    .map((w) => ({
      id: w.id,
      naam: w.naam,
      locatie: w.locatie,
      stad: w.stad,
      collectie: w.collectie,
      maxGasten: w.maxGasten as number,
      prijs: w.prijs,
      foto: w.heroFoto,
      nieuw: !!w.nieuw,
      boekbaar: !w.comingSoon && (listingIdVoor(w) !== null || !!w.opAanvraag),
      opAanvraag: !!w.opAanvraag,
    }))
  // Huizen waar de gast op de website van de eigenaar boekt.
  const label: ZoekWoning[] = liveLabelWoningen()
    .filter((w) => w.maxGasten)
    .map((w) => ({
      id: w.id,
      naam: w.naam,
      locatie: labelPlaats(w, locale),
      stad: w.stad,
      collectie: w.collectie,
      maxGasten: w.maxGasten as number,
      prijs: w.prijs,
      foto: w.heroFoto,
      nieuw: isNieuw(w.opgenomen),
      boekbaar: true,
      // Afrekenen via moroww als dat aan staat; anders een aanvraag via moroww
      // (huizen van de beheerder), en enkel voor de rest de site van de eigenaar.
      ...(boekbaarLabelHuis(w.id) ? {} : labelAanvraagHuis(w.id) ? { opAanvraag: true } : { externUrl: w.eigenBoekingsUrl }),
    }))
  const woningen = [...eigen, ...label]

  return (
    <Register kant="gast">
      <section className="w-full px-6 md:px-12 pt-28 md:pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="mw-in text-audit text-moroww-label-tekst">{c.eyebrow}</p>
          <h1 className="mw-in mt-mw-3 text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[1] tracking-[-0.03em] text-moroww-dark max-w-[14ch]">{c.h1}</h1>
          <p className="mw-in-2 mt-mw-4 text-body-lg text-moroww-ink-2 max-w-[52ch]">{c.lead}</p>
          <ul className="mw-in-2 mt-mw-5 flex flex-wrap gap-2">
            {c.zeker.map((z) => (
              <li key={z} className="rounded-full border border-white/70 bg-white/50 px-3 py-1.5 text-sm text-moroww-dark">{z}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="w-full px-6 md:px-12 mt-mw-6 mb-mw-10 lg:mb-mw-12">
        <div className="mx-auto max-w-7xl">
          <Beschikbaarheid woningen={woningen} locale={locale} begin={begin} />
        </div>
      </section>
    </Register>
  )
}
