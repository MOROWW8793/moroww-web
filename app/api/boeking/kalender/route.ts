import { NextRequest, NextResponse } from "next/server";
import { getCalendar, GuestyBookingError } from "@/lib/guesty-booking";
import { boekbareWoning, type KalenderDag } from "@/lib/boeking";
import { isLabelWoning, labelKalender, LabelKalenderFout } from "@/lib/labelKalender";
import { aanvraagKalender, isAanvraagWoning } from "@/lib/aanvraagKalender";
import { boekbaarViaHostaway } from "@/lib/labelBoeken";
import { hostawayKalender, HostawayFout } from "@/lib/hostaway";

const DAGEN_VOORUIT = 365;

function iso(d: Date) {
  return d.toISOString().slice(0, 10);
}

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("woning");
  const woning = boekbareWoning(id);

  // Huis dat via moroww te boeken is (labelhuis of eigen collectie): kalender
  // live uit Hostaway, met minimumduur en aankomstdagen. Antwoordt Hostaway
  // niet, dan voor een labelhuis de iCal-feed.
  const viaMoroww = boekbaarViaHostaway(id);
  if (viaMoroww) {
    const van = new Date();
    const tot = new Date(van.getTime() + DAGEN_VOORUIT * 86_400_000);
    try {
      return NextResponse.json(await hostawayKalender(viaMoroww.listingId, iso(van), iso(tot)), {
        headers: { "Cache-Control": "s-maxage=300, stale-while-revalidate=600" },
      });
    } catch (err) {
      if (!(err instanceof HostawayFout)) throw err;
      console.error("[boeking/kalender] hostaway", err.message);
    }
  }

  // Labelhuizen en huizen op aanvraag: geen Guesty, wel de iCal-feed van de eigenaar.
  const opAanvraag = isAanvraagWoning(id);
  if (opAanvraag || (!woning && isLabelWoning(id))) {
    try {
      const kalender = opAanvraag
        ? await aanvraagKalender(id, iso(new Date()), DAGEN_VOORUIT)
        : await labelKalender(id as string, iso(new Date()), DAGEN_VOORUIT);
      return NextResponse.json(kalender, {
        headers: { "Cache-Control": "s-maxage=900, stale-while-revalidate=1800" },
      });
    } catch (err) {
      if (err instanceof LabelKalenderFout) {
        console.error("[boeking/kalender]", err.message);
        return NextResponse.json({ error: "kalender niet beschikbaar" }, { status: 503 });
      }
      throw err;
    }
  }

  if (!woning) return NextResponse.json({ error: "onbekende woning" }, { status: 404 });
  // Eigen huis dat in Hostaway staat: daar is geen Guesty meer achter.
  if (viaMoroww) return NextResponse.json({ error: "kalender niet beschikbaar" }, { status: 503 });

  const van = new Date();
  const tot = new Date(van.getTime() + DAGEN_VOORUIT * 86_400_000);
  let dagen;
  try {
    dagen = await getCalendar(woning.listingId, iso(van), iso(tot));
  } catch (err) {
    if (err instanceof GuestyBookingError) {
      console.error("[boeking/kalender]", err.message);
      return NextResponse.json({ error: "kalender niet beschikbaar" }, { status: 503 });
    }
    throw err;
  }

  const kalender: KalenderDag[] = dagen.map((d) => ({
    datum: d.date,
    vrij: d.status === "available",
    minNachten: d.minNights,
    geenAankomst: d.cta,
    geenVertrek: d.ctd,
  }));

  return NextResponse.json(kalender, {
    headers: { "Cache-Control": "s-maxage=300, stale-while-revalidate=600" },
  });
}
