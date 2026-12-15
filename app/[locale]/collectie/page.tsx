import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { CollectieOverzicht } from "@/components/collectie/CollectieOverzicht";
import { CollectieHero } from "@/components/collectie/CollectieHero";
import { StreekNav } from "@/components/collectie/StreekNav";
import { SneakPeek } from "@/components/sections/SneakPeek";
import { Register } from "@/components/Register";
import { siteMetadata } from "@/lib/seo/siteMetadata";
import { sortForCollectie, type Locale } from "@/lib/woningen";
import { countWord } from "@/lib/getallen";
import { alleWoningen } from "@/lib/collectie";
import { MetWieFilter } from "@/components/sections/MetWie";
import { ideaalVoor, isGezelschap } from "@/lib/gezelschap";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const isNl = locale === 'nl'
  const isFr = locale === 'fr'
  return siteMetadata({
    titel: isNl ? 'De collectie — geselecteerde vakantiewoningen' : isFr ? 'La collection — maisons de vacances choisies' : 'The collection — selected holiday homes',
    beschrijving: isNl
      ? 'Karaktervolle vakantiewoningen, elk persoonlijk bezocht en geselecteerd. Per huis alles op een rij: slaapkamers, gasten, buitenruimte, parking en prijs.'
      : isFr ? 'Des maisons de vacances de caractère, chacune visitée en personne et choisie. Tout, maison par maison, côte à côte : chambres, voyageurs, espace extérieur, parking et prix.' : 'Holiday homes with character, each visited in person and selected. Everything per home side by side: bedrooms, guests, outdoor space, parking and price.',
    pad: isNl ? '/collectie' : isFr ? '/fr/collection' : '/en/collection',
    locale: isNl ? 'nl' : isFr ? 'fr' : 'en',
    hreflang: { nl: '/collectie', en: '/en/collection', fr: '/fr/collection' },
  })
}

export default async function CollectiePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ voor?: string }>
}) {
  const { locale } = await params
  const { voor } = await searchParams
  const gezelschap = isGezelschap(voor) ? voor : null
  setRequestLocale(locale)
  const isNl = locale === 'nl'
  const isFr = locale === 'fr'
  const loc: Locale = isNl ? 'nl' : isFr ? 'fr' : 'en'
  const woningen = alleWoningen(locale)
  const aantalHoofd = countWord(woningen.length, loc, true)
  const slides = sortForCollectie(woningen).map((w) => ({ id: w.id, src: w.heroFoto, naam: w.naam, plaats: w.locatie }))
  return (
    <Register kant="gast">
      {/* ── HERO ── */}
      <CollectieHero
        slides={slides}
        labels={{
          pauzeer: isNl ? 'pauzeer de foto’s' : isFr ? 'mettre les photos en pause' : 'pause the photos',
          speel: isNl ? 'speel de foto’s af' : isFr ? 'lancer les photos' : 'play the photos',
          dia: isNl ? 'foto' : isFr ? 'photo' : 'photo',
        }}
      >
        <p className="text-audit text-white/80">{isNl ? 'de collectie' : isFr ? 'la collection' : 'the collection'}</p>
        <h1 className="mt-mw-3 text-[clamp(2.4rem,5vw,4.75rem)] leading-[1.02] tracking-[-0.02em] font-semibold text-white max-w-[18ch] drop-shadow-md">
          {isNl ? 'verblijven die kloppen.' : isFr ? 'des séjours qui sonnent juste.' : 'stays that are right.'}
        </h1>
        <p className="mt-mw-4 text-body-lg text-white/90 max-w-[56ch] drop-shadow">
          {/* Op een gsm enkel het tweede deel: korter, en leesbaar op de foto. */}
          <span className="hidden sm:inline">
            {isNl
              ? 'We bouwen de plek waar je overal ter wereld een verblijf vindt dat klopt. '
              : isFr ? 'Nous construisons l\'endroit où vous trouvez un séjour qui sonne juste, partout dans le monde. ' : 'We are building the place where you find a stay that is right, anywhere in the world. '}
          </span>
          {isNl
            ? `${aantalHoofd} karaktervolle huizen onder één label, van de Belgische kust tot de Provence en Spanje.`
            : isFr ? `${aantalHoofd} maisons de caractère sous un seul label, de la côte belge à la Provence et à l'Espagne.` : `${aantalHoofd} homes with character under one label, from the Belgian coast to Provence and Spain.`}
        </p>
        <StreekNav actief="alles" locale={loc} />
      </CollectieHero>

      {/* ── OVERZICHT ── */}
      <section className="w-full px-6 md:px-12 mt-mw-8 mb-mw-8 lg:mb-mw-10">
        <div className="mx-auto max-w-7xl">
          <MetWieFilter actief={gezelschap} locale={locale} />
          <div className="mt-mw-5">
            <CollectieOverzicht woningen={gezelschap ? woningen.filter((w) => ideaalVoor(w).includes(gezelschap)) : woningen} locale={loc} />
          </div>
        </div>
      </section>

      {/* Sneak peek: twee panden die nog niet boekbaar zijn. */}
      <SneakPeek locale={locale} />
      <div className="mb-mw-8 lg:mb-mw-12" />
    </Register>
  );
}
