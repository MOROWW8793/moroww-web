import { NextRequest, NextResponse } from 'next/server'
import { betalenViaHostaway, db, huisNaam, mailBoeking, type LabelBoeking } from '@/lib/labelBoeken'
import { hostawayAnnuleer, hostawayBetaalmethode, hostawayCharges, hostawayReservatie, hostawayVrij } from '@/lib/hostaway'

// Tweede stap bij betalen op de Stripe-account van het huis. De gast heeft
// zijn betaalmethode bij Stripe opgegeven; hier komt de reservatie in Hostaway
// en hangt de betaalmethode eraan. Hostaway int daarna zelf het bedrag met zijn
// automatische betaalregel ("Total", 100% bij reservatie).
//
// moroww heeft geen sleutel van het Stripe-account van het huis en kan de
// betaalmethode dus niet zelf nakijken: Hostaway weigert ze als ze niet klopt,
// en dan gaat de reservatie meteen weer weg.

export const dynamic = 'force-dynamic'
export const maxDuration = 60

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const PM = /^pm_[A-Za-z0-9]{10,100}$/
const wacht = (ms: number) => new Promise((r) => setTimeout(r, ms))

export async function POST(req: NextRequest) {
  if (!betalenViaHostaway()) return NextResponse.json({ error: 'niet beschikbaar' }, { status: 404 })
  const { boekingId, betaalmethode } = await req.json().catch(() => ({}))
  if (typeof boekingId !== 'string' || !UUID.test(boekingId) || typeof betaalmethode !== 'string' || !PM.test(betaalmethode)) {
    return NextResponse.json({ error: 'ongeldige aanvraag' }, { status: 400 })
  }

  // Claim de boeking: alleen van 'open' naar 'betaald'. Een tweede aanvraag vindt niets meer.
  const { data: geclaimd } = await db()
    .from('label_boekingen')
    .update({ status: 'betaald' })
    .eq('id', boekingId)
    .eq('status', 'open')
    .is('stripe_betaling', null)
    .select('*')
    .maybeSingle()
  if (!geclaimd) {
    // Al verwerkt (dubbele klik, of terug van de bank): de bevestigingspagina toont de stand.
    const { data: bestaand } = await db().from('label_boekingen').select('stripe_sessie,status').eq('id', boekingId).maybeSingle()
    if (bestaand?.stripe_sessie && bestaand.status !== 'open') return NextResponse.json({ sessie: bestaand.stripe_sessie })
    return NextResponse.json({ error: 'onbekende boeking' }, { status: 404 })
  }
  const b = geclaimd as LabelBoeking
  const huis = huisNaam(b.woning_id)

  let hostawayId: number | null = null
  try {
    if (!(await hostawayVrij(b.listing_id, b.aankomst, b.vertrek))) throw new Error('data niet meer vrij')
    hostawayId = await hostawayReservatie({
      listingId: b.listing_id,
      aankomst: b.aankomst,
      vertrek: b.vertrek,
      gasten: b.gasten,
      voornaam: b.voornaam,
      achternaam: b.achternaam,
      email: b.email,
      telefoon: b.telefoon,
      totaal: b.bedrag,
      betaald: false,
    })
    await hostawayBetaalmethode(hostawayId, betaalmethode)
  } catch (err) {
    const fout = (err instanceof Error ? err.message : String(err)).slice(0, 500)
    console.error('[label/bevestig] reservatie of betaalmethode mislukt', b.id, fout)
    // Er is niets afgerekend. Een reservatie zonder betaalmethode mag de data niet bezet houden.
    if (hostawayId) await hostawayAnnuleer(hostawayId).catch((e) => console.error('[label/bevestig] annuleren mislukt', b.id, e))
    await db().from('label_boekingen').update({ status: 'fout', fout, hostaway_id: hostawayId }).eq('id', b.id)
    await mailBoeking({ ...b, status: 'fout', fout, hostaway_id: hostawayId }, huis, { alleenIntern: true })
    return NextResponse.json({ error: fout === 'data niet meer vrij' ? 'niet beschikbaar' : 'betaling mislukt' }, { status: fout === 'data niet meer vrij' ? 409 : 502 })
  }

  // Hostaway rekent zelf af. Even wachten op de uitslag; komt die niet op tijd,
  // dan staat de reservatie er wel en volgt moroww de betaling op.
  let betaald = false
  let geweigerd: string | null = null
  for (let i = 0; i < 8 && !betaald && !geweigerd; i++) {
    await wacht(2000)
    const charges = await hostawayCharges(hostawayId).catch(() => [])
    const totaal = charges.filter((c) => c.type === 'charge')
    betaald = totaal.some((c) => c.status === 'paid')
    const mislukt = totaal.find((c) => c.status === 'failed')
    if (!betaald && mislukt) geweigerd = (mislukt.paymentProviderMessage || 'betaling geweigerd').slice(0, 300)
  }

  if (geweigerd) {
    console.error('[label/bevestig] betaling geweigerd', b.id, geweigerd)
    await hostawayAnnuleer(hostawayId).catch((e) => console.error('[label/bevestig] annuleren mislukt', b.id, e))
    await db().from('label_boekingen').update({ status: 'fout', fout: `betaling geweigerd: ${geweigerd}`, hostaway_id: hostawayId }).eq('id', b.id)
    await mailBoeking({ ...b, status: 'fout', fout: `betaling geweigerd: ${geweigerd}`, hostaway_id: hostawayId }, huis, { alleenIntern: true })
    return NextResponse.json({ error: 'betaling geweigerd' }, { status: 402 })
  }

  const fout = betaald ? null : 'Hostaway heeft de betaling nog niet bevestigd: nakijken in Hostaway (Guest Payments) en zo nodig de kaart manueel belasten.'
  const klaar = { ...b, status: 'bevestigd' as const, hostaway_id: hostawayId, fout }
  await db().from('label_boekingen').update({ status: 'bevestigd', hostaway_id: hostawayId, fout }).eq('id', b.id)
  await mailBoeking(klaar, huis)
  return NextResponse.json({ sessie: b.stripe_sessie })
}
