// ALLEEN SERVER: importeer dit bestand nooit in een client component.
//
// Stripe van moroww zelf, voor de labelhuizen die gasten via moroww boeken.
// (De eigen collectie betaalde via het Stripe-account dat in Guesty hing;
// dat staat hier los van.) Rechtstreeks via de REST-API, zonder extra pakket.
//
// Omgevingsvariabelen (.env.local en Vercel, nooit in git):
//   STRIPE_SECRET_KEY       sk_live_… (of sk_test_… om te testen)
//   STRIPE_WEBHOOK_SECRET   whsec_… van het webhook-endpoint
//                           https://www.moroww.com/api/boeking/label/stripe
//                           met het event checkout.session.completed

import { createHmac, timingSafeEqual } from 'node:crypto'
import { demoAan } from '@/lib/demo'

const BASIS = 'https://api.stripe.com/v1'

export class StripeFout extends Error {
  constructor(
    public status: number,
    public body: unknown,
  ) {
    super(`Stripe ${status}: ${JSON.stringify(body)}`)
  }
}

export function stripeIngesteld(): boolean {
  if (demoAan()) return true
  return !!process.env.STRIPE_SECRET_KEY && !!process.env.STRIPE_WEBHOOK_SECRET
}

/** Stripe verwacht form-encoding met haakjes voor geneste velden. */
function vlak(obj: unknown, prefix = '', uit: [string, string][] = []): [string, string][] {
  if (obj === undefined || obj === null) return uit
  if (Array.isArray(obj)) {
    obj.forEach((v, i) => vlak(v, `${prefix}[${i}]`, uit))
  } else if (typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) vlak(v, prefix ? `${prefix}[${k}]` : k, uit)
  } else {
    uit.push([prefix, String(obj)])
  }
  return uit
}

async function stripe<T>(pad: string, params?: Record<string, unknown>, idemSleutel?: string): Promise<T> {
  const r = await fetch(`${BASIS}${pad}`, {
    method: params ? 'POST' : 'GET',
    headers: {
      Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      ...(idemSleutel ? { 'Idempotency-Key': idemSleutel } : {}),
    },
    body: params ? new URLSearchParams(vlak(params)) : undefined,
    cache: 'no-store',
    signal: AbortSignal.timeout(15_000),
  })
  const body = await r.json().catch(() => null)
  if (!r.ok) throw new StripeFout(r.status, body)
  return body as T
}

export interface CheckoutSessie {
  id: string
  url: string
  payment_status: 'paid' | 'unpaid' | 'no_payment_required'
  payment_intent: string | null
  metadata: Record<string, string>
}

export function maakCheckoutSessie(p: {
  boekingId: string
  omschrijving: string
  detail: string
  bedragCent: number
  email: string
  locale: 'nl' | 'en' | 'fr'
  succesUrl: string
  annuleerUrl: string
}) {
  return stripe<CheckoutSessie>(
    '/checkout/sessions',
    {
      mode: 'payment',
      locale: p.locale,
      customer_email: p.email,
      client_reference_id: p.boekingId,
      metadata: { boeking: p.boekingId },
      payment_intent_data: { metadata: { boeking: p.boekingId }, description: p.omschrijving },
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: 'eur',
            unit_amount: p.bedragCent,
            product_data: { name: p.omschrijving, description: p.detail },
          },
        },
      ],
      // Een sessie houdt de data niet vast: kort houden.
      expires_at: Math.floor(Date.now() / 1000) + 30 * 60,
      success_url: p.succesUrl,
      cancel_url: p.annuleerUrl,
    },
    `checkout-${p.boekingId}`,
  )
}

// ---------- moroww hub: lidmaatschap per maand op de kaart ----------
//
// De prijs (€ 29,99 per huis per maand, exclusief btw) en het btw-tarief (21 %,
// België, exclusief) staan in Stripe. Hun ID's zijn geen geheim; een andere
// waarde in Vercel gaat voor. Het geheim van de webhook staat alleen in Vercel:
//   STRIPE_HUB_WEBHOOK_SECRET   whsec_… van https://www.moroww.com/api/hub/stripe
// Zolang dat geheim ontbreekt, blijft aanmelden met goedkeuring werken zoals voorheen.
const HUB_PRIJS = process.env.STRIPE_HUB_PRIJS || 'price_1UlYr7C1n1rIZ3yW2up76DF2'
const HUB_BTW = process.env.STRIPE_HUB_BTW || 'txr_1UlYwrC1n1rIZ3yWjr9rUVxB'

export interface HubSessie {
  id: string
  url: string
  status: 'open' | 'complete' | 'expired'
  client_reference_id: string | null
  customer: string | null
  subscription: string | null
  metadata: Record<string, string>
}

export interface HubAbonnement {
  id: string
  customer: string
  status: 'active' | 'trialing' | 'past_due' | 'unpaid' | 'canceled' | 'incomplete' | 'incomplete_expired' | 'paused'
  metadata: Record<string, string>
}

export const hubBetalenAan = () => !!process.env.STRIPE_SECRET_KEY && !!process.env.STRIPE_HUB_WEBHOOK_SECRET

export function maakHubSessie(p: { profielId: string; email: string; klant?: string | null; huizen: number; terugUrl: string; stopUrl: string }) {
  return stripe<HubSessie>('/checkout/sessions', {
    mode: 'subscription',
    locale: 'nl',
    // Alleen de kaart: Stripe schrijft er elke maand automatisch van af.
    payment_method_types: ['card'],
    // Een bestaande klant: Stripe mag naam en adres bijwerken (nodig voor het btw-nummer).
    ...(p.klant ? { customer: p.klant, customer_update: { name: 'auto', address: 'auto' } } : { customer_email: p.email }),
    client_reference_id: p.profielId,
    metadata: { hub_profiel: p.profielId },
    subscription_data: { metadata: { hub_profiel: p.profielId } },
    line_items: [{ price: HUB_PRIJS, quantity: Math.max(1, Math.min(999, Math.round(p.huizen))), tax_rates: [HUB_BTW] }],
    billing_address_collection: 'required',
    tax_id_collection: { enabled: true },
    success_url: p.terugUrl,
    cancel_url: p.stopUrl,
  })
}

export function haalHubSessie(id: string) {
  return stripe<HubSessie>(`/checkout/sessions/${encodeURIComponent(id)}`)
}

export function haalSessie(id: string) {
  return stripe<CheckoutSessie>(`/checkout/sessions/${encodeURIComponent(id)}`)
}

export function betaalTerug(paymentIntent: string, boekingId: string) {
  return stripe<{ id: string; status: string }>(
    '/refunds',
    { payment_intent: paymentIntent, metadata: { boeking: boekingId } },
    `refund-${boekingId}`,
  )
}

/** Controleert de Stripe-Signature-header. Geeft het event terug of null. */
export function leesWebhook<T = CheckoutSessie>(
  ruw: string,
  handtekening: string | null,
  geheim: string | undefined = process.env.STRIPE_WEBHOOK_SECRET,
): { type: string; data: { object: T } } | null {
  if (!geheim || !handtekening) return null
  const delen = Object.fromEntries(
    handtekening.split(',').map((d) => {
      const i = d.indexOf('=')
      return [d.slice(0, i), d.slice(i + 1)]
    }),
  )
  const t = Number(delen.t)
  const v1 = handtekening
    .split(',')
    .filter((d) => d.startsWith('v1='))
    .map((d) => d.slice(3))
  if (!t || !v1.length || Math.abs(Date.now() / 1000 - t) > 300) return null
  const verwacht = createHmac('sha256', geheim).update(`${t}.${ruw}`).digest('hex')
  const ok = v1.some((s) => s.length === verwacht.length && timingSafeEqual(Buffer.from(s), Buffer.from(verwacht)))
  if (!ok) return null
  try {
    return JSON.parse(ruw)
  } catch {
    return null
  }
}
