import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { BadgeCheck, Bath, BedDouble, CalendarCheck, Check, Grid2x2, Handshake, Maximize2, Users } from "lucide-react";
import { woningen, liveWoningen, lw, lwArr, type Locale, type Woning } from "@/lib/woningen";
import { labelAlsWoning, labelPaginaIds } from "@/lib/labelPagina";
import { boekbaarViaHostaway, labelAanvraagHuis, labelAnnulering, labelMaxGasten } from "@/lib/labelBoeken";
import { alleWoningen } from "@/lib/collectie";
import { BoekWidget } from "./BoekWidget";
import { MobielBoekBalk, NaarBoekenKnop } from "./MobielBoekBalk";
import { BewaarKnop } from "./BewaarKnop";
import { ideaalVoor, GEZELSCHAP_NAAM } from "@/lib/gezelschap";
import { huisregelsKort } from "@/lib/huisregels";
import { momentenVan } from "@/lib/momenten";
import { ervaringVan, MOMENT_NAAM } from "@/lib/ervaring";
import { ErvaringSlides } from "./ErvaringSlides";
import { GalerijProvider, FotoKnop, AlleFotosKnop, FotoCarrousel } from "./WoningGalerij";
import { PandKaart } from "@/components/PandKaart";
import { VacationRentalJsonLd, BreadcrumbListJsonLd } from "@/components/JsonLd";
import { Register } from "@/components/Register";
import { PandDetails } from "@/components/pand/PandDetails";
import { GoedOmTeWeten } from "@/components/pand/GoedOmTeWeten";
import { siteMetadata } from "@/lib/seo/siteMetadata";

interface Props { params: Promise<{ locale: string; id: string }> }

export function generateStaticParams() {
  // Panden met status 'wacht_op_beeld' krijgen geen eigen pagina — er is
  // niets te tonen tot de fotoshoot klaar is. liveWoningen filtert ze uit.
  // Labelhuizen krijgen dezelfde pagina; hun inhoud staat in lib/labelInhoud.ts.
  return [...liveWoningen().map((w) => w.id), ...labelPaginaIds()].flatMap((id) => [
    { locale: 'nl', id },
    { locale: 'en', id },
  ]);
}

// Per pand overrulen we titel en meta-beschrijving in beide talen. Vóór
// deze stap deelden alle EN-pand-URL's de NL-titel en -description — dat
// gaf 6 dubbele title-tags in de zoekresultaten. keywords staan hier bewust
// niet: Google negeert die tag sinds 2009 en de lijst met concurrent-
// alternatieven stond zichtbaar in de broncode.
//
// Descriptions blijven onder 155 tekens (SERP-cutoff Google), titels
// onder 60 (idem, plus ruimte voor het `| moroww`-suffix).
const woningMeta: Record<
  string,
  { title: { nl: string; en: string; fr: string }; description: { nl: string; en: string; fr: string } }
> = {
  'nosso-knokke': {
    title: {
      nl: 'Nosso Logies — vakantiewoning Knokke-Heist',
      en: 'Nosso Logies — holiday home in Knokke-Heist',
      fr: 'Nosso Logies — maison de vacances à Knokke-Heist',
    },
    description: {
      nl: 'Appartement van 110 m² in Heist-aan-Zee, op twee minuten van het strand. 2 slaapkamers, max 6. Gecertificeerd door moroww. Vanaf €230/nacht.',
      en: 'Apartment of 110 sqm in Heist-aan-Zee, two minutes from the beach. 2 bedrooms, up to 6 guests. Certified by moroww. From €230/night.',
      fr: 'Appartement de 110 m² à Heist-aan-Zee, à deux minutes de la plage. 2 chambres, 6 personnes max. Certifié par moroww. À partir de 230 €/nuit.',
    },
  },
  'moroww-oostende': {
    title: {
      nl: 'The Sixteenth — vakantiewoning Oostende met zeezicht',
      en: 'The Sixteenth — Ostend holiday home with sea view',
      fr: 'The Sixteenth — maison de vacances à Ostende avec vue sur mer',
    },
    description: {
      nl: 'The Sixteenth — vakantiewoning op de 16e verdieping in Oostende. Panoramisch zeezicht, 2 slaapkamers, max 4. Gecertificeerd. Vanaf €210/nacht.',
      en: 'The Sixteenth — 16th-floor holiday home in Ostend. Panoramic sea view, 2 bedrooms, up to 4 guests. Certified by moroww. From €210/night.',
      fr: 'The Sixteenth — maison de vacances au 16e étage à Ostende. Vue panoramique sur la mer, 2 chambres, 4 personnes max. Certifiée par moroww. À partir de 210 €/nuit.',
    },
  },
  'anna-helena-ursel': {
    title: {
      nl: 'Chalet Anna-Helena — vakantiewoning Ursel Meetjesland',
      en: 'Chalet Anna-Helena — holiday home in Ursel, Meetjesland',
      fr: 'Chalet Anna-Helena — maison de vacances à Ursel, Meetjesland',
    },
    description: {
      nl: 'Chalet Anna-Helena — privétuin en vijver in Ursel, Meetjesland. 2 slaapkamers, max 5, gezinsvriendelijk. Gecertificeerd. Vanaf €220/nacht.',
      en: 'Chalet Anna-Helena — private garden and pond in Ursel, Meetjesland. 2 bedrooms, up to 5 guests, family-friendly. Certified. From €220/night.',
      fr: 'Chalet Anna-Helena — jardin privé et étang à Ursel, Meetjesland. 2 chambres, 5 personnes max, idéal pour les familles. Certifié. À partir de 220 €/nuit.',
    },
  },
  'cozy-relax-beernem': {
    title: {
      nl: 'The Cozy Relax Home — vakantiewoning Beernem met zwembad',
      en: 'The Cozy Relax Home — Beernem holiday home with pool',
      fr: 'The Cozy Relax Home — maison de vacances à Beernem avec piscine',
    },
    description: {
      nl: 'Ruime vakantiewoning in Beernem met zwembad, hottub en BBQ-tuin. 4 slaapkamers, max 10, ideaal voor groepen. Gecertificeerd. Vanaf €600/nacht.',
      en: 'Spacious holiday home in Beernem with pool, hot tub and BBQ garden. 4 bedrooms, up to 10 guests, ideal for groups. Certified. From €600/night.',
      fr: 'Grande maison de vacances à Beernem avec piscine, bain nordique et jardin avec barbecue. 4 chambres, 10 personnes max, idéale pour les groupes. Certifiée. À partir de 600 €/nuit.',
    },
  },
  'sophora': {
    title: {
      nl: 'Sophora — vakantiewoning Elst, Vlaamse Ardennen',
      en: 'Sophora — holiday home in Elst, Flemish Ardennes',
      fr: 'Sophora — maison de vacances à Elst, Ardennes flamandes',
    },
    description: {
      nl: 'Familiehuis in Elst, Vlaamse Ardennen. Gedragen door drie zussen. 9 en-suite slaapkamers, zwembad, sauna, max 18. Gecertificeerd. Vanaf €800/nacht.',
      en: 'Family home in Elst, Flemish Ardennes, run by three sisters. 9 en-suite bedrooms, pool, sauna, up to 18 guests. Certified. From €800/night.',
      fr: 'Maison de famille à Elst, Ardennes flamandes, portée par trois sœurs. 9 chambres avec salle de bain, piscine, sauna, 18 personnes max. Certifiée. À partir de 800 €/nuit.',
    },
  },
  'house-1783-11': {
    title: {
      nl: 'House 1783-11 — vakantiewoning Knokke-Heist aan zee',
      en: 'House 1783-11 — holiday home in Knokke-Heist by the sea',
      fr: 'House 1783-11 — maison de vacances à Knokke-Heist, en bord de mer',
    },
    description: {
      nl: 'House 1783-11 — appartement in Heist-aan-Zee, twee minuten van het strand. 3 slaapkamers, 2 badkamers, twee terrassen, max 6. Gecertificeerd.',
      en: 'House 1783-11 — apartment in Heist-aan-Zee, two minutes from the beach. 3 bedrooms, 2 bathrooms, two terraces, up to 6 guests. Certified.',
      fr: 'House 1783-11 — appartement à Heist-aan-Zee, à deux minutes de la plage. 3 chambres, 2 salles de bain, deux terrasses, 6 personnes max. Certifié.',
    },
  },
  'penthouse-v8b': {
    title: {
      nl: 'Penthouse V8B — vakantiewoning Oostende met zeezicht',
      en: 'Penthouse V8B — Ostend holiday home with sea view',
      fr: 'Penthouse V8B — maison de vacances à Ostende avec vue sur mer',
    },
    description: {
      nl: 'Penthouse V8B — 8e verdieping in Oostende, terras recht op zee. 2 slaapkamers, max 7, zwembad, parking. Gecertificeerd. Vanaf €300/nacht.',
      en: 'Penthouse V8B — 8th-floor holiday home in Ostend, terrace onto the sea. 2 bedrooms, up to 7 guests, pool, parking. Certified. From €300/night.',
      fr: 'Penthouse V8B — 8e étage à Ostende, terrasse face à la mer. 2 chambres, 7 personnes max, piscine, parking. Certifié. À partir de 300 €/nuit.',
    },
  },
  'zeedijk-nieuwpoort': {
    title: {
      nl: 'The Eighth — vakantiewoning Nieuwpoort met zeezicht',
      en: 'The Eighth — Nieuwpoort holiday home with sea view',
      fr: 'The Eighth — maison de vacances à Nieuport avec vue sur mer',
    },
    description: {
      nl: 'The Eighth — 8e verdieping op de Zeedijk in Nieuwpoort-Bad. Zicht op staketsel en vuurtoren, 3 slaapkamers, max 8. Gecertificeerd. Vanaf €270/nacht.',
      en: 'The Eighth — 8th-floor apartment on the Zeedijk in Nieuwpoort-Bad. Views of pier and lighthouse, 3 bedrooms, up to 8 guests. Certified. From €270/night.',
      fr: 'The Eighth — 8e étage sur la Zeedijk à Nieuwpoort-Bad. Vue sur l\'estacade et le phare, 3 chambres, 8 personnes max. Certifié. À partir de 270 €/nuit.',
    },
  },
};

// Huizen zonder eigen meta-beschrijving (de labelhuizen): de introductie is
// één zin, te kort voor een zoekresultaat. De kerncijfers van het huis komen erbij.
function kerncijfers(w: Woning, locale: Locale) {
  if (!w.maxGasten || !w.slaapkamers) return ''
  if (locale === 'fr') return `Pour ${w.maxGasten} voyageurs, ${w.slaapkamers} ${w.slaapkamers === 1 ? 'chambre' : 'chambres'}. À réserver en direct chez moroww.`
  if (locale === 'en') return `Sleeps ${w.maxGasten}, ${w.slaapkamers} ${w.slaapkamers === 1 ? 'bedroom' : 'bedrooms'}. Book directly with moroww.`
  return `Voor ${w.maxGasten} gasten, ${w.slaapkamers} ${w.slaapkamers === 1 ? 'slaapkamer' : 'slaapkamers'}. Rechtstreeks te boeken bij moroww.`
}

export async function generateMetadata({ params }: Props) {
  const p = await params
  const locale = p.locale as Locale
  const woning = woningen.find((w) => w.id === p.id) ?? labelAlsWoning(p.id, locale);
  if (!woning) return { title: "Woning" };
  const meta = woningMeta[woning.id];
  const isNl = locale === 'nl'
  const isFr = locale === 'fr'
  const fallbackTitleNl = `${woning.naam} — vakantiewoning in ${woning.locatie}`
  const fallbackTitleEn = `${woning.naam} — holiday home in ${woning.locatie}`
  const fallbackTitleFr = `${woning.naam} — maison de vacances à ${woning.locatie}`
  const pageTitle = meta?.title?.[locale] ?? (isNl ? fallbackTitleNl : isFr ? fallbackTitleFr : fallbackTitleEn)
  const desc = meta?.description?.[locale] ?? [lw(woning.beschrijving, locale), kerncijfers(woning, locale)].filter(Boolean).join(' ')
  return siteMetadata({
    titel: pageTitle,
    beschrijving: desc,
    pad: isNl ? `/collectie/${woning.id}` : isFr ? `/fr/collection/${woning.id}` : `/en/collection/${woning.id}`,
    locale: isNl ? 'nl' : isFr ? 'fr' : 'en',
    // heroFoto is een absoluut of relatief pad in /public. Als het pand
    // status='wacht_op_beeld' had zou heroFoto leeg zijn, maar wachtende
    // panden komen niet in generateStaticParams dus die case gebeurt niet.
    ogBeeld: woning.heroFoto,
    hreflang: {
      nl: `/collectie/${woning.id}`,
      en: `/en/collection/${woning.id}`,
      fr: `/fr/collection/${woning.id}`,
    },
  });
}

function maandLang(iso: string | undefined, locale: Locale) {
  const d = iso ? new Date(iso) : null
  if (!d || Number.isNaN(d.getTime())) return null
  return new Intl.DateTimeFormat(locale === 'nl' ? 'nl-BE' : locale === 'fr' ? 'fr-BE' : 'en-GB', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(d)
}

// Boekingspaneel. Enige plek op het gastenregister waar een kader mag staan.
async function BoekingsPaneel({
  woning,
  locale,
}: {
  woning: (typeof woningen)[number]
  locale: Locale
}) {
  const t = await getTranslations({ locale, namespace: 'property' })
  // Eigen collectie: sinds dec 2026 kalender en prijs uit Hostaway, betalen via moroww.
  const boekbaar = woning.externBoeken ? null : boekbaarViaHostaway(woning.id)
  const eigenRegeling = boekbaar ? await labelAnnulering(woning.id, locale) : null
  const opAanvraag = !!woning.opAanvraag && !woning.comingSoon && !!woning.maxGasten

  // Labelhuis dat de gast via moroww boekt en betaalt (Studio Rippple, dec 2026).
  const viaMoroww = woning.externBoeken ? boekbaarViaHostaway(woning.id) : null
  if (viaMoroww) {
    const nl = locale === 'nl'
    const fr = locale === 'fr'
    const regeling = await labelAnnulering(woning.id, locale)
    return (
      <div className="bg-white border border-moroww-rule rounded-3xl p-mw-5 shadow-[0_30px_60px_-40px_rgba(26,26,26,0.45)]">
        <p className="text-audit text-moroww-label-tekst">{nl ? 'moroww-label' : fr ? 'label moroww' : 'moroww label'}</p>
        {woning.prijs ? (
          <p className="mt-mw-3 text-h3 text-moroww-dark">
            <span className="text-body text-moroww-ink-2">{t('from_label')} </span>
            <span className="font-semibold">€{woning.prijs}</span>
            <span className="text-body text-moroww-ink-2"> {t('per_night')}</span>
          </p>
        ) : null}
        <BoekWidget
          woningId={viaMoroww.id}
          maxGasten={viaMoroww.maxGasten}
          uitwegUrl={woning.externBoeken}
          viaMoroww
        />
        <ul className="mt-mw-4 space-y-mw-2 border-t border-moroww-rule pt-mw-4 text-sm text-moroww-ink-2">
          <li className="flex gap-3">
            <Handshake className="h-4 w-4 shrink-0 mt-0.5 text-moroww-label-tekst" aria-hidden />
            {nl ? 'Rechtstreeks geboekt via moroww' : fr ? 'Réservé en direct via moroww' : 'Booked directly through moroww'}
          </li>
          {regeling && (
            <li className="flex gap-3">
              <CalendarCheck className="h-4 w-4 shrink-0 mt-0.5 text-moroww-label-tekst" aria-hidden />
              {regeling.kort}
            </li>
          )}
          <li className="flex gap-3">
            <Users className="h-4 w-4 shrink-0 mt-0.5 text-moroww-label-tekst" aria-hidden />
            {huisregelsKort(locale)}
          </li>
          <li className="flex gap-3">
            <BadgeCheck className="h-4 w-4 shrink-0 mt-0.5 text-moroww-label-tekst" aria-hidden />
            {nl ? 'Persoonlijk bezocht en gekeurd' : fr ? 'Visitée et contrôlée en personne' : 'Personally visited and checked'}
          </li>
        </ul>
      </div>
    )
  }

  // Labelhuis van de beheerder (Studio Rippple) zolang het afrekenen via moroww
  // niet aan staat: de gast kiest data en stuurt een boekingsaanvraag naar
  // moroww. Geen link naar de site van de eigenaar.
  if (woning.externBoeken && labelAanvraagHuis(woning.id)) {
    const nl = locale === 'nl'
    const fr = locale === 'fr'
    const maxGasten = woning.maxGasten ?? labelMaxGasten(woning.id)
    return (
      <div className="bg-white border border-moroww-rule rounded-3xl p-mw-5 shadow-[0_30px_60px_-40px_rgba(26,26,26,0.45)]">
        <p className="text-audit text-moroww-label-tekst">{nl ? 'moroww-label' : fr ? 'label moroww' : 'moroww label'}</p>
        {woning.prijs ? (
          <p className="mt-mw-3 text-h3 text-moroww-dark">
            <span className="text-body text-moroww-ink-2">{t('from_label')} </span>
            <span className="font-semibold">€{woning.prijs}</span>
            <span className="text-body text-moroww-ink-2"> {t('per_night')}</span>
          </p>
        ) : null}
        <p className="mt-mw-3 text-body text-moroww-dark">
          {nl
            ? 'Kies je data en stuur een boekingsaanvraag. moroww bevestigt de beschikbaarheid en de prijs per mail.'
            : fr ? 'Choisissez vos dates et envoyez une demande de réservation. moroww confirme la disponibilité et le prix par e-mail.' : 'Choose your dates and send a booking request. moroww confirms availability and price by email.'}
        </p>
        <BoekWidget woningId={woning.id} maxGasten={maxGasten} aanvraag={{ naam: woning.naam, viaMoroww: true }} />
        <ul className="mt-mw-4 space-y-mw-2 border-t border-moroww-rule pt-mw-4 text-sm text-moroww-ink-2">
          <li className="flex gap-3">
            <Handshake className="h-4 w-4 shrink-0 mt-0.5 text-moroww-label-tekst" aria-hidden />
            {nl ? 'Aanvraag via moroww, nog niets betalen' : fr ? 'Demande via moroww, rien à payer pour l\'instant' : 'Request through moroww, nothing to pay yet'}
          </li>
          <li className="flex gap-3">
            <Users className="h-4 w-4 shrink-0 mt-0.5 text-moroww-label-tekst" aria-hidden />
            {huisregelsKort(locale)}
          </li>
          <li className="flex gap-3">
            <BadgeCheck className="h-4 w-4 shrink-0 mt-0.5 text-moroww-label-tekst" aria-hidden />
            {nl ? 'Persoonlijk bezocht en gekeurd' : fr ? 'Visitée et contrôlée en personne' : 'Personally visited and checked'}
          </li>
        </ul>
      </div>
    )
  }

  // Labelhuis: de eigenaar verhuurt zelf, dus geen boekwidget maar een link.
  if (woning.externBoeken) {
    const nl = locale === 'nl'
    const fr = locale === 'fr'
    return (
      <div className="bg-white border border-moroww-rule rounded-3xl p-mw-5 shadow-[0_30px_60px_-40px_rgba(26,26,26,0.45)]">
        <p className="text-audit text-moroww-label-tekst">{nl ? 'moroww-label' : fr ? 'label moroww' : 'moroww label'}</p>
        {woning.prijs ? (
          <p className="mt-mw-3 text-h3 text-moroww-dark">
            <span className="text-body text-moroww-ink-2">{t('from_label')} </span>
            <span className="font-semibold">€{woning.prijs}</span>
            <span className="text-body text-moroww-ink-2"> {t('per_night')}</span>
          </p>
        ) : null}
        <p className="mt-mw-3 text-body text-moroww-dark">
          {nl
            ? 'Dit huis draagt het moroww-label. Je boekt het rechtstreeks bij de eigenaar.'
            : fr ? 'Cette maison porte le label moroww. Vous la réservez directement auprès du propriétaire.' : 'This home carries the moroww label. You book it directly with the owner.'}
        </p>
        <a
          href={woning.externBoeken}
          target="_blank"
          rel="noopener"
          className="mt-mw-4 flex min-h-[52px] w-full items-center justify-center rounded-full bg-moroww-orange px-mw-5 py-3 font-semibold text-moroww-dark hover:bg-moroww-orange/85 transition-colors"
        >
          {nl ? 'bekijk data en prijs ↗' : fr ? 'voir les dates et le prix ↗' : 'see dates and price ↗'}
        </a>
        <ul className="mt-mw-4 space-y-mw-2 border-t border-moroww-rule pt-mw-4 text-sm text-moroww-ink-2">
          <li className="flex gap-3">
            <Handshake className="h-4 w-4 shrink-0 mt-0.5 text-moroww-label-tekst" aria-hidden />
            {nl ? 'Boeking, prijs en voorwaarden bij de eigenaar' : fr ? 'Réservation, prix et conditions auprès du propriétaire' : 'Booking, price and terms with the owner'}
          </li>
        </ul>
      </div>
    )
  }

  if (woning.comingSoon) {
    return (
      <div
        className="bg-white border border-moroww-rule rounded-3xl p-mw-5 shadow-[0_30px_60px_-40px_rgba(26,26,26,0.45)]"
      >
        <p className="text-audit text-moroww-label-tekst mb-mw-3">{t('coming_soon')}</p>
        <p className="text-body text-moroww-dark">{t('coming_soon_body')}</p>
      </div>
    )
  }

  const auditMaand = maandLang(woning.geauditeerdOp, locale)

  return (
    <div
      className="bg-white border border-moroww-rule rounded-3xl p-mw-5 shadow-[0_30px_60px_-40px_rgba(26,26,26,0.45)]"
    >
      {woning.prijs ? (
        <p className="text-h3 text-moroww-dark">
          <span className="text-body text-moroww-ink-2">{t('from_label')} </span>
          <span className="font-semibold">€{woning.prijs}</span>
          <span className="text-body text-moroww-ink-2"> {t('per_night')}</span>
        </p>
      ) : null}
      {opAanvraag && (
        <>
          <p className="mt-mw-3 text-body text-moroww-dark">
            {locale === 'nl'
              ? 'Dit huis boek je op aanvraag. Kies je data en stuur je aanvraag: wij brengen je in contact met de eigenaars.'
              : locale === 'fr' ? 'Cette maison se réserve sur demande. Choisissez vos dates et envoyez votre demande : nous vous mettons en contact avec les propriétaires.' : 'This home is booked on request. Choose your dates and send your request: we put you in touch with the owners.'}
          </p>
          <BoekWidget woningId={woning.id} maxGasten={woning.maxGasten as number} aanvraag={{ naam: woning.naam }} />
          <ul className="mt-mw-4 space-y-mw-2 border-t border-moroww-rule pt-mw-4 text-sm text-moroww-ink-2">
            <li className="flex gap-3">
              <Handshake className="h-4 w-4 shrink-0 mt-0.5 text-moroww-label-tekst" aria-hidden />
              {locale === 'nl' ? 'Prijs en voorwaarden bij de eigenaars' : locale === 'fr' ? 'Prix et conditions auprès des propriétaires' : 'Price and terms with the owners'}
            </li>
            {auditMaand && (
              <li className="flex gap-3">
                <BadgeCheck className="h-4 w-4 shrink-0 mt-0.5 text-moroww-label-tekst" aria-hidden />
                {t('trust_audit', { month: auditMaand })}
              </li>
            )}
          </ul>
        </>
      )}
      {boekbaar && (
        <BoekWidget
          woningId={boekbaar.id}
          maxGasten={boekbaar.maxGasten}
          viaMoroww
        />
      )}
      {boekbaar && (
        <ul className="mt-mw-4 space-y-mw-2 border-t border-moroww-rule pt-mw-4 text-sm text-moroww-ink-2">
          {eigenRegeling && (
            <li className="flex gap-3">
              <CalendarCheck className="h-4 w-4 shrink-0 mt-0.5 text-moroww-label-tekst" aria-hidden />
              {eigenRegeling.kort}
            </li>
          )}
          <li className="flex gap-3">
            <Handshake className="h-4 w-4 shrink-0 mt-0.5 text-moroww-label-tekst" aria-hidden />
            {t('trust_direct')}
          </li>
          {auditMaand && (
            <li className="flex gap-3">
              <BadgeCheck className="h-4 w-4 shrink-0 mt-0.5 text-moroww-label-tekst" aria-hidden />
              {t('trust_audit', { month: auditMaand })}
            </li>
          )}
        </ul>
      )}
    </div>
  )
}

export default async function WoningDetailPage({ params }: Props) {
  const t = await getTranslations('property')
  const p = await params
  const locale = p.locale as Locale
  const woning = woningen.find((w) => w.id === p.id) ?? labelAlsWoning(p.id, locale);
  if (!woning) notFound();
  // Wachtende panden hebben geen inhoud om te tonen — 404 tot ze live gaan.
  if (woning.status === 'wacht_op_beeld') notFound();

  const isNl = locale === 'nl'
  const isFr = locale === 'fr'
  const baseUrl = 'https://www.moroww.com'
  const collectieUrl = isNl ? `${baseUrl}/collectie` : isFr ? `${baseUrl}/fr/collection` : `${baseUrl}/en/collection`
  const pandUrl = isNl ? `${baseUrl}/collectie/${woning.id}` : isFr ? `${baseUrl}/fr/collection/${woning.id}` : `${baseUrl}/en/collection/${woning.id}`
  const breadcrumbs = [
    { name: 'Home', url: isNl ? baseUrl : isFr ? `${baseUrl}/fr` : `${baseUrl}/en` },
    { name: isNl ? 'de collectie' : isFr ? 'la collection' : 'the collection', url: collectieUrl },
    { name: woning.naam, url: pandUrl },
  ]

  const boekbaar = woning.externBoeken ? null : boekbaarViaHostaway(woning.id)
  const opAanvraag = !!woning.opAanvraag && !woning.comingSoon && !!woning.maxGasten
  // Labelhuis via moroww: dezelfde weg als de eigen collectie (kalender, prijs, betalen).
  const labelViaMoroww = woning.externBoeken ? !!boekbaarViaHostaway(woning.id) : false
  const labelRegeling = labelViaMoroww || boekbaar ? await labelAnnulering(woning.id, locale) : null
  // Zolang afrekenen via moroww uit staat: een boekingsaanvraag naar moroww.
  const labelAanvraag = !labelViaMoroww && !!woning.externBoeken && labelAanvraagHuis(woning.id)
  const kiesData = !!boekbaar || opAanvraag || labelViaMoroww || labelAanvraag
  // Link naar de boekingssite van de beheerder, enkel als moroww zelf niet boekt.
  const extern = labelViaMoroww || labelAanvraag ? undefined : woning.externBoeken
  const auditMaand = maandLang(woning.geauditeerdOp, locale)
  const prijsLabel = woning.prijs ? `${t('from_label')} €${woning.prijs} ${t('per_night')}` : null

  const kerncijfers = [
    woning.maxGasten ? { Icoon: Users, tekst: t('facts_guests', { count: woning.maxGasten }) } : null,
    woning.slaapkamers ? { Icoon: BedDouble, tekst: t('facts_bedrooms', { count: woning.slaapkamers }) } : null,
    woning.badkamers ? { Icoon: Bath, tekst: t('facts_bathrooms', { count: woning.badkamers }) } : null,
    woning.oppervlakte ? { Icoon: Maximize2, tekst: woning.oppervlakte } : null,
  ].filter((k): k is NonNullable<typeof k> => k !== null)

  // Per-pand override via `fotoNaBeschrijving` / `fotoNaBuurt`:
  //   undefined → default (fotos[2] resp. fotos[3])
  //   null      → expliciet geen foto bij die sectie
  //   string    → dat specifieke pad gebruiken
  const fotoNaBeschrijving =
    woning.fotoNaBeschrijving === undefined ? woning.fotos[2] : woning.fotoNaBeschrijving
  const fotoNaBuurt =
    woning.fotoNaBuurt === undefined ? woning.fotos[3] : woning.fotoNaBuurt

  // De hero draait door het eerste zestal, vanaf de herofoto. De strook
  // verderop toont de rest, zodat geen beeld twee keer na elkaar opduikt.
  const heroIndex = Math.max(0, woning.fotos.indexOf(woning.heroFoto))
  const alle = woning.fotos.map((_, i) => i)
  const diashow = [heroIndex, ...alle.filter((i) => i !== heroIndex)].slice(0, 6)
  const rest = alle.filter((i) => !diashow.includes(i))
  const strook = rest.length >= 4 ? rest : alle

  const alineas = (tekst: string) => tekst.split('\n\n').filter((a) => a.trim() !== '')

  // waaromOpgenomen is opgebouwd als kop + alinea's die elk openen met een
  // korte reden ("Om het gebouw."). Die eerste zin wordt de tussenkop.
  const standaard = woning.waaromOpgenomen ? alineas(lw(woning.waaromOpgenomen, locale)) : []
  const standaardRedenen = standaard.slice(1).map((a) => {
    const einde = a.indexOf('. ')
    return einde === -1 ? { kop: a, rest: '' } : { kop: a.slice(0, einde + 1), rest: a.slice(einde + 2) }
  })

  const ervaring = ervaringVan(woning.id, woning.fotos)
  const paneel = await BoekingsPaneel({ woning, locale })

  // Twee andere huizen uit dezelfde collectie; is die te klein, aangevuld
  // met de andere collectie.
  const anderen = alleWoningen(locale).filter((w) => w.id !== woning.id)
  const verwant = [
    ...anderen.filter((w) => w.collectie === woning.collectie),
    ...anderen.filter((w) => w.collectie !== woning.collectie),
  ].slice(0, 2)

  const reviews = woning.reviews ?? []

  const beeld = (src: string, sizes: string, className: string, altSuffix: string) =>
    woning.fotos.includes(src) ? (
      <FotoKnop index={woning.fotos.indexOf(src)} sizes={sizes} className={className} />
    ) : (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={src} alt={`${woning.naam} — ${altSuffix}`} fill sizes={sizes} className="object-cover" />
      </div>
    )

  // Op een lichte pagina leest donker glas als een gat; buiten de hero is het glas licht.
  const GLAS_LICHT = 'bg-white/70 backdrop-blur-xl backdrop-saturate-150 border border-white/70 shadow-[0_30px_60px_-30px_rgba(26,26,26,0.45)]'

  return (
    <Register kant="gast">
      <BreadcrumbListJsonLd items={breadcrumbs} />
      <VacationRentalJsonLd
        name={woning.naam}
        description={lw(woning.beschrijving, locale)}
        image={woning.heroFoto}
        pricePerNight={woning.prijs}
        maxOccupancy={woning.maxGasten}
        address={woning.locatie}
        url={pandUrl}
        amenities={woning.amenities}
      />

      <GalerijProvider
        fotos={woning.fotos}
        naam={woning.naam}
        alts={woning.fotoAlts ? lwArr(woning.fotoAlts, locale) : undefined}
        labels={{
          sluit: t('gallery_close'),
          vorige: t('gallery_prev'),
          volgende: t('gallery_next'),
          foto: t('gallery_photo', { name: woning.naam, n: '{n}' }),
        }}
      >
        {/* Kop en fotomozaïek, zoals de grote boekingssites: naam, ligging,
            bewaren, en vijf beelden waarvan het eerste groot. Elke foto opent
            de galerij. Op mobiel één beeld met de knop naar alle foto's. */}
        <section className="mx-auto max-w-7xl px-6 md:px-12 pt-28 md:pt-32">
          <nav className="text-audit text-moroww-ink-2">
            <Link href={isNl ? '/collectie' : isFr ? '/fr/collection' : '/en/collection'} className="hover:text-moroww-dark transition-colors">
              {t('breadcrumb_collection')}
            </Link>
            <span className="mx-2">·</span>
            <span>{woning.buitenland ? woning.locatie : `${woning.collectie} · ${woning.locatie}`}</span>
          </nav>
          <div className="mt-mw-3 flex flex-wrap items-end justify-between gap-mw-3">
            <div className="min-w-0">
              <h1 className="font-semibold text-moroww-dark leading-[1.02] tracking-[-0.03em]" style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)' }}>
                {woning.naam}
              </h1>
              <p className="mt-mw-2 max-w-[60ch] text-body-lg text-moroww-ink-2">{lw(woning.slogan, locale)}</p>
            </div>
            <BewaarKnop
              woningId={woning.id}
              className="border border-moroww-rule bg-white text-moroww-dark hover:bg-moroww-blush"
            />
          </div>

          <div className="relative mt-mw-5 grid h-[46vh] min-h-[300px] grid-cols-1 gap-2 overflow-hidden rounded-3xl md:h-[62vh] md:max-h-[600px] md:grid-cols-4 md:grid-rows-2">
            <FotoKnop index={diashow[0]} priority sizes="(max-width: 768px) 100vw, 50vw" className="h-full w-full md:col-span-2 md:row-span-2" />
            {diashow.slice(1, 5).map((i) => (
              <FotoKnop key={i} index={i} sizes="25vw" className="hidden h-full w-full md:block" />
            ))}
            <AlleFotosKnop
              label={t('all_photos', { count: woning.fotos.length })}
              className="absolute bottom-mw-3 right-mw-3 inline-flex items-center gap-2 rounded-full border border-moroww-dark/15 bg-white px-4 py-2 text-sm font-semibold text-moroww-dark shadow-md hover:bg-moroww-blush transition-colors"
            />
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-6 md:px-12 pt-mw-6 lg:pt-mw-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-x-mw-8">

            {/* LINKS · het verhaal — kolom 1 tot 7 */}
            <div className="lg:col-span-7">
              {/* Samenvatting: wat voor huis, voor hoeveel mensen. */}
              <div className="border-b border-moroww-rule pb-mw-5">
                <h2 className="text-h3 text-moroww-dark">
                  {isNl ? `Volledig huis in ${woning.locatie}` : isFr ? `Maison entière à ${woning.locatie}` : `Entire home in ${woning.locatie}`}
                </h2>
                {kerncijfers.length > 0 && (
                  <p className="mt-1 text-body text-moroww-ink-2">{kerncijfers.map((k) => k.tekst).join(' · ')}</p>
                )}
                {ideaalVoor(woning).length > 0 && (
                  <p className="mt-mw-3 flex flex-wrap items-center gap-2 text-sm text-moroww-ink-2">
                    <span>{isNl ? 'ideaal voor' : isFr ? 'idéal pour' : 'ideal for'}</span>
                    {ideaalVoor(woning).map((g) => (
                      <span key={g} className="rounded-full border border-moroww-rule bg-white px-3 py-1 text-moroww-dark">
                        {GEZELSCHAP_NAAM[g][isNl ? 'nl' : isFr ? 'fr' : 'en']}
                      </span>
                    ))}
                  </p>
                )}
              </div>

              {/* In plaats van sterren: het label. Persoonlijk bezocht, met de maand. */}
              <div className="mt-mw-5 flex items-center gap-mw-4 rounded-3xl border border-moroww-rule bg-white p-mw-4">
                <Image src="/images/Moroww_Certified_01_RGB.png" alt="moroww certified" width={64} height={64} className="h-12 w-12 shrink-0" />
                <div className="min-w-0">
                  <p className="text-body font-semibold text-moroww-dark">{isNl ? 'moroww-label' : isFr ? 'label moroww' : 'moroww label'}</p>
                  <p className="text-sm text-moroww-ink-2">
                    {isNl ? 'Persoonlijk bezocht en gekeurd' : isFr ? 'Visitée et contrôlée en personne' : 'Personally visited and checked'}
                    {auditMaand ? ` · ${auditMaand}` : ''}
                  </p>
                </div>
                {reviews.length > 0 && (
                  <a href="#reviews" className="ml-auto shrink-0 border-l border-moroww-rule pl-mw-4 text-center hover:opacity-80">
                    <span className="block text-h3 leading-none text-moroww-dark">{reviews.length}</span>
                    <span className="mt-1 block text-xs text-moroww-ink-2">{isNl ? 'gastenreviews' : isFr ? 'avis de voyageurs' : 'guest reviews'}</span>
                  </a>
                )}
              </div>

              {/* Drie momenten: een foto en één zin. Zonder ingevulde momenten
                  (lib/momenten.ts) de drie eerste hoogtepunten als lijst. */}
              {momentenVan(woning.id, woning.fotos).length > 0 ? (
                <ul className="mt-mw-5 -mx-6 flex snap-x snap-mandatory gap-mw-3 overflow-x-auto scrollbar-hide border-b border-moroww-rule px-6 pb-mw-5 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
                  {momentenVan(woning.id, woning.fotos).map((m) => (
                    <li key={m.foto} className="w-[72%] shrink-0 snap-start sm:w-auto">
                      <FotoKnop index={woning.fotos.indexOf(m.foto)} sizes="(max-width: 640px) 100vw, 20vw" className="aspect-[4/5] w-full rounded-2xl" />
                      <p className="mt-mw-2 text-body text-moroww-dark">{lw(m.tekst, locale)}</p>
                    </li>
                  ))}
                </ul>
              ) : woning.hoogtepunten.length > 0 ? (
                <ul className="mt-mw-5 space-y-mw-4 border-b border-moroww-rule pb-mw-5">
                  {lwArr(woning.hoogtepunten, locale).slice(0, 3).map((h) => (
                    <li key={h} className="flex items-start gap-mw-4 text-body-lg text-moroww-dark">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-moroww-rule bg-white">
                        <Check className="h-5 w-5 text-moroww-label-tekst" strokeWidth={2} aria-hidden />
                      </span>
                      <span className="pt-1.5">{h}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              <p className="mt-mw-5 max-w-[58ch] text-body-lg text-moroww-dark">{lw(woning.introductie, locale)}</p>

              {/* Eén gastenstem bovenaan, waar de beslissing valt. */}
              {reviews[0] && (
                <figure className="mt-mw-6 max-w-[52ch] border-l-2 border-moroww-label pl-mw-4">
                  <blockquote className="text-body-lg italic text-moroww-dark line-clamp-3">
                    &ldquo;{lw(reviews[0].citaat, locale)}&rdquo;
                  </blockquote>
                  <figcaption className="mt-2 text-audit text-moroww-ink-2">
                    {reviews[0].naam}
                    {reviews.length > 1 && (
                      <>
                        {' · '}
                        <a href="#reviews" className="underline underline-offset-2 hover:text-moroww-dark">
                          {t('all_reviews', { count: reviews.length })}
                        </a>
                      </>
                    )}
                  </figcaption>
                </figure>
              )}

              {/* Boekingspaneel op mobiel — inline, geen sticky */}
              <div id="boeken-mobiel" className="lg:hidden mt-mw-6 scroll-mt-24">{paneel}</div>

              {/* Een verblijf in hoofdstukken: aankomen, overdag, 's avonds, slapen.
                  Editoriaal, met een foto per moment. Zonder hoofdstukken
                  (lib/ervaring.ts) de redenen uit de audit, zoals voorheen. */}
              {ervaring.length > 0 ? (
                <section className="mt-mw-8 border-t border-moroww-rule pt-mw-8">
                  <h2 className="text-h3 text-moroww-dark">{isNl ? `een verblijf in ${woning.naam}` : isFr ? `un séjour à ${woning.naam}` : `staying at ${woning.naam}`}</h2>
                  <ErvaringSlides
                    slides={ervaring.map((hs) => ({
                      label: lw(MOMENT_NAAM[hs.moment], locale),
                      kop: lw(hs.kop, locale),
                      tekst: lw(hs.tekst, locale),
                      index: woning.fotos.indexOf(hs.foto),
                    }))}
                    labels={{ vorige: isNl ? 'vorig moment' : isFr ? 'moment précédent' : 'previous moment', volgende: isNl ? 'volgend moment' : isFr ? 'moment suivant' : 'next moment' }}
                  />
                  <p className="mt-mw-6">
                    <Link
                      href={isNl ? '/de-standaard' : isFr ? '/fr/le-standard' : '/en/the-standard'}
                      className="text-audit text-moroww-dark underline underline-offset-4 decoration-moroww-label hover:decoration-moroww-dark transition-colors"
                    >
                      {t('label_link_short')}
                    </Link>
                  </p>
                </section>
              ) : (standaardRedenen.length > 0 || woning.hoogtepunten.length > 0) && (
                <section className="mt-mw-8 border-t border-moroww-rule pt-mw-8">
                  <h2 className="text-h3 text-moroww-dark">{t('worth_title')}</h2>

                  {standaardRedenen.length > 0 && (
                    <ol className="mt-mw-6 border-t border-moroww-rule">
                      {standaardRedenen.map(({ kop, rest }, n) => (
                        <li key={kop} className="grid grid-cols-[3rem_1fr] md:grid-cols-[5rem_1fr] gap-x-mw-3 border-b border-moroww-rule py-mw-5">
                          <span className="text-h2 text-moroww-label tabular-nums leading-none" aria-hidden>
                            {String(n + 1).padStart(2, '0')}
                          </span>
                          <div className="max-w-[52ch]">
                            <h3 className="text-[clamp(1.25rem,1.8vw,1.6rem)] font-semibold leading-tight tracking-[-0.01em] text-moroww-dark">{kop}</h3>
                            {rest && <p className="mt-mw-2 text-body text-moroww-ink-2">{rest}</p>}
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}

                  {woning.hoogtepunten.length > 3 && (
                    <>
                      <h3 className="mt-mw-6 text-audit text-moroww-ink-2">{t('in_short')}</h3>
                      <ul className="mt-mw-3 grid grid-cols-1 sm:grid-cols-2 gap-x-mw-5 gap-y-mw-3">
                        {lwArr(woning.hoogtepunten, locale).slice(3).map((h) => (
                          <li key={h} className="flex gap-3 text-body text-moroww-dark">
                            <Check className="h-[18px] w-[18px] shrink-0 mt-[3px] text-moroww-label-tekst" strokeWidth={2} aria-hidden />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  <p className="mt-mw-5">
                    <Link
                      href={isNl ? '/de-standaard' : isFr ? '/fr/le-standard' : '/en/the-standard'}
                      className="text-audit text-moroww-dark underline underline-offset-4 decoration-moroww-label hover:decoration-moroww-dark transition-colors"
                    >
                      {t('label_link_short')}
                    </Link>
                  </p>
                </section>
              )}

              {/* Over deze woning */}
              <section className="mt-mw-8 border-t border-moroww-rule pt-mw-8">
                <h2 className="text-h3 text-moroww-dark">{t('about_title')}</h2>
                <div className="mt-mw-4 max-w-[58ch] space-y-mw-3">
                  {alineas(lw(woning.volledigeBeschrijving, locale)).map((a, n) => (
                    <p key={a} className={n === 0 ? 'text-body-lg text-moroww-dark' : 'text-body text-moroww-dark'}>{a}</p>
                  ))}
                </div>
                {fotoNaBeschrijving &&
                  beeld(
                    fotoNaBeschrijving,
                    '(max-width: 1024px) 100vw, 55vw',
                    'mt-mw-6 aspect-[4/3] w-full rounded-2xl',
                    t('atmosphere_alt_suffix'),
                  )}
              </section>

              <PandDetails
                id={woning.id}
                locale={locale}
                labels={{ kamers: t('rooms_title'), voorzieningen: t('amenities_title'), ligging: t('location_title'), parkeren: t('parking_label') }}
              />

              {/* Goed om te weten: aankomst, huisregels, annuleren, prijs,
                  veiligheid en wie verhuurt — wat een boekingspagina moet vermelden. */}
              <GoedOmTeWeten
                woning={woning}
                locale={locale}
                annulering={labelRegeling}
                wijze={boekbaar ? 'eigen' : labelViaMoroww ? 'label' : labelAanvraag ? 'labelAanvraag' : opAanvraag ? 'aanvraag' : woning.externBoeken ? 'extern' : 'geen'}
              />
              {woning.tags.length > 0 && (
                <ul className="mt-mw-4 flex flex-wrap gap-2 max-w-[58ch]">
                  {lwArr(woning.tags, locale).map((tag) => (
                    <li key={tag} className="rounded-full border border-moroww-rule bg-white/60 px-3 py-1.5 text-audit text-moroww-ink-2">{tag}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* RECHTS · boekingspaneel — kolom 9 tot 12, sticky vanaf lg */}
            <aside id="boeken" className="hidden lg:block lg:col-span-4 lg:col-start-9 scroll-mt-24">
              {/* Het paneel wordt hoger zodra de gast data kiest; op een laptopscherm moet de
                  knop bereikbaar blijven, dus het scrolt binnen de schermhoogte. */}
              <div data-lenis-prevent className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto overscroll-contain scrollbar-hide rounded-3xl pb-mw-4">{paneel}</div>
            </aside>
          </div>
        </div>

        {/* Rondleiding — doorlopende strook, de hele reeks in de galerij */}
        {strook.length > 0 && (
          <section className="mt-mw-10">
            <h2 className="mx-auto max-w-7xl px-6 md:px-12 text-h3 text-moroww-dark">{t('tour_title', { name: woning.naam })}</h2>
            <div className="mt-mw-5">
              <FotoCarrousel indices={strook} />
            </div>
          </section>
        )}

        {/* De buurt — beeld en tekst naast elkaar, binnen de kolom */}
        {woning.buurt && (
          <section className="mx-auto mt-mw-10 max-w-7xl px-6 md:px-12">
            <div className="grid overflow-hidden rounded-3xl border border-moroww-rule bg-white md:grid-cols-2">
              {fotoNaBuurt && beeld(fotoNaBuurt, '(max-width: 768px) 100vw, 50vw', 'h-72 w-full md:h-full md:min-h-[420px]', t('surroundings_alt_suffix'))}
              <div className="p-mw-5 md:p-mw-8">
                <p className="text-audit text-moroww-label-tekst">{woning.locatie}</p>
                <h2 className="mt-mw-2 text-h3 text-moroww-dark">{t('neighbourhood_title')}</h2>
                <p className="mt-mw-4 text-body text-moroww-dark">{lw(woning.buurt, locale)}</p>
              </div>
            </div>
          </section>
        )}
      </GalerijProvider>

      {/* Wat gasten zeggen — groot, want dit is wat overtuigt */}
      {reviews.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 md:px-12 mt-mw-10">
          <h2 id="reviews" className="text-h3 text-moroww-dark scroll-mt-24">{t('reviews_label')}</h2>
          <div className="mt-mw-5 grid grid-cols-1 md:grid-cols-2 gap-x-mw-6 gap-y-mw-6">
            {reviews.map(({ citaat, naam, datum }) => (
              <figure key={naam} className="border-t border-moroww-rule pt-mw-4">
                <blockquote className="text-[clamp(1.25rem,1.8vw,1.6rem)] leading-snug tracking-[-0.01em] text-moroww-dark">
                  &ldquo;{lw(citaat, locale)}&rdquo;
                </blockquote>
                <figcaption className="mt-mw-3 text-audit text-moroww-ink-2">
                  {[naam, maandLang(datum, locale)].filter(Boolean).join(' · ')}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Afsluiter — wie tot hier leest, krijgt de beslissing nog één keer
          aangereikt in plaats van terug te moeten scrollen. */}
      {kiesData && (
        <section className="mx-auto max-w-7xl px-6 md:px-12 mt-mw-10">
          <div className="relative overflow-hidden rounded-[32px]">
            <Image src={woning.heroFoto} alt="" fill sizes="(max-width: 1280px) 100vw, 80rem" className="object-cover" />
            <div className="relative px-mw-4 py-mw-8 md:px-mw-8 md:py-mw-10">
              <div className={`${GLAS_LICHT} max-w-lg rounded-3xl p-mw-5 md:p-mw-6`}>
                <h2 className="text-h2 text-moroww-dark">{t('closing_title', { name: woning.naam })}</h2>
                <p className="mt-mw-3 text-body text-moroww-ink-2">
                  {[prijsLabel, opAanvraag || labelAanvraag ? (isNl ? 'op aanvraag' : isFr ? 'sur demande' : 'on request') : labelViaMoroww ? (isNl ? 'rechtstreeks via moroww' : isFr ? 'en direct via moroww' : 'directly through moroww') : t('trust_cancel')].filter(Boolean).join(' · ')}
                </p>
                <NaarBoekenKnop
                  doelIds={['boeken', 'boeken-mobiel']}
                  label={t('mobile_cta')}
                  className="mt-mw-5 rounded-full px-mw-5 py-3 font-semibold bg-moroww-orange text-moroww-dark hover:bg-moroww-orange/85 transition-colors"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Labelhuis: zelfde afsluiter, met de link naar de eigenaar. */}
      {extern && (
        <section className="mx-auto max-w-7xl px-6 md:px-12 mt-mw-10">
          <div className="relative overflow-hidden rounded-[32px]">
            <Image src={woning.heroFoto} alt="" fill sizes="(max-width: 1280px) 100vw, 80rem" className="object-cover" />
            <div className="relative px-mw-4 py-mw-8 md:px-mw-8 md:py-mw-10">
              <div className={`${GLAS_LICHT} max-w-lg rounded-3xl p-mw-5 md:p-mw-6`}>
                <h2 className="text-h2 text-moroww-dark">{t('closing_title', { name: woning.naam })}</h2>
                <p className="mt-mw-3 text-body text-moroww-ink-2">
                  {isNl ? 'Je boekt rechtstreeks bij de eigenaar.' : isFr ? 'Vous réservez directement auprès du propriétaire.' : 'You book directly with the owner.'}
                </p>
                <a
                  href={extern}
                  target="_blank"
                  rel="noopener"
                  className="mt-mw-5 inline-flex rounded-full px-mw-5 py-3 font-semibold bg-moroww-orange text-moroww-dark hover:bg-moroww-orange/85 transition-colors"
                >
                  {isNl ? 'bekijk data en prijs ↗' : isFr ? 'voir les dates et le prix ↗' : 'see dates and price ↗'}
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Wie deze data of dit huis niet vindt, krijgt een volgende stap
          binnen dezelfde collectie in plaats van een doodlopend einde. */}
      {verwant.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 md:px-12 mt-mw-10 pb-mw-10">
          <h2 className="text-h2 text-moroww-dark">
            {woning.buitenland ? (isNl ? 'ook in de collectie' : isFr ? 'aussi dans la collection' : 'also in the collection') : t('more_in', { collection: woning.collectie })}
          </h2>
          <div className="mt-mw-5 grid grid-cols-1 md:grid-cols-2 gap-8">
            {verwant.map((w) => (
              <PandKaart
                key={w.id}
                href={{ pathname: '/collectie/[id]', params: { id: w.id } }}
                beeld={w.heroFoto}
                beeldAlt={w.naam}
                titel={w.naam}
                plaats={w.locatie}
                auditItems={[
                  w.soort === 'b&b' ? 'b&b' : '',
                  w.slaapkamers ? `${w.slaapkamers} ${t('bedrooms')}` : '',
                  w.maxGasten ? `${w.maxGasten} ${t('guests')}` : '',
                  w.prijs ? `${t('from_label')} €${w.prijs} ${t('per_night')}` : '',
                ]}
              />
            ))}
          </div>
        </section>
      )}

      {kiesData && (
        <MobielBoekBalk doelId="boeken-mobiel" prijsLabel={prijsLabel} knopLabel={t('mobile_cta')} />
      )}
    </Register>
  );
}
