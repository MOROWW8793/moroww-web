import { NextRequest, NextResponse } from "next/server";
import { createQuote, GuestyBookingError } from "@/lib/guesty-booking";
import { boekbareWoning, isIsoDatum, offerteVan } from "@/lib/boeking";
import { boekbaarViaHostaway } from "@/lib/labelBoeken";
import { hostawayPrijs, HostawayFout } from "@/lib/hostaway";

export async function POST(req: NextRequest) {
  const { woningId, aankomst, vertrek, gasten, kortingscode } = await req.json();

  // Via moroww (labelhuis of eigen collectie): prijs uit Hostaway, zonder kortingscodes.
  const label = boekbaarViaHostaway(woningId);
  if (label) {
    if (!isIsoDatum(aankomst) || !isIsoDatum(vertrek) || aankomst >= vertrek) {
      return NextResponse.json({ error: "ongeldige data" }, { status: 400 });
    }
    if (!Number.isInteger(gasten) || gasten < 1 || gasten > label.maxGasten) {
      return NextResponse.json({ error: "ongeldig aantal gasten" }, { status: 400 });
    }
    try {
      return NextResponse.json(await hostawayPrijs(label.listingId, aankomst, vertrek, gasten));
    } catch (err) {
      if (err instanceof HostawayFout) {
        console.error("[boeking/offerte] hostaway", err.message);
        return NextResponse.json({ error: "niet beschikbaar" }, { status: err.status >= 500 ? 503 : 409 });
      }
      throw err;
    }
  }

  const woning = boekbareWoning(woningId);
  if (!woning) return NextResponse.json({ error: "onbekende woning" }, { status: 404 });
  if (!isIsoDatum(aankomst) || !isIsoDatum(vertrek) || aankomst >= vertrek) {
    return NextResponse.json({ error: "ongeldige data" }, { status: 400 });
  }
  if (!Number.isInteger(gasten) || gasten < 1 || gasten > woning.maxGasten) {
    return NextResponse.json({ error: "ongeldig aantal gasten" }, { status: 400 });
  }
  const code = typeof kortingscode === "string" ? kortingscode.trim().toUpperCase() : "";
  if (code && !/^[A-Z0-9_-]{2,40}$/.test(code)) {
    return NextResponse.json({ error: "ongeldige kortingscode" }, { status: 422 });
  }

  try {
    const aanvraag = {
      listingId: woning.listingId,
      checkIn: aankomst,
      checkOut: vertrek,
      guestsCount: gasten,
    };
    if (!code) return NextResponse.json(offerteVan(await createQuote(aanvraag)));

    // Guesty negeert een code die niet geldt stil, en meldt een toegepaste
    // code niet altijd in `coupons`. Wat telt is of het totaal zakt, dus
    // vergelijken we met dezelfde offerte zonder code.
    const [basis, metCode] = await Promise.all([
      createQuote(aanvraag),
      createQuote({ ...aanvraag, coupon: code }),
    ]);
    const zonder = offerteVan(basis);
    const met = offerteVan(metCode, code);
    if (met.totaal >= zonder.totaal) {
      console.warn("[boeking/offerte] kortingscode niet toegepast", code, JSON.stringify({
        coupons: metCode.coupons,
        totaal: [zonder.totaal, met.totaal],
      }));
      return NextResponse.json(
        { error: "ongeldige kortingscode", reden: "niet_toegepast" },
        { status: 422 },
      );
    }
    return NextResponse.json(met);
  } catch (err) {
    // Guesty weigert een offerte bij niet-beschikbare data of min-nachten;
    // die fout gaat als 409 terug zodat de UI andere data kan vragen.
    // 429 is Guesty die ons afremt, niet een probleem met de aanvraag.
    if (err instanceof GuestyBookingError && err.status === 429) {
      console.error("[boeking]", err.message);
      return NextResponse.json({ error: "even niet beschikbaar" }, { status: 503 });
    }
    // De data zijn al zonder code beschikbaar bevonden; een weigering mét
    // code ligt dus aan de code.
    if (code && err instanceof GuestyBookingError && err.status < 500) {
      console.error("[boeking/offerte] kortingscode", err.message);
      // Guesty's foutcode mee teruggeven: zonder serverlogs is dat de enige
      // manier om een misconfigureerde coupon van een typfout te onderscheiden.
      const guestyCode = (err.body as { error?: { code?: string } } | null)?.error?.code;
      return NextResponse.json(
        { error: "ongeldige kortingscode", reden: guestyCode ?? "geweigerd" },
        { status: 422 },
      );
    }
    if (err instanceof GuestyBookingError && err.status < 500) {
      console.error("[boeking/offerte]", err.message);
      return NextResponse.json({ error: "niet beschikbaar" }, { status: 409 });
    }
    throw err;
  }
}
