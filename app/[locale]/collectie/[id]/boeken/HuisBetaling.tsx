'use client'

import { useEffect, useRef, useState } from 'react'
import { loadStripe, type Stripe, type StripeElements } from '@stripe/stripe-js'
import { FoutMelden } from '@/components/fout/FoutMelden'

// Betalen op de Stripe-account van het huis (dec 2026). De gast geeft zijn
// betaalmethode rechtstreeks aan Stripe, met de publieke sleutel van het
// account dat in Hostaway aan het huis hangt. Daarna zet moroww de reservatie
// in Hostaway en int Hostaway het bedrag. De kaartgegevens komen nooit bij moroww.

export interface HuisBetalingStart {
  boekingId: string
  clientSecret: string
  publishableKey: string
}

type Taal = 'nl' | 'en' | 'fr'

const T = {
  nl: {
    kop: 'Betalen',
    uitleg: 'Je betaalt rechtstreeks aan het huis, veilig via Stripe. moroww ziet je kaartgegevens niet.',
    knop: (b: string) => `bevestig en betaal ${b}`,
    bezig: 'even geduld, we leggen je verblijf vast…',
    laden: 'betaalformulier laden…',
    fout: 'Betalen lukt even niet. Er is niets afgerekend. Probeer zo opnieuw of mail naar info@moroww.com.',
    geweigerd: 'Je betaling werd geweigerd. Er is niets afgerekend. Probeer een andere kaart.',
    bezet: 'Deze data zijn net door iemand anders geboekt. Er is niets afgerekend.',
  },
  en: {
    kop: 'Payment',
    uitleg: 'You pay the home directly, securely via Stripe. moroww does not see your card details.',
    knop: (b: string) => `confirm and pay ${b}`,
    bezig: 'one moment, we are securing your stay…',
    laden: 'loading the payment form…',
    fout: 'Payment is unavailable right now. Nothing was charged. Try again shortly or email info@moroww.com.',
    geweigerd: 'Your payment was declined. Nothing was charged. Try another card.',
    bezet: 'These dates were just booked by someone else. Nothing was charged.',
  },
  fr: {
    kop: 'Paiement',
    uitleg: 'Vous payez directement la maison, en toute sécurité via Stripe. moroww ne voit pas vos données de carte.',
    knop: (b: string) => `confirmer et payer ${b}`,
    bezig: 'un instant, nous confirmons votre séjour…',
    laden: 'chargement du formulaire de paiement…',
    fout: 'Le paiement est indisponible pour le moment. Rien n\'a été débité. Réessayez dans un instant ou écrivez à info@moroww.com.',
    geweigerd: 'Votre paiement a été refusé. Rien n\'a été débité. Essayez une autre carte.',
    bezet: 'Ces dates viennent d\'être réservées par quelqu\'un d\'autre. Rien n\'a été débité.',
  },
} as const

const bevestigdPad = (woningId: string, taal: Taal, sessie: string) =>
  `${taal === 'nl' ? `/collectie/${woningId}/bevestigd` : taal === 'fr' ? `/fr/collection/${woningId}/confirmation` : `/en/collection/${woningId}/confirmed`}?sessie=${encodeURIComponent(sessie)}`

/** Zet de reservatie vast nadat Stripe de betaalmethode aanvaardde. Geeft null bij succes, anders de soort fout. */
async function legVast(woningId: string, taal: Taal, boekingId: string, betaalmethode: string): Promise<'fout' | 'geweigerd' | 'bezet' | null> {
  const r = await fetch('/api/boeking/label/bevestig', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ boekingId, betaalmethode }),
  })
  const body = await r.json().catch(() => ({}))
  if (r.ok && body.sessie) {
    window.location.href = bevestigdPad(woningId, taal, body.sessie)
    return null
  }
  return r.status === 409 ? 'bezet' : r.status === 402 ? 'geweigerd' : 'fout'
}

/** Terug van een betaalmethode die via de bank loopt: Stripe zet de gegevens in het adres. */
export function terugVanBank(): { boekingId: string; clientSecret: string; publishableKey: string } | null {
  const q = new URLSearchParams(window.location.search)
  const boekingId = q.get('boeking')
  const clientSecret = q.get('setup_intent_client_secret')
  const publishableKey = q.get('pk')
  return boekingId && clientSecret && publishableKey ? { boekingId, clientSecret, publishableKey } : null
}

export function HuisBetaling({ start, woningId, taal, bedrag, hervat = false }: { start: HuisBetalingStart; woningId: string; taal: Taal; bedrag: string; hervat?: boolean }) {
  const t = T[taal]
  const vak = useRef<HTMLDivElement>(null)
  const stripe = useRef<Stripe | null>(null)
  const elements = useRef<StripeElements | null>(null)
  const [klaar, setKlaar] = useState(false)
  const [status, setStatus] = useState<'idle' | 'bezig' | 'fout' | 'geweigerd' | 'bezet'>(hervat ? 'bezig' : 'idle')
  const [melding, setMelding] = useState<string | null>(null)

  useEffect(() => {
    let weg = false
    loadStripe(start.publishableKey)
      .then(async (s) => {
        if (weg || !s) return
        stripe.current = s
        if (hervat) {
          // Terug van de bank: de betaalmethode staat op de setup intent.
          const { setupIntent } = await s.retrieveSetupIntent(start.clientSecret)
          const pm = typeof setupIntent?.payment_method === 'string' ? setupIntent.payment_method : setupIntent?.payment_method?.id
          if (!pm || (setupIntent?.status !== 'succeeded' && setupIntent?.status !== 'processing')) return setStatus('geweigerd')
          const fout = await legVast(woningId, taal, start.boekingId, pm)
          if (fout) setStatus(fout)
          return
        }
        const el = s.elements({ clientSecret: start.clientSecret, locale: taal })
        elements.current = el
        const betaal = el.create('payment')
        betaal.on('ready', () => setKlaar(true))
        if (vak.current) betaal.mount(vak.current)
      })
      .catch(() => setStatus('fout'))
    return () => {
      weg = true
    }
  }, [start, hervat, woningId, taal])

  async function betaal() {
    if (!stripe.current || !elements.current) return
    setStatus('bezig')
    setMelding(null)
    const terug = new URL(window.location.href)
    terug.searchParams.set('boeking', start.boekingId)
    terug.searchParams.set('pk', start.publishableKey)
    const { error, setupIntent } = await stripe.current.confirmSetup({
      elements: elements.current,
      redirect: 'if_required',
      confirmParams: { return_url: terug.toString() },
    })
    if (error) {
      // Stripe legt zelf uit wat er mis is (kaart geweigerd, veld leeg), in de taal van de gast.
      setMelding(error.message ?? null)
      setStatus(error.message ? 'idle' : 'fout')
      return
    }
    const pm = typeof setupIntent?.payment_method === 'string' ? setupIntent.payment_method : setupIntent?.payment_method?.id
    if (!pm) return setStatus('fout')
    try {
      const fout = await legVast(woningId, taal, start.boekingId, pm)
      if (fout) setStatus(fout)
    } catch {
      setStatus('fout')
    }
  }

  const mislukt = status === 'fout' || status === 'geweigerd' || status === 'bezet'
  return (
    <section className="mt-mw-5 space-y-mw-3" aria-live="polite">
      <h2 className="text-h3 text-moroww-dark">{t.kop}</h2>
      <p className="text-sm text-moroww-ink-2">{t.uitleg}</p>
      {!hervat && (
        <>
          {!klaar && status !== 'fout' && <p className="text-sm text-moroww-ink-2">{t.laden}</p>}
          <div ref={vak} />
        </>
      )}
      {melding && <p className="rounded-xl bg-moroww-blush px-mw-3 py-mw-2 text-body text-moroww-dark" role="alert">{melding}</p>}
      {mislukt && (
        <p className="rounded-xl bg-moroww-blush px-mw-3 py-mw-2 text-body text-moroww-dark" role="alert">
          {status === 'bezet' ? t.bezet : status === 'geweigerd' ? t.geweigerd : t.fout}
        </p>
      )}
      {status === 'fout' && <FoutMelden fout="betaling op de account van het huis mislukt" context={`afrekenen ${woningId}`} taal={taal} />}
      {status === 'bezig' && <p className="text-body text-moroww-dark">{t.bezig}</p>}
      {!hervat && !mislukt && (
        <button
          type="button"
          onClick={betaal}
          disabled={!klaar || status === 'bezig'}
          className="flex min-h-[56px] w-full items-center justify-center rounded-full bg-moroww-orange px-mw-5 text-body-lg font-semibold text-moroww-dark transition-colors hover:bg-moroww-orange/85 disabled:opacity-50"
        >
          {t.knop(bedrag)}
        </button>
      )}
    </section>
  )
}
