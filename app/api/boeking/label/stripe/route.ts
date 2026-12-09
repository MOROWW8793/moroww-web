import { NextRequest, NextResponse } from 'next/server'
import { db, mailBoeking, type LabelBoeking } from '@/lib/labelBoeken'
import { liveLabelWoningen } from '@/lib/labelWoningen'
import { hostawayReservatie, hostawayVrij } from '@/lib/hostaway'
import { betaalTerug, leesWebhook } from '@/lib/stripe'

// Stripe-webhook voor de labelhuizen. Na een geslaagde betaling zetten we de
// reservatie in Hostaway. Lukt dat niet, dan gaat het geld meteen terug en
// krijgt de gast een mail. Stripe stuurt een event soms twee keer: de status
// in label_boekingen zorgt dat elke boeking één keer verwerkt wordt.

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  const ruw = await req.text()
  const event = leesWebhook(ruw, req.headers.get('stripe-signature'))
  if (!event) return NextResponse.json({ error: 'ongeldige handtekening' }, { status: 400 })

  if (event.type !== 'checkout.session.completed' && event.type !== 'checkout.session.async_payment_succeeded') {
    return NextResponse.json({ ok: true })
  }
  const sessie = event.data.object
  if (sessie.payment_status !== 'paid') return NextResponse.json({ ok: true })

  const boekingId = sessie.metadata?.boeking
  if (!boekingId) return NextResponse.json({ ok: true })

  // Claim de boeking: alleen van 'open' naar 'betaald'. Een tweede event vindt niets meer.
  const { data: geclaimd } = await db()
    .from('label_boekingen')
    .update({ status: 'betaald', stripe_betaling: sessie.payment_intent })
    .eq('id', boekingId)
    .eq('status', 'open')
    .select('*')
    .maybeSingle()
  if (!geclaimd) return NextResponse.json({ ok: true })

  const b = geclaimd as LabelBoeking
  const huis = liveLabelWoningen().find((w) => w.id === b.woning_id)?.naam ?? b.woning_id

  try {
    if (!(await hostawayVrij(b.listing_id, b.aankomst, b.vertrek))) throw new Error('data niet meer vrij')
    const hostawayId = await hostawayReservatie({
      listingId: b.listing_id,
      aankomst: b.aankomst,
      vertrek: b.vertrek,
      gasten: b.gasten,
      voornaam: b.voornaam,
      achternaam: b.achternaam,
      email: b.email,
      telefoon: b.telefoon,
      totaal: b.bedrag,
    })
    const klaar = { ...b, status: 'bevestigd' as const, hostaway_id: hostawayId }
    await db().from('label_boekingen').update({ status: 'bevestigd', hostaway_id: hostawayId }).eq('id', b.id)
    await mailBoeking(klaar, huis)
  } catch (err) {
    const fout = (err instanceof Error ? err.message : String(err)).slice(0, 500)
    console.error('[label/stripe] reservatie mislukt, terugbetalen', b.id, fout)
    let status: 'terugbetaald' | 'fout' = 'fout'
    if (sessie.payment_intent) {
      try {
        await betaalTerug(sessie.payment_intent, b.id)
        status = 'terugbetaald'
      } catch (e) {
        console.error('[label/stripe] terugbetaling mislukt', b.id, e)
      }
    }
    const mislukt = { ...b, status, fout }
    await db().from('label_boekingen').update({ status, fout }).eq('id', b.id)
    // Terugbetaling mislukt: de gast krijgt geen belofte, moroww volgt zelf op.
    await mailBoeking(mislukt, huis, { alleenIntern: status === 'fout' })
  }

  return NextResponse.json({ ok: true })
}
