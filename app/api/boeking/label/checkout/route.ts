import { NextRequest, NextResponse } from 'next/server'
import { isIsoDatum } from '@/lib/boeking'
import { betalenViaHostaway, boekbaarViaHostaway, db, labelAnnulering, nachtenTussen } from '@/lib/labelBoeken'
import { hostawayPrijs, hostawaySetupIntent, hostawayStripeSleutel, hostawayVrij, HostawayFout } from '@/lib/hostaway'
import { maakCheckoutSessie, StripeFout } from '@/lib/stripe'
import { demoAan } from '@/lib/demo'
import { gastSessie } from '@/lib/gast'
import { BOEKINGSVOORWAARDEN_VERSIE } from '@/lib/boekingsvoorwaarden'
import { isGezelschap } from '@/lib/gezelschap'

// Start de betaling van een labelhuis. Beschikbaarheid en prijs worden hier
// opnieuw bij Hostaway nagevraagd: wat de browser stuurt, telt niet.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function tekst(s: unknown, max = 100): s is string {
  return typeof s === 'string' && s.trim().length > 0 && s.length <= max
}

export async function POST(req: NextRequest) {
  const { woningId, aankomst, vertrek, gasten, gast, locale, akkoord, gezelschap, reden } = await req.json().catch(() => ({}))
  const taal: 'nl' | 'en' | 'fr' = locale === 'en' ? 'en' : locale === 'fr' ? 'fr' : 'nl'

  const woning = boekbaarViaHostaway(woningId)
  if (!woning) return NextResponse.json({ error: 'onbekende woning' }, { status: 404 })
  if (!isIsoDatum(aankomst) || !isIsoDatum(vertrek) || aankomst >= vertrek) {
    return NextResponse.json({ error: 'ongeldige data' }, { status: 400 })
  }
  if (!Number.isInteger(gasten) || gasten < 1 || gasten > woning.maxGasten) {
    return NextResponse.json({ error: 'ongeldig aantal gasten' }, { status: 400 })
  }
  if (!isGezelschap(gezelschap)) {
    return NextResponse.json({ error: 'kies wie er meekomt' }, { status: 400 })
  }
  if (akkoord !== true) {
    return NextResponse.json({ error: 'voorwaarden niet aanvaard' }, { status: 400 })
  }
  if (
    !gast ||
    !tekst(gast.voornaam) ||
    !tekst(gast.achternaam) ||
    !tekst(gast.telefoon, 40) ||
    !tekst(gast.email, 200) ||
    !EMAIL.test(gast.email)
  ) {
    return NextResponse.json({ error: 'ongeldige gastgegevens' }, { status: 400 })
  }

  // Zonder regeling heeft de gast niets kunnen aanvaarden.
  if (!(await labelAnnulering(woning.id, taal))) {
    return NextResponse.json({ error: 'even niet beschikbaar' }, { status: 503 })
  }

  let totaal: number
  try {
    if (!(await hostawayVrij(woning.listingId, aankomst, vertrek))) {
      return NextResponse.json({ error: 'niet beschikbaar' }, { status: 409 })
    }
    totaal = (await hostawayPrijs(woning.listingId, aankomst, vertrek, gasten)).totaal
  } catch (err) {
    if (err instanceof HostawayFout) {
      console.error('[label/checkout]', err.message)
      return NextResponse.json({ error: 'even niet beschikbaar' }, { status: 503 })
    }
    throw err
  }
  if (!(totaal > 0)) return NextResponse.json({ error: 'geen prijs' }, { status: 409 })

  // Demomodus: geen database, geen Stripe. Meteen naar de bevestiging.
  if (demoAan()) {
    const pad = taal === 'nl' ? `/collectie/${woning.id}/bevestigd` : taal === 'fr' ? `/fr/collection/${woning.id}/confirmation` : `/en/collection/${woning.id}/confirmed`
    const q = new URLSearchParams({ sessie: `cs_demo_${Date.now()}`, aankomst, vertrek, gasten: String(gasten), voornaam: gast.voornaam.trim(), bedrag: String(totaal) })
    return NextResponse.json({ url: `${pad}?${q}` })
  }

  // Aangemelde gast: boeking aan het account koppelen en de gegevens
  // bewaren, zodat ze de volgende keer al ingevuld staan.
  const ingelogd = await gastSessie().catch(() => null)
  if (ingelogd) {
    await db()
      .auth.admin.updateUserById(ingelogd.id, {
        user_metadata: { voornaam: gast.voornaam.trim(), achternaam: gast.achternaam.trim(), telefoon: gast.telefoon.trim() },
      })
      .catch(() => {})
  }

  const { data: boeking, error } = await db()
    .from('label_boekingen')
    .insert({
      gast_id: ingelogd?.id ?? null,
      voorwaarden_versie: BOEKINGSVOORWAARDEN_VERSIE,
      gezelschap,
      reden: typeof reden === 'string' && reden.trim() ? reden.trim().slice(0, 500) : null,
      akkoord_op: new Date().toISOString(),
      woning_id: woning.id,
      listing_id: woning.listingId,
      aankomst,
      vertrek,
      gasten,
      voornaam: gast.voornaam.trim(),
      achternaam: gast.achternaam.trim(),
      email: gast.email.trim().toLowerCase(),
      telefoon: gast.telefoon.trim(),
      bedrag: totaal,
      taal,
      status: 'open',
    })
    .select('id')
    .single()
  if (error || !boeking) {
    console.error('[label/checkout] opslaan', error?.message)
    return NextResponse.json({ error: 'even niet beschikbaar' }, { status: 503 })
  }

  // Betalen op de Stripe-account van het huis: de gast geeft zijn kaart op de
  // afrekenpagina zelf op. Het id van de setup intent dient later om de
  // boeking op de bevestigingspagina terug te vinden.
  if (betalenViaHostaway()) {
    try {
      const [clientSecret, publishableKey] = await Promise.all([hostawaySetupIntent(woning.listingId), hostawayStripeSleutel(woning.listingId)])
      const setupIntent = clientSecret.split('_secret_')[0]
      await db().from('label_boekingen').update({ stripe_sessie: setupIntent }).eq('id', boeking.id)
      return NextResponse.json({ boekingId: boeking.id, clientSecret, publishableKey })
    } catch (err) {
      if (!(err instanceof HostawayFout)) throw err
      console.error('[label/checkout] hostaway stripe', err.message)
      await db().from('label_boekingen').update({ status: 'fout', fout: err.message.slice(0, 500) }).eq('id', boeking.id)
      return NextResponse.json({ error: 'betaling niet beschikbaar' }, { status: 503 })
    }
  }

  const basis = process.env.NEXT_PUBLIC_SITE_URL || req.nextUrl.origin
  const pad = taal === 'nl' ? `/collectie/${woning.id}` : taal === 'fr' ? `/fr/collection/${woning.id}` : `/en/collection/${woning.id}`
  const bevestigd = taal === 'nl' ? `${pad}/bevestigd` : taal === 'fr' ? `${pad}/confirmation` : `${pad}/confirmed`
  const nachten = nachtenTussen(aankomst, vertrek)

  try {
    const sessie = await maakCheckoutSessie({
      boekingId: boeking.id,
      omschrijving: woning.naam,
      detail:
        taal === 'nl'
          ? `${aankomst} tot ${vertrek} · ${nachten} ${nachten === 1 ? 'nacht' : 'nachten'} · ${gasten} gasten`
          : taal === 'fr' ? `${aankomst} au ${vertrek} · ${nachten} ${nachten === 1 ? 'nuit' : 'nuits'} · ${gasten} voyageurs` : `${aankomst} to ${vertrek} · ${nachten} ${nachten === 1 ? 'night' : 'nights'} · ${gasten} guests`,
      bedragCent: Math.round(totaal * 100),
      email: gast.email.trim(),
      locale: taal,
      succesUrl: `${basis}${bevestigd}?sessie={CHECKOUT_SESSION_ID}`,
      annuleerUrl: `${basis}${pad}`,
    })
    await db().from('label_boekingen').update({ stripe_sessie: sessie.id }).eq('id', boeking.id)
    return NextResponse.json({ url: sessie.url })
  } catch (err) {
    if (err instanceof StripeFout) {
      console.error('[label/checkout] stripe', err.message)
      await db().from('label_boekingen').update({ status: 'fout', fout: err.message.slice(0, 500) }).eq('id', boeking.id)
      return NextResponse.json({ error: 'betaling niet beschikbaar' }, { status: 503 })
    }
    throw err
  }
}
