// ALLEEN SERVER: importeer dit bestand nooit in een client component.
//
// Hostaway Public API van de beheerder van de labelhuizen (Studio Rippple).
// moroww leest er beschikbaarheid en prijs uit en zet er na betaling de
// reservatie in, als directe boeking (kanaal 2000).
//
// Omgevingsvariabelen (.env.local en Vercel, nooit in git):
//   HOSTAWAY_ACCOUNT_ID    numeriek account-id uit Hostaway → Settings → Hostaway API
//   HOSTAWAY_API_KEY       de API-sleutel die daar wordt aangemaakt
//   HOSTAWAY_ACCESS_TOKEN  optioneel: een al uitgegeven token (geldt 24 maanden).
//                          Staat het er, dan vragen we geen nieuw token aan.
//
// Documentatie: https://api.hostaway.com/documentation

import { unstable_cache } from 'next/cache'
import type { KalenderDag, Offerte } from '@/lib/boeking'
import { demoAan, demoKalender, demoPrijs, demoReservaties } from '@/lib/demo'
import { HOSTAWAY_LISTINGS } from '@/lib/labelKalender'
import { liveLabelWoningen } from '@/lib/labelWoningen'

/** Prijs per nacht van een labelhuis, voor de demomodus. */
function demoNachtprijs(listingId: number): number {
  const id = Object.entries(HOSTAWAY_LISTINGS).find(([, l]) => l === listingId)?.[0]
  return liveLabelWoningen().find((w) => w.id === id)?.prijs ?? 200
}

const BASIS = 'https://api.hostaway.com/v1'

/** Kanaal 'direct' in Hostaway: de enige waarmee een externe partij boekt. */
const KANAAL_DIRECT = 2000

export class HostawayFout extends Error {
  constructor(
    public status: number,
    public body: unknown,
  ) {
    super(`Hostaway ${status}: ${typeof body === 'string' ? body : JSON.stringify(body)}`)
  }
}

export function hostawayIngesteld(): boolean {
  if (demoAan()) return true
  return !!process.env.HOSTAWAY_ACCESS_TOKEN || (!!process.env.HOSTAWAY_ACCOUNT_ID && !!process.env.HOSTAWAY_API_KEY)
}

// Een token geldt 24 maanden. Per serverinstantie één keer aanvragen volstaat.
let tokenCache: string | null = null

async function token(): Promise<string> {
  if (process.env.HOSTAWAY_ACCESS_TOKEN) return process.env.HOSTAWAY_ACCESS_TOKEN
  if (tokenCache) return tokenCache
  const r = await fetch(`${BASIS}/accessTokens`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Cache-control': 'no-cache' },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: process.env.HOSTAWAY_ACCOUNT_ID ?? '',
      client_secret: process.env.HOSTAWAY_API_KEY ?? '',
      scope: 'general',
    }),
    cache: 'no-store',
    signal: AbortSignal.timeout(10_000),
  })
  const body = await r.json().catch(() => null)
  if (!r.ok || !body?.access_token) throw new HostawayFout(r.status, body)
  tokenCache = body.access_token as string
  return tokenCache
}

async function api<T>(pad: string, init: RequestInit & { next?: { revalidate: number } } = {}): Promise<T> {
  const r = await fetch(`${BASIS}${pad}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${await token()}`,
      'Content-Type': 'application/json',
      'Cache-control': 'no-cache',
      ...(init.headers ?? {}),
    },
    signal: AbortSignal.timeout(15_000),
  })
  const body = await r.json().catch(() => null)
  if (r.status === 403 && !process.env.HOSTAWAY_ACCESS_TOKEN) tokenCache = null
  if (!r.ok || body?.status === 'fail') throw new HostawayFout(r.status, body)
  return body.result as T
}

interface HostawayDag {
  date: string
  isAvailable: number | boolean
  status: string
  price: number
  minimumStay: number
  closedOnArrival: number | boolean | null
  closedOnDeparture: number | boolean | null
}

/** Kalender in dezelfde vorm als die van de eigen collectie. */
export async function hostawayKalender(listingId: number, van: string, tot: string): Promise<KalenderDag[]> {
  if (demoAan()) return demoKalender(listingId, van, tot)
  const q = new URLSearchParams({ startDate: van, endDate: tot })
  const dagen = await api<HostawayDag[]>(`/listings/${listingId}/calendar?${q}`, { next: { revalidate: 300 } })
  return dagen.map((d) => ({
    datum: d.date,
    vrij: !!d.isAvailable && d.status === 'available',
    minNachten: Math.max(1, d.minimumStay || 1),
    geenAankomst: !!d.closedOnArrival,
    geenVertrek: !!d.closedOnDeparture,
  }))
}

/** Zijn alle nachten van aankomst tot vertrek vrij, en klopt de minimumduur? */
export async function hostawayVrij(listingId: number, aankomst: string, vertrek: string): Promise<boolean> {
  const dagen = await hostawayKalender(listingId, aankomst, vertrek)
  const perDatum = new Map(dagen.map((d) => [d.datum, d]))
  const eerste = perDatum.get(aankomst)
  if (!eerste || eerste.geenAankomst) return false
  if (perDatum.get(vertrek)?.geenVertrek) return false
  const nachten = Math.round((Date.parse(vertrek) - Date.parse(aankomst)) / 86_400_000)
  if (nachten < eerste.minNachten) return false
  for (let i = 0; i < nachten; i++) {
    const d = new Date(`${aankomst}T00:00:00Z`)
    d.setUTCDate(d.getUTCDate() + i)
    if (!perDatum.get(d.toISOString().slice(0, 10))?.vrij) return false
  }
  return true
}

interface PrijsComponent {
  type: 'price' | 'tax' | 'fee' | 'discount'
  name: string
  title: string
  total: number
  isIncludedInTotalPrice: number
}

/** Prijs zoals Hostaway ze berekent, met alle verplichte kosten en taksen. */
export async function hostawayPrijs(
  listingId: number,
  aankomst: string,
  vertrek: string,
  gasten: number,
): Promise<Offerte> {
  if (demoAan()) return demoPrijs(demoNachtprijs(listingId), aankomst, vertrek)
  const res = await api<{ totalPrice: number; components: PrijsComponent[] }>(
    `/listings/${listingId}/calendar/priceDetails`,
    {
      method: 'POST',
      body: JSON.stringify({ startingDate: aankomst, endingDate: vertrek, numberOfGuests: gasten, version: 2 }),
      cache: 'no-store',
    },
  )
  const regels = (res.components ?? [])
    .filter((c) => c.isIncludedInTotalPrice && c.total)
    .map((c) => ({ code: c.name, titel: c.title, bedrag: c.type === 'discount' ? -Math.abs(c.total) : c.total }))
  return {
    quoteId: '',
    ratePlanId: '',
    valuta: 'EUR',
    totaal: Math.round(res.totalPrice * 100) / 100,
    regels,
    korting: null,
  }
}

export interface AnnuleringTrap {
  /** Deel van de totaalprijs dat terugkomt. */
  procent: number
  /** Tot hoeveel dagen voor aankomst. */
  dagen: number
}

interface Regeling {
  id: number
  cancellationPolicyItem: { refundAmount: number; refundType: string; refundField: string; timeDelta: number; event: string }[]
}

// Alleen de trappen gaan de cache in, niet het antwoord van Hostaway zelf: een
// listing bevat ook deurcodes en wifi-wachtwoorden.
const annuleringUitHostaway = unstable_cache(
  async (listingId: number): Promise<AnnuleringTrap[]> => {
    const [listing, regelingen] = await Promise.all([
      api<{ cancellationPolicyId: number | null }>(`/listings/${listingId}`, { cache: 'no-store' }),
      api<Regeling[]>('/cancellationPolicies', { cache: 'no-store' }),
    ])
    const regeling = regelingen.find((r) => r.id === listing.cancellationPolicyId)
    if (!regeling) throw new HostawayFout(404, `geen annuleringsregeling voor listing ${listingId}`)
    return regeling.cancellationPolicyItem
      .map((i) => {
        // Een trap die we niet kunnen lezen, mag niet stil wegvallen: dan zou de gast een soepelere regel zien dan de echte.
        if (i.event !== 'arrival' || i.refundType !== 'percentage' || i.refundField !== 'totalPrice' || i.timeDelta >= 0) {
          throw new HostawayFout(422, `onbekende annuleringstrap voor listing ${listingId}: ${JSON.stringify(i)}`)
        }
        return { procent: i.refundAmount, dagen: Math.round(-i.timeDelta / 86_400) }
      })
      .sort((a, b) => b.dagen - a.dagen)
  },
  ['hostaway-annulering'],
  { revalidate: 3600 },
)

/** Annuleringsregeling van een listing zoals de beheerder ze in Hostaway instelt
 *  (dezelfde als op zijn boekingssite). Geen trappen = niet terugbetaalbaar. */
export async function hostawayAnnulering(listingId: number): Promise<AnnuleringTrap[]> {
  if (demoAan()) return [{ procent: 100, dagen: 30 }, { procent: 50, dagen: 14 }]
  return annuleringUitHostaway(listingId)
}

export interface HostawayPraktisch {
  straat: string
  postcode: string
  plaats: string
  landCode: string
  /** Uur van de dag, zoals de beheerder het instelt. */
  aankomstVanaf: number | null
  vertrekTot: number | null
}

/** Adres en uren van een listing, voor de bevestigingsmail. Het veld `address`
 *  slaan we over: daar zet Hostaway er soms een eigen aanduiding achter. */
export async function hostawayPraktisch(listingId: number): Promise<HostawayPraktisch> {
  const l = await api<{ street: string; zipcode: string; city: string; countryCode: string; checkInTimeStart: number | null; checkOutTime: number | null }>(`/listings/${listingId}`, { cache: 'no-store' })
  return { straat: l.street, postcode: l.zipcode, plaats: l.city, landCode: l.countryCode, aankomstVanaf: l.checkInTimeStart, vertrekTot: l.checkOutTime }
}

export interface NieuweReservatie {
  listingId: number
  aankomst: string
  vertrek: string
  gasten: number
  voornaam: string
  achternaam: string
  email: string
  telefoon: string
  totaal: number
  /** false: Hostaway int het bedrag zelf, op de Stripe-account van het huis. */
  betaald?: boolean
}

/** Zet een directe boeking in Hostaway. Geeft het reservatie-id terug. */
export async function hostawayReservatie(r: NieuweReservatie): Promise<number> {
  if (demoAan()) return 800000 + r.listingId
  const res = await api<{ id: number }>('/reservations', {
    method: 'POST',
    cache: 'no-store',
    body: JSON.stringify({
      channelId: KANAAL_DIRECT,
      listingMapId: r.listingId,
      isManuallyChecked: 0,
      isInitial: 0,
      guestName: `${r.voornaam} ${r.achternaam}`,
      guestFirstName: r.voornaam,
      guestLastName: r.achternaam,
      guestEmail: r.email,
      phone: r.telefoon,
      numberOfGuests: r.gasten,
      adults: r.gasten,
      arrivalDate: r.aankomst,
      departureDate: r.vertrek,
      totalPrice: r.totaal,
      isPaid: r.betaald === false ? 0 : 1,
      currency: 'EUR',
    }),
  })
  return res.id
}

// Betalen op de Stripe-account van het huis (dec 2026). In Hostaway hangt aan
// elke listing een eigen Stripe-account. De gast geeft zijn kaart op in de
// browser, rechtstreeks aan Stripe, met de publieke sleutel van dat account;
// moroww ziet de kaart nooit. Hostaway bewaart de betaalmethode bij de
// reservatie en int het bedrag met zijn automatische betaalregel.

/** Publieke Stripe-sleutel van het account dat aan de listing hangt. */
export async function hostawayStripeSleutel(listingId: number): Promise<string> {
  const res = await api<{ stripePublishableApiKey: string | null }>(`/stripe/publishableKey/${listingId}`, { cache: 'no-store' })
  if (!res?.stripePublishableApiKey) throw new HostawayFout(404, `geen Stripe-account voor listing ${listingId}`)
  return res.stripePublishableApiKey
}

/** Start bij Stripe het opgeven van een betaalmethode, op het account van de listing. */
export async function hostawaySetupIntent(listingId: number): Promise<string> {
  const res = await api<{ clientSecret: string | null }>(`/stripe/createSetupIntent/${listingId}`, { method: 'POST', cache: 'no-store' })
  if (!res?.clientSecret) throw new HostawayFout(502, `geen setup intent voor listing ${listingId}`)
  return res.clientSecret
}

/** Hangt de betaalmethode van de gast (pm_...) aan de reservatie. */
export async function hostawayBetaalmethode(reservatieId: number, paymentMethodId: string): Promise<void> {
  await api(`/paymentCards/${reservatieId}/addPaymentMethodId`, {
    method: 'POST',
    cache: 'no-store',
    body: JSON.stringify({ paymentMethodId }),
  })
}

export interface HostawayCharge {
  id: number
  type: 'charge' | 'preAuth' | 'refund'
  status: string
  amount: number
  paymentMethod: string | null
  paymentProviderMessage: string | null
}

/** Wat Hostaway voor deze reservatie aanrekent of al aanrekende. */
export async function hostawayCharges(reservatieId: number): Promise<HostawayCharge[]> {
  return api<HostawayCharge[]>(`/guestPayments/charges?reservationIds=${reservatieId}`, { cache: 'no-store' })
}

/** Annuleert een reservatie, bijvoorbeeld als de betaling teruggaat. */
export async function hostawayAnnuleer(reservatieId: number): Promise<void> {
  if (demoAan()) return
  await api(`/reservations/${reservatieId}/statuses/cancelled`, {
    method: 'PUT',
    cache: 'no-store',
    body: JSON.stringify({ cancelledBy: 'host' }),
  })
}

export interface HostawayReservatie {
  id: number
  listingMapId: number
  channelId: number
  channelName: string | null
  status: string
  guestName: string | null
  guestEmail: string | null
  phone: string | null
  numberOfGuests: number | null
  arrivalDate: string
  departureDate: string
  totalPrice: number | null
  currency: string | null
  isPaid: number | null
  reservationDate: string | null
}

/** Alle reservaties (alle kanalen) die overlappen met de periode, voor het overzicht. */
export async function hostawayReservaties(van: string, tot: string): Promise<HostawayReservatie[]> {
  if (demoAan()) {
    const listings = liveLabelWoningen()
      .filter((w) => HOSTAWAY_LISTINGS[w.id])
      .map((w) => ({ listingId: HOSTAWAY_LISTINGS[w.id], prijs: w.prijs ?? 200 }))
    return demoReservaties(listings, van, tot)
  }
  const uit: HostawayReservatie[] = []
  let afterId: number | null = null
  // Hostaway pagineert met afterId; 10 pagina's van 200 is ruim voor het overzicht.
  for (let pagina = 0; pagina < 10; pagina++) {
    const q = new URLSearchParams({ limit: '200', departureStartDate: van, arrivalEndDate: tot, sortOrder: 'arrivalDate' })
    if (afterId) q.set('afterId', String(afterId))
    const deel = await api<HostawayReservatie[]>(`/reservations?${q}`, { cache: 'no-store' })
    uit.push(...deel)
    if (deel.length < 200) break
    afterId = deel[deel.length - 1].id
  }
  return uit
}
