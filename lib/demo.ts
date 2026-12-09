// ALLEEN SERVER. Demomodus om de boekingsflow en het reservatie-overzicht
// lokaal te bekijken zonder sleutels van Hostaway en Stripe.
//
// Aan met MOROWW_DEMO=aan in .env.local. Werkt nooit in productie: op Vercel
// (NODE_ENV=production) staat ze altijd uit, wat er ook ingesteld is.
//
// Alles hieronder is verzonnen testdata. Er gaat geen geld en geen
// reservatie naar buiten.

import type { KalenderDag, Offerte } from '@/lib/boeking'
import type { HostawayReservatie } from '@/lib/hostaway'
import type { LabelBoeking } from '@/lib/labelBoeken'

export function demoAan(): boolean {
  return process.env.NODE_ENV !== 'production' && process.env.MOROWW_DEMO === 'aan'
}

function iso(d: Date) {
  return d.toISOString().slice(0, 10)
}
function plus(d: string, n: number) {
  const x = new Date(`${d}T00:00:00Z`)
  x.setUTCDate(x.getUTCDate() + n)
  return iso(x)
}
const vandaag = () => iso(new Date())

/** Vast patroon per huis, zodat de kalender niet springt bij herladen. */
function bezetPatroon(listingId: number): [number, number][] {
  const s = listingId % 7
  return [
    [2 + s, 5 + s],
    [11 + s, 14 + s],
    [19 + s, 23 + s],
    [33 + s, 36 + s],
    [47 + s, 52 + s],
  ]
}

export function demoKalender(listingId: number, van: string, tot: string): KalenderDag[] {
  const start = vandaag()
  const bezet = new Set<string>()
  for (const [a, b] of bezetPatroon(listingId)) for (let i = a; i < b; i++) bezet.add(plus(start, i))
  const dagen: KalenderDag[] = []
  for (let d = van; d <= tot; d = plus(d, 1)) {
    const weekdag = new Date(`${d}T00:00:00Z`).getUTCDay()
    dagen.push({
      datum: d,
      vrij: !bezet.has(d),
      minNachten: weekdag === 5 || weekdag === 6 ? 2 : 1,
      geenAankomst: false,
      geenVertrek: false,
    })
  }
  return dagen
}

export function demoPrijs(prijsPerNacht: number, aankomst: string, vertrek: string): Offerte {
  const nachten = Math.round((Date.parse(vertrek) - Date.parse(aankomst)) / 86_400_000)
  const verblijf = prijsPerNacht * nachten
  const poets = 120
  const taks = Math.round(verblijf * 0.03 * 100) / 100
  return {
    quoteId: '',
    ratePlanId: '',
    valuta: 'EUR',
    totaal: Math.round((verblijf + poets + taks) * 100) / 100,
    regels: [
      { code: 'baseRate', titel: 'Verblijf', bedrag: verblijf },
      { code: 'cleaningFee', titel: 'Schoonmaak', bedrag: poets },
      { code: 'cityTax', titel: 'Toeristenbelasting', bedrag: taks },
    ],
    korting: null,
  }
}

const GASTEN = [
  ['Sofie', 'Claes'],
  ['Pieter', 'Van den Broeck'],
  ['Emma', 'Janssens'],
  ['Lucas', 'De Smet'],
  ['Marie', 'Dubois'],
  ['Thomas', 'Willems'],
  ['Julie', 'Maes'],
  ['Arne', 'Peeters'],
]
const KANALEN: [number, string][] = [
  [2005, 'airbnbOfficial'],
  [2002, 'bookingcom'],
  [2000, 'direct'],
  [2005, 'airbnbOfficial'],
  [2002, 'bookingcom'],
]

export function demoReservaties(listings: { listingId: number; prijs: number }[], van: string, tot: string): HostawayReservatie[] {
  const start = vandaag()
  const uit: HostawayReservatie[] = []
  let teller = 0
  for (const { listingId, prijs } of listings) {
    // ook verblijven in het verleden, voor 'voorbije 90 dagen'
    const blokken = [...bezetPatroon(listingId), ...bezetPatroon(listingId).map(([a, b]) => [a - 60, b - 60] as [number, number])]
    for (const [a, b] of blokken) {
      const aankomst = plus(start, a)
      const vertrek = plus(start, b)
      if (vertrek < van || aankomst > tot) continue
      const [vn, an] = GASTEN[teller % GASTEN.length]
      const [kanaalId, kanaal] = KANALEN[teller % KANALEN.length]
      uit.push({
        id: 900000 + listingId * 10 + teller,
        listingMapId: listingId,
        channelId: kanaalId,
        channelName: kanaal,
        status: teller % 11 === 7 ? 'cancelled' : 'new',
        guestName: `${vn} ${an}`,
        guestEmail: null,
        phone: null,
        numberOfGuests: 2 + (teller % 3),
        arrivalDate: aankomst,
        departureDate: vertrek,
        totalPrice: prijs * (b - a) + 120,
        currency: 'EUR',
        isPaid: 1,
        reservationDate: plus(aankomst, -20),
      })
      teller++
    }
  }
  return uit
}

export function demoBoekingen(huizen: { id: string; listingId: number; prijs: number }[]): LabelBoeking[] {
  const start = vandaag()
  const statussen: LabelBoeking['status'][] = ['bevestigd', 'bevestigd', 'terugbetaald', 'bevestigd', 'fout', 'geannuleerd']
  return huizen.slice(0, 6).map((h, i) => {
    const [vn, an] = GASTEN[(i + 3) % GASTEN.length]
    const aankomst = plus(start, 26 + i * 9)
    const vertrek = plus(aankomst, 2 + (i % 3))
    const status = statussen[i]
    const nachten = 2 + (i % 3)
    return {
      id: `demo-${i}`,
      aangemaakt_op: new Date(Date.now() - i * 2.5 * 86_400_000).toISOString(),
      woning_id: h.id,
      listing_id: h.listingId,
      aankomst,
      vertrek,
      gasten: 2 + (i % 3),
      voornaam: vn,
      achternaam: an,
      email: `${vn.toLowerCase()}@voorbeeld.be`,
      telefoon: '+32 470 00 00 00',
      bedrag: h.prijs * nachten + 120,
      taal: 'nl',
      status,
      stripe_sessie: `cs_demo_${i}`,
      stripe_betaling: status === 'open' ? null : `pi_demo_${i}`,
      hostaway_id: status === 'bevestigd' || status === 'geannuleerd' ? 800000 + i : null,
      fout: status === 'fout' ? 'terugbetaling mislukt: demo' : null,
      geannuleerd_op: status === 'geannuleerd' ? new Date().toISOString() : null,
    }
  })
}
