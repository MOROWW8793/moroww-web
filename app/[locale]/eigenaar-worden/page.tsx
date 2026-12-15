import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { EigenaarContent } from "./EigenaarContent";
import { EigenaarContentEN } from "./EigenaarContentEN";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { EigenaarFaqJsonLd } from "@/components/EigenaarFaqJsonLd";
import { siteMetadata } from "@/lib/seo/siteMetadata";

// ISR: EigenaarContent leest live uit screenings_publiek. Elk uur revalidaten
// zodat de Statrij meebeweegt met nieuwe keuringen zonder deploy.
export const revalidate = 3600

// Sinds WP K.5 is deze pagina bilinguaal. NL blijft op /eigenaar-worden;
// EN wordt via next-intl pathnames gemount op /en/become-an-owner.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const isNl = locale === 'nl'
  const isFr = locale === 'fr'
  return siteMetadata({
    titel: isNl
      ? 'Vakantiewoning verhuren in België met kwaliteitslabel'
      : isFr ? 'Louez votre maison de vacances en Belgique avec un label certifié' : 'Rent out your holiday home in Belgium with a certified label',
    beschrijving: isNl
      ? 'Het moroww-label voor karaktervolle vakantiewoningen in België: persoonlijk bezocht, elk jaar opnieuw. Je verhuurt zelf, wij staan in voor de standaard.'
      : isFr ? 'Le label moroww pour les maisons de vacances de caractère en Belgique : visitées en personne, chaque année à nouveau. Vous louez, nous répondons du standard.' : 'The moroww label for holiday homes with character in Belgium: visited in person, every year again. You rent it out, we vouch for the standard.',
    pad: isNl ? '/eigenaar-worden' : isFr ? '/fr/devenir-proprietaire' : '/en/become-an-owner',
    locale: isNl ? 'nl' : isFr ? 'fr' : 'en',
    ogBeeld: '/images/og-eigenaar.jpg',
    hreflang: { nl: '/eigenaar-worden', en: '/en/become-an-owner', fr: '/fr/devenir-proprietaire' },
  })
}

export default async function EigenaarWordenPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const isNl = locale === 'nl'
  return (
    <>
      {isNl ? <EigenaarContent /> : <EigenaarContentEN />}
      <FaqJsonLd />
      <EigenaarFaqJsonLd />
    </>
  );
}
