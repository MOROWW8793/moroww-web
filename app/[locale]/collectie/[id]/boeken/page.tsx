import { notFound } from "next/navigation";
import { Register } from "@/components/Register";
import { lw, type Locale } from "@/lib/woningen";
import { boekbareWoning, isIsoDatum } from "@/lib/boeking";
import { Checkout } from "./Checkout";
import { LabelCheckout } from "./LabelCheckout";
import { boekbaarViaHostaway, labelAnnulering } from "@/lib/labelBoeken";
import { huisregels } from "@/lib/huisregels";

interface Props {
  params: Promise<{ locale: string; id: string }>;
  searchParams: Promise<{ aankomst?: string; vertrek?: string; gasten?: string }>;
}

export const metadata = { robots: { index: false, follow: false } };

export default async function BoekenPage({ params, searchParams }: Props) {
  const { id, locale } = await params;
  const q = await searchParams;

  // Via moroww (labelhuis of eigen collectie): prijs uit Hostaway, betalen met Stripe.
  const label = boekbaarViaHostaway(id);
  if (label) {
    const g = Number(q.gasten);
    if (!isIsoDatum(q.aankomst) || !isIsoDatum(q.vertrek) || q.aankomst >= q.vertrek || !Number.isInteger(g) || g < 1 || g > label.maxGasten) {
      notFound();
    }
    const regeling = await labelAnnulering(label.id, locale === "en" ? "en" : locale === "fr" ? "fr" : "nl");
    if (!regeling) notFound();
    return (
      <Register kant="gast">
        <LabelCheckout
          woning={{ id: label.id, naam: label.naam, plaats: label.plaats(locale), heroFoto: label.heroFoto, huisregels: huisregels(label, locale), annulering: regeling.regels }}
          aankomst={q.aankomst}
          vertrek={q.vertrek}
          gasten={g}
        />
      </Register>
    );
  }

  const woning = boekbareWoning(id);
  if (!woning) notFound();

  const gasten = Number(q.gasten);
  if (
    !isIsoDatum(q.aankomst) ||
    !isIsoDatum(q.vertrek) ||
    q.aankomst >= q.vertrek ||
    !Number.isInteger(gasten) ||
    gasten < 1 ||
    gasten > woning.maxGasten
  ) {
    notFound();
  }

  const review = woning.reviews?.[0];

  return (
    <Register kant="gast">
      <Checkout
        woning={{
          id: woning.id,
          naam: woning.naam,
          locatie: woning.locatie,
          heroFoto: woning.heroFoto,
          inCheckin: woning.inCheckin,
          uitCheckin: woning.uitCheckin,
          review: review ? { citaat: lw(review.citaat, locale as Locale), naam: review.naam } : null,
        }}
        aankomst={q.aankomst}
        vertrek={q.vertrek}
        gasten={gasten}
      />
    </Register>
  );
}
