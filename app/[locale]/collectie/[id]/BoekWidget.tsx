'use client'

import { FoutMelden } from '@/components/fout/FoutMelden'
import { useEffect, useMemo, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import type { KalenderDag, Offerte } from '@/lib/boeking'

// Data blijven overal 'YYYY-MM-DD'-strings in UTC: Guesty werkt met
// gelokaliseerde datums zonder tijd, en zo verschuift niets bij een
// bezoeker in een andere tijdzone.
function plusDagen(datum: string, n: number) {
  const d = new Date(`${datum}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

function nachten(van: string, tot: string) {
  return Math.round((Date.parse(tot) - Date.parse(van)) / 86_400_000)
}

function maandRaster(jaar: number, maand: number): (string | null)[] {
  const eerste = new Date(Date.UTC(jaar, maand, 1))
  const leeg = (eerste.getUTCDay() + 6) % 7 // maandag eerst
  const aantal = new Date(Date.UTC(jaar, maand + 1, 0)).getUTCDate()
  const cellen: (string | null)[] = Array(leeg).fill(null)
  for (let d = 1; d <= aantal; d++) {
    cellen.push(new Date(Date.UTC(jaar, maand, d)).toISOString().slice(0, 10))
  }
  return cellen
}

export function BoekWidget({
  woningId,
  maxGasten,
  uitwegUrl,
  aanvraag,
  viaMoroww,
}: {
  woningId: string
  maxGasten: number
  uitwegUrl?: string
  /** Huis op aanvraag: geen prijs en geen boeking, wel een aanvraag naar moroww. */
  aanvraag?: { naam: string; viaMoroww?: boolean }
  /** Labelhuis dat de gast via moroww boekt en betaalt (Stripe Checkout). */
  viaMoroww?: boolean
}) {
  const t = useTranslations('booking')
  const locale = useLocale()
  const [kalender, setKalender] = useState<Map<string, KalenderDag> | null>(null)
  const [kalenderFout, setKalenderFout] = useState(false)
  const [maandIndex, setMaandIndex] = useState(0)
  const [aankomst, setAankomst] = useState<string | null>(null)
  const [vertrek, setVertrek] = useState<string | null>(null)
  const [gasten, setGasten] = useState(Math.min(2, maxGasten))
  const [offerte, setOfferte] = useState<Offerte | null>(null)
  const [offerteStatus, setOfferteStatus] = useState<'idle' | 'laden' | 'fout'>('idle')
  const [melding, setMelding] = useState<string | null>(null)
  const [verzend, setVerzend] = useState<'idle' | 'bezig' | 'klaar' | 'fout'>('idle')
  const nl = locale === 'nl'
  const fr = locale === 'fr'
  // Op aanvraag en de iCal antwoordt niet: de gast kan toch data kiezen, de
  // eigenaar bevestigt de beschikbaarheid.
  const zonderKalender = !!aanvraag && kalenderFout

  useEffect(() => {
    fetch(`/api/boeking/kalender?woning=${woningId}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((dagen: KalenderDag[]) => setKalender(new Map(dagen.map((d) => [d.datum, d]))))
      .catch(() => setKalenderFout(true))
  }, [woningId])

  useEffect(() => {
    setOfferte(null)
    if (aanvraag || !aankomst || !vertrek) return
    setOfferteStatus('laden')
    const ctrl = new AbortController()
    fetch('/api/boeking/offerte', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ woningId, aankomst, vertrek, gasten }),
      signal: ctrl.signal,
    })
      .then((r) => {
        if (r.status === 503) setKalenderFout(true)
        return r.ok ? r.json() : Promise.reject(r.status)
      })
      .then((o: Offerte) => {
        setOfferte(o)
        setOfferteStatus('idle')
      })
      .catch((e) => {
        if (e?.name !== 'AbortError') setOfferteStatus('fout')
      })
    return () => ctrl.abort()
  }, [woningId, aankomst, vertrek, gasten, aanvraag])

  const vandaag = new Date().toISOString().slice(0, 10)
  const nu = new Date()
  const jaar = nu.getUTCFullYear()
  const maand = nu.getUTCMonth() + maandIndex
  const raster = useMemo(() => maandRaster(jaar, maand), [jaar, maand])
  const maandLabel = new Intl.DateTimeFormat(locale === 'nl' ? 'nl-BE' : locale === 'fr' ? 'fr-BE' : 'en-GB', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(jaar, maand, 1)))
  const weekdagen = locale === 'nl' ? ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'] : locale === 'fr' ? ['lu', 'ma', 'me', 'je', 've', 'sa', 'di'] : ['mo', 'tu', 'we', 'th', 'fr', 'sa', 'su']

  function kanAankomen(datum: string) {
    if (zonderKalender) return datum >= vandaag
    const d = kalender?.get(datum)
    return !!d && d.vrij && !d.geenAankomst && datum >= vandaag
  }

  // Vertrek moet na aankomst liggen, elke nacht ertussen vrij zijn en de
  // minimumduur van de aankomstdag halen. De vertrekdag zelf mag bezet zijn
  // (dan komt er die dag een nieuwe gast).
  function vertrekProbleem(van: string, tot: string): string | null {
    if (zonderKalender) return null
    const d = kalender?.get(tot)
    if (d?.geenVertrek) return t('no_checkout_day')
    for (let x = van; x < tot; x = plusDagen(x, 1)) {
      if (!kalender?.get(x)?.vrij) return t('not_available_range')
    }
    const min = kalender!.get(van)!.minNachten
    if (nachten(van, tot) < min) return t('min_nights', { count: min })
    return null
  }

  async function stuurAanvraag(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!aanvraag || !aankomst || !vertrek) return
    const f = new FormData(e.currentTarget)
    const veld = (k: string) => String(f.get(k) ?? '')
    setVerzend('bezig')
    try {
      const r = await fetch('/api/aanvraag', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          merk: 'moroww',
          soort: `boekingsaanvraag ${aanvraag.naam}`,
          naam: veld('naam'),
          email: veld('email'),
          telefoon: veld('telefoon'),
          bericht: veld('bericht'),
          website_url: veld('website_url'),
          extra: {
            huis: aanvraag.naam,
            aankomst,
            vertrek,
            nachten: String(nachten(aankomst, vertrek)),
            gasten: String(gasten),
            taal: locale,
          },
        }),
      })
      setVerzend(r.ok ? 'klaar' : 'fout')
    } catch {
      setVerzend('fout')
    }
  }

  function kies(datum: string) {
    setMelding(null)
    if (verzend !== 'bezig') setVerzend('idle')
    if (aankomst && !vertrek && datum > aankomst) {
      const probleem = vertrekProbleem(aankomst, datum)
      if (!probleem) {
        setVertrek(datum)
        return
      }
      // Te kort verblijf: de aankomst blijft staan en de gast leest waarom.
      // Vroeger sprong de aankomst stil naar de aangeklikte dag.
      const min = zonderKalender ? 1 : kalender?.get(aankomst)?.minNachten ?? 1
      if (nachten(aankomst, datum) < min || !kanAankomen(datum)) {
        setMelding(probleem)
        return
      }
    }
    if (!kanAankomen(datum)) return
    setAankomst(datum)
    setVertrek(null)
    // Meteen zeggen hoeveel nachten deze aankomstdag minstens vraagt.
    const min = zonderKalender ? 1 : kalender?.get(datum)?.minNachten ?? 1
    if (min > 1) setMelding(t('min_nights', { count: min }))
  }

  // Kosteloos annuleren tot 30 dagen vóór aankomst (voorwaarden art. 5.2).
  const annulerenTot = aankomst ? plusDagen(aankomst, -30) : ''
  const kort = (d: string) =>
    new Intl.DateTimeFormat(locale === 'nl' ? 'nl-BE' : locale === 'fr' ? 'fr-BE' : 'en-GB', {
      day: 'numeric',
      month: 'long',
      timeZone: 'UTC',
    }).format(new Date(`${d}T00:00:00Z`))

  const fmt = (n: number, valuta: string) =>
    new Intl.NumberFormat(locale === 'nl' ? 'nl-BE' : locale === 'fr' ? 'fr-BE' : 'en-GB', {
      style: 'currency',
      currency: valuta,
      maximumFractionDigits: 0,
    }).format(n)

  // Antwoordt de kalender niet, dan nog altijd een weg naar een boeking.
  if (kalenderFout && !aanvraag) {
    return (
      <div className="mt-mw-4">
        <p className="text-body text-moroww-ink-2">{t('calendar_fallback')}</p>
        <FoutMelden fout="kalender niet beschikbaar" context={`boekwidget ${woningId}`} taal={locale} className="mt-2" />
        {uitwegUrl && (
        <a
          href={uitwegUrl}
          className="mt-mw-4 flex w-full justify-center rounded-full px-mw-4 py-3 font-semibold bg-moroww-orange text-moroww-dark hover:bg-moroww-orange/85 transition-colors"
        >
          {t('calendar_fallback_cta')}
        </a>
        )}
      </div>
    )
  }

  return (
    <div className="mt-mw-4">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setMaandIndex((i) => i - 1)}
          disabled={maandIndex === 0}
          aria-label={t('prev_month')}
          className="px-2 py-1 text-moroww-dark disabled:opacity-30"
        >
          ←
        </button>
        <p className="text-body font-semibold text-moroww-dark">{maandLabel}</p>
        <button
          type="button"
          onClick={() => setMaandIndex((i) => i + 1)}
          disabled={maandIndex >= 11}
          aria-label={t('next_month')}
          className="px-2 py-1 text-moroww-dark disabled:opacity-30"
        >
          →
        </button>
      </div>

      <div className="mt-mw-3 grid grid-cols-7 text-center text-audit text-moroww-ink-2">
        {weekdagen.map((w) => (
          <span key={w} className="py-1">{w}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 text-center" aria-busy={!kalender && !zonderKalender}>
        {raster.map((datum, i) => {
          if (!datum) return <span key={`leeg-${i}`} />
          const gekozen = datum === aankomst || datum === vertrek
          const binnen = aankomst && vertrek && datum > aankomst && datum < vertrek
          const klikbaar =
            (!!kalender || zonderKalender) &&
            (kanAankomen(datum) || (!!aankomst && !vertrek && datum > aankomst && !vertrekProbleem(aankomst, datum)))
          return (
            <button
              key={datum}
              type="button"
              onClick={() => kies(datum)}
              disabled={(!kalender && !zonderKalender) || datum < vandaag}
              aria-pressed={gekozen}
              className={[
                'h-9 text-sm tabular-nums transition-colors',
                gekozen
                  ? 'bg-moroww-dark text-white rounded-full'
                  : binnen
                    ? 'bg-moroww-blush text-moroww-dark'
                    : klikbaar
                      ? 'text-moroww-dark hover:bg-moroww-blush rounded-full'
                      : 'text-moroww-ink-2/40 line-through',
              ].join(' ')}
            >
              {Number(datum.slice(8))}
            </button>
          )
        })}
      </div>

      {melding && <p className="mt-mw-2 text-sm text-moroww-dark" role="status">{melding}</p>}

      <label className="mt-mw-4 flex items-center justify-between text-body text-moroww-dark">
        <span>{t('guests')}</span>
        <select
          value={gasten}
          onChange={(e) => setGasten(Number(e.target.value))}
          className="border border-moroww-rule bg-white px-3 py-2"
          style={{ borderRadius: 4 }}
        >
          {Array.from({ length: maxGasten }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </label>

      {aankomst && vertrek && (
        <div className="mt-mw-4 border-t border-moroww-rule pt-mw-3 text-body text-moroww-dark">
          <p className="flex justify-between text-moroww-ink-2">
            <span>{t('nights', { count: nachten(aankomst, vertrek) })}</span>
            <button
              type="button"
              onClick={() => {
                setAankomst(null)
                setVertrek(null)
                setMelding(null)
              }}
              className="text-sm underline underline-offset-2 hover:text-moroww-dark"
            >
              {nl ? 'andere data' : fr ? 'modifier les dates' : 'change dates'}
            </button>
          </p>
          {offerteStatus === 'laden' && <p className="mt-1 text-moroww-ink-2">{t('calculating')}</p>}
          {offerteStatus === 'fout' && (
            <>
              <p className="mt-1 text-moroww-ink-2">{t('quote_error')}</p>
              <FoutMelden fout="prijs niet berekend" context={`boekwidget ${woningId}`} taal={locale} className="mt-1" />
            </>
          )}
          {offerte && (
            <>
              {viaMoroww &&
                offerte.regels.map((r) => (
                  <p key={r.code} className="mt-1 flex justify-between text-moroww-ink-2">
                    <span>{r.titel}</span>
                    <span className="tabular-nums">{fmt(r.bedrag, offerte.valuta)}</span>
                  </p>
                ))}
              <p className="mt-1 flex justify-between font-semibold">
                <span>{t('total')}</span>
                <span>{fmt(offerte.totaal, offerte.valuta)}</span>
              </p>
              {viaMoroww && (
                <p className="mt-1 text-sm text-moroww-ink-2">
                  {nl ? 'Alles inbegrepen. Geen servicekosten.' : fr ? 'Tout est inclus. Sans frais de service.' : 'Everything included. No service fees.'}
                </p>
              )}
              {!viaMoroww && annulerenTot > vandaag && (
                <p className="mt-mw-2 text-sm text-moroww-ink-2">
                  {t('free_cancel_until', { date: kort(annulerenTot) })}
                </p>
              )}
            </>
          )}
        </div>
      )}

      {aanvraag ? (
        verzend === 'klaar' ? (
          <p className="mt-mw-4 border-t border-moroww-rule pt-mw-4 text-body text-moroww-dark" role="status">
            {aanvraag.viaMoroww
              ? nl
                ? `Je aanvraag voor ${aanvraag.naam} is verstuurd. moroww bevestigt de beschikbaarheid, de prijs en de voorwaarden per mail.`
                : fr ? `Votre demande pour ${aanvraag.naam} a été envoyée. moroww confirme la disponibilité, le prix et les conditions par e-mail.` : `Your request for ${aanvraag.naam} has been sent. moroww confirms availability, price and terms by email.`
              : nl
                ? `Je aanvraag is verstuurd. We brengen je in contact met de eigenaars van ${aanvraag.naam}. Zij bevestigen de beschikbaarheid, de prijs en de voorwaarden.`
                : fr ? `Votre demande a été envoyée. Nous vous mettons en contact avec les propriétaires de ${aanvraag.naam}. Ils confirment la disponibilité, le prix et les conditions.` : `Your request has been sent. We put you in touch with the owners of ${aanvraag.naam}. They confirm availability, price and terms.`}
          </p>
        ) : aankomst && vertrek ? (
          <form onSubmit={stuurAanvraag} className="mt-mw-4 space-y-mw-3">
            <input type="text" name="website_url" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
            {[
              { naam: 'naam', label: nl ? 'Naam' : fr ? 'Nom' : 'Name', type: 'text', auto: 'name', verplicht: true },
              { naam: 'email', label: t('email'), type: 'email', auto: 'email', verplicht: true },
              { naam: 'telefoon', label: t('phone'), type: 'tel', auto: 'tel', verplicht: false },
            ].map((v) => (
              <label key={v.naam} className="block text-sm text-moroww-ink-2">
                {v.label}
                <input
                  name={v.naam}
                  type={v.type}
                  required={v.verplicht}
                  autoComplete={v.auto}
                  className="mt-1 block w-full border border-moroww-rule bg-white px-3 py-2 text-body text-moroww-dark"
                  style={{ borderRadius: 4 }}
                />
              </label>
            ))}
            <label className="block text-sm text-moroww-ink-2">
              {nl ? 'Je vraag of gelegenheid (optioneel)' : fr ? 'Votre question ou votre occasion (facultatif)' : 'Your question or occasion (optional)'}
              <textarea
                name="bericht"
                rows={3}
                maxLength={5000}
                className="mt-1 block w-full border border-moroww-rule bg-white px-3 py-2 text-body text-moroww-dark"
                style={{ borderRadius: 4 }}
              />
            </label>
            <p className="text-sm text-moroww-ink-2">
              {nl ? 'De eigenaars bevestigen of je data vrij zijn.' : fr ? 'Les propriétaires confirment si vos dates sont libres.' : 'The owners confirm whether your dates are free.'}
            </p>
            {verzend === 'fout' && (
              <p className="text-sm text-moroww-dark" role="alert">
                {nl
                  ? 'Je aanvraag is niet verstuurd. Probeer opnieuw of mail naar info@moroww.com.'
                  : fr ? 'Votre demande n\'a pas été envoyée. Réessayez ou écrivez à info@moroww.com.' : 'Your request was not sent. Try again or email info@moroww.com.'}
              </p>
            )}
            {verzend === 'fout' && (
              <FoutMelden fout="aanvraag niet verstuurd" context={`boekwidget ${woningId}`} taal={locale} />
            )}
            <button
              type="submit"
              disabled={verzend === 'bezig'}
              className="flex w-full justify-center rounded-full px-mw-4 py-3 font-semibold bg-moroww-orange text-moroww-dark hover:bg-moroww-orange/85 transition-colors disabled:opacity-60"
            >
              {verzend === 'bezig' ? t('processing') : nl ? 'verstuur je aanvraag' : fr ? 'envoyer votre demande' : 'send your request'}
            </button>
          </form>
        ) : (
          <p className="mt-mw-4 text-audit text-moroww-ink-2 text-center">
            {aankomst ? t('pick_checkout') : t('pick_checkin')}
          </p>
        )
      ) : aankomst && vertrek && offerte ? (
        <Link
          href={{
            pathname: '/collectie/[id]/boeken',
            params: { id: woningId },
            query: { aankomst, vertrek, gasten },
          }}
          className="mt-mw-4 flex w-full justify-center rounded-full px-mw-4 py-3 font-semibold bg-moroww-orange text-moroww-dark hover:bg-moroww-orange/85 transition-colors"
        >
          {viaMoroww ? (nl ? 'boek dit verblijf' : fr ? 'réserver ce séjour' : 'book this stay') : t('continue')}
        </Link>
      ) : (
        <p className="mt-mw-4 text-audit text-moroww-ink-2 text-center">
          {aankomst ? t('pick_checkout') : t('pick_checkin')}
        </p>
      )}
    </div>
  )
}
