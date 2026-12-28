'use client'

import { FoutMelden } from '@/components/fout/FoutMelden'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { useLocale } from 'next-intl'
import { CalendarCheck, Lock, Mail } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import type { Offerte } from '@/lib/boeking'
import { GEZELSCHAPPEN, GEZELSCHAP_KEUZE } from '@/lib/gezelschap'
import { HuisBetaling, terugVanBank, type HuisBetalingStart } from './HuisBetaling'

// Laatste stap voor een labelhuis dat de gast via moroww boekt. Eén scherm:
// links je gegevens, rechts wat je boekt en wat het kost. Daarna betaal je
// bij Stripe en kom je terug op de bevestiging.

export interface LabelCheckoutWoning {
  id: string
  naam: string
  plaats: string
  heroFoto: string
  huisregels: string[]
  annulering: string[]
}

export function LabelCheckout({
  woning,
  aankomst,
  vertrek,
  gasten,
}: {
  woning: LabelCheckoutWoning
  aankomst: string
  vertrek: string
  gasten: number
}) {
  const locale = useLocale()
  const nl = locale === 'nl'
  const fr = locale === 'fr'
  const [offerte, setOfferte] = useState<Offerte | null>(null)
  const [offerteFout, setOfferteFout] = useState(false)
  const [ik, setIk] = useState<{ email: string; voornaam?: string; achternaam?: string; telefoon?: string } | null>(null)
  const [status, setStatus] = useState<'idle' | 'bezig' | 'fout' | 'bezet'>('idle')
  // Betalen op de Stripe-account van het huis: tweede stap op dezelfde pagina.
  const [betaling, setBetaling] = useState<(HuisBetalingStart & { hervat?: boolean }) | null>(null)

  useEffect(() => {
    const terug = terugVanBank()
    if (terug) setBetaling({ ...terug, hervat: true })
  }, [])

  useEffect(() => {
    fetch('/api/boeking/offerte', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ woningId: woning.id, aankomst, vertrek, gasten }),
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(setOfferte)
      .catch(() => setOfferteFout(true))
    // Ingelogde gast: gegevens alvast invullen.
    fetch('/api/account/ik')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.email && setIk(d))
      .catch(() => {})
  }, [woning.id, aankomst, vertrek, gasten])

  const nachten = Math.round((Date.parse(vertrek) - Date.parse(aankomst)) / 86_400_000)
  const datum = (d: string) =>
    new Intl.DateTimeFormat(nl ? 'nl-BE' : fr ? 'fr-BE' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(
      new Date(`${d}T00:00:00Z`),
    )
  const fmt = (n: number) =>
    new Intl.NumberFormat(nl ? 'nl-BE' : fr ? 'fr-BE' : 'en-GB', { style: 'currency', currency: offerte?.valuta ?? 'EUR' }).format(n)

  async function betaal(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const veld = (k: string) => String(f.get(k) ?? '').trim()
    setStatus('bezig')
    try {
      const r = await fetch('/api/boeking/label/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          woningId: woning.id,
          aankomst,
          vertrek,
          gasten,
          locale,
          akkoord: f.get('akkoord') === 'ja',
          gezelschap: veld('gezelschap'),
          reden: veld('reden'),
          gast: { voornaam: veld('voornaam'), achternaam: veld('achternaam'), email: veld('email'), telefoon: veld('telefoon') },
        }),
      })
      const body = await r.json().catch(() => ({}))
      if (r.ok && body.url) {
        window.location.href = body.url
        return
      }
      if (r.ok && body.clientSecret && body.publishableKey && body.boekingId) {
        setBetaling({ boekingId: body.boekingId, clientSecret: body.clientSecret, publishableKey: body.publishableKey })
        setStatus('idle')
        return
      }
      setStatus(r.status === 409 ? 'bezet' : 'fout')
    } catch {
      setStatus('fout')
    }
  }

  const veld =
    'mt-1 block w-full rounded-xl border border-moroww-rule bg-white px-4 py-3 text-body text-moroww-dark placeholder:text-moroww-ink-2/60 focus:border-moroww-dark focus:outline-none'

  const samenvatting = (
    <div className="overflow-hidden rounded-3xl border border-moroww-rule bg-white shadow-[0_30px_60px_-40px_rgba(26,26,26,0.45)]">
      <div className="p-mw-5">
        <p className="text-h3 text-moroww-dark">{woning.naam}</p>
        <p className="text-body text-moroww-ink-2">{woning.plaats}</p>

        <div className="mt-mw-4 grid grid-cols-2 gap-mw-3 rounded-2xl bg-moroww-blush/60 p-mw-3">
          <div>
            <p className="text-sm text-moroww-ink-2">{nl ? 'aankomst' : fr ? 'arrivée' : 'arrival'}</p>
            <p className="text-body text-moroww-dark">{datum(aankomst)}</p>
          </div>
          <div>
            <p className="text-sm text-moroww-ink-2">{nl ? 'vertrek' : fr ? 'départ' : 'departure'}</p>
            <p className="text-body text-moroww-dark">{datum(vertrek)}</p>
          </div>
        </div>
        <p className="mt-mw-3 text-body text-moroww-ink-2">
          {nachten} {nl ? (nachten === 1 ? 'nacht' : 'nachten') : fr ? (nachten === 1 ? 'nuit' : 'nuits') : nachten === 1 ? 'night' : 'nights'} · {gasten}{' '}
          {nl ? 'gasten' : fr ? 'voyageurs' : 'guests'} ·{' '}
          <Link href={{ pathname: '/collectie/[id]', params: { id: woning.id } }} className="underline underline-offset-2 hover:text-moroww-dark">
            {nl ? 'wijzig' : fr ? 'modifier' : 'change'}
          </Link>
        </p>

        <div className="mt-mw-4 border-t border-moroww-rule pt-mw-3 text-body">
          {!offerte && !offerteFout && <p className="text-moroww-ink-2">{nl ? 'prijs berekenen…' : fr ? 'calcul du prix…' : 'calculating price…'}</p>}
          {offerteFout && (
            <p className="text-moroww-dark">
              {nl ? 'Deze data zijn niet meer vrij. Kies andere data.' : fr ? 'Ces dates ne sont plus disponibles. Choisissez d\'autres dates.' : 'These dates are no longer available. Choose other dates.'}
            </p>
          )}
          {offerte && (
            <>
              {offerte.regels.map((r) => (
                <p key={r.code} className="flex justify-between py-0.5 text-moroww-ink-2">
                  <span>{r.titel}</span>
                  <span className="tabular-nums">{fmt(r.bedrag)}</span>
                </p>
              ))}
              <p className="mt-mw-2 flex justify-between border-t border-moroww-rule pt-mw-2 text-h3 text-moroww-dark">
                <span>{nl ? 'totaal' : fr ? 'total' : 'total'}</span>
                <span className="tabular-nums">{fmt(offerte.totaal)}</span>
              </p>
              <p className="mt-1 text-sm text-moroww-ink-2">{nl ? 'Alles inbegrepen. Geen servicekosten.' : fr ? 'Tout est inclus. Sans frais de service.' : 'Everything included. No service fees.'}</p>
            </>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <>
    {/* Korte fotoband: de navigatie staat hier licht op een donkere foto. */}
    <section className="relative h-[38vh] min-h-[300px] w-full overflow-hidden">
      <Image src={woning.heroFoto} alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/35" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-mw-4 pb-mw-5">
        <p className="text-audit text-white/80">{nl ? 'nog één stap' : fr ? 'encore une étape' : 'one more step'}</p>
        <h1 className="mt-mw-2 text-white" style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)', fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1 }}>
          {nl ? `Bijna in ${woning.naam}.` : fr ? `Presque à ${woning.naam}.` : `Almost at ${woning.naam}.`}
        </h1>
      </div>
    </section>
    <div className="mx-auto max-w-6xl px-mw-4 pb-mw-10 pt-mw-6 lg:grid lg:grid-cols-12 lg:gap-mw-8">
      <aside className="lg:col-span-5 lg:col-start-8 lg:row-start-1">
        <div className="lg:sticky lg:top-28">{samenvatting}</div>
      </aside>

      <div className="mt-mw-6 lg:col-span-7 lg:row-start-1 lg:mt-0">
        <p className="max-w-mw-gast text-body-lg text-moroww-dark">
          {nl
            ? 'Vul je gegevens in en betaal. Je verblijf staat meteen vast.'
            : fr ? 'Complétez vos coordonnées et payez. Votre séjour est confirmé immédiatement.' : 'Fill in your details and pay. Your stay is confirmed right away.'}
        </p>

        {ik ? (
          <p className="mt-mw-4 text-sm text-moroww-ink-2">
            {nl ? `Je bent aangemeld als ${ik.email}. Deze boeking komt bij je verblijven.` : fr ? `Vous êtes connecté en tant que ${ik.email}. Cette réservation s'ajoute à vos séjours.` : `You are signed in as ${ik.email}. This booking is added to your stays.`}
          </p>
        ) : (
          <p className="mt-mw-4 text-sm text-moroww-ink-2">
            {nl ? 'Al een account? ' : fr ? 'Vous avez un compte ? ' : 'Have an account? '}
            <Link href={{ pathname: '/account' }} className="underline underline-offset-2 hover:text-moroww-dark">
              {nl ? 'Meld je aan' : fr ? 'Connectez-vous' : 'Sign in'}
            </Link>
            {nl ? ', dan vullen we alles voor je in.' : fr ? ' et nous remplissons tout pour vous.' : ' and we fill everything in for you.'}
          </p>
        )}

        {betaling && (
          <HuisBetaling
            start={betaling}
            hervat={betaling.hervat}
            woningId={woning.id}
            taal={nl ? 'nl' : fr ? 'fr' : 'en'}
            bedrag={offerte ? fmt(offerte.totaal) : ''}
          />
        )}

        <form onSubmit={betaal} className="mt-mw-5 space-y-mw-4" key={ik?.email ?? 'gast'} hidden={!!betaling}>
          <div className="grid gap-mw-3 sm:grid-cols-2">
            <label className="block text-sm text-moroww-ink-2">
              {nl ? 'Voornaam' : fr ? 'Prénom' : 'First name'}
              <input name="voornaam" required maxLength={100} autoComplete="given-name" defaultValue={ik?.voornaam} className={veld} />
            </label>
            <label className="block text-sm text-moroww-ink-2">
              {nl ? 'Achternaam' : fr ? 'Nom' : 'Last name'}
              <input name="achternaam" required maxLength={100} autoComplete="family-name" defaultValue={ik?.achternaam} className={veld} />
            </label>
          </div>
          <label className="block text-sm text-moroww-ink-2">
            E-mail
            <input name="email" type="email" required maxLength={200} autoComplete="email" defaultValue={ik?.email} className={veld} />
            <span className="mt-1 block text-xs">{nl ? 'Hier komt je bevestiging naartoe.' : fr ? 'Votre confirmation est envoyée ici.' : 'Your confirmation is sent here.'}</span>
          </label>
          <label className="block text-sm text-moroww-ink-2">
            {nl ? 'Telefoon' : fr ? 'Téléphone' : 'Phone'}
            <input name="telefoon" type="tel" required maxLength={40} autoComplete="tel" defaultValue={ik?.telefoon} className={veld} />
            <span className="mt-1 block text-xs">{nl ? 'Enkel voor praktische vragen rond je aankomst.' : fr ? 'Uniquement pour des questions pratiques sur votre arrivée.' : 'Only for practical questions about your arrival.'}</span>
          </label>

          <fieldset>
            <legend className="text-sm text-moroww-ink-2">{nl ? 'Wie komt er mee?' : fr ? 'Qui vient ?' : 'Who is coming?'}</legend>
            <div className="mt-1 grid gap-2 sm:grid-cols-3">
              {GEZELSCHAPPEN.map((g) => (
                <label
                  key={g}
                  className="flex cursor-pointer items-center gap-2 rounded-xl border border-moroww-rule bg-white px-4 py-3 text-body text-moroww-dark has-[:checked]:border-moroww-dark"
                >
                  <input type="radio" name="gezelschap" value={g} required className="accent-moroww-dark" />
                  {GEZELSCHAP_KEUZE[g][nl ? 'nl' : fr ? 'fr' : 'en']}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="block text-sm text-moroww-ink-2">
            {nl ? 'Iets te vieren of iets dat we moeten weten? (optioneel)' : fr ? 'Quelque chose à fêter ou que nous devrions savoir ? (facultatif)' : 'Something to celebrate or something we should know? (optional)'}
            <textarea name="reden" rows={2} maxLength={500} className={veld} />
          </label>

          <div className="rounded-2xl bg-moroww-blush/60 p-mw-3 text-body text-moroww-dark">
            <p className="text-sm font-semibold">{nl ? 'Huisregels' : fr ? 'Règlement de la maison' : 'House rules'}</p>
            <ul className="mt-1 space-y-0.5 text-sm text-moroww-ink-2">
              {woning.huisregels.map((r) => (
                <li key={r}>· {r}</li>
              ))}
            </ul>
            <p className="mt-mw-2 text-sm font-semibold">{nl ? 'Annuleren' : fr ? 'Annulation' : 'Cancellation'}</p>
            <ul className="mt-1 space-y-0.5 text-sm text-moroww-ink-2">
              {woning.annulering.map((r) => (
                <li key={r}>· {r}</li>
              ))}
            </ul>
            <label className="mt-mw-2 flex gap-3 text-sm text-moroww-ink-2">
              <input type="checkbox" name="akkoord" value="ja" required className="mt-0.5 h-4 w-4 shrink-0 accent-moroww-dark" />
              <span>
                {nl ? 'Ik ga akkoord met de ' : fr ? 'J\'accepte les ' : 'I agree to the '}
                <Link href={{ pathname: '/boekingsvoorwaarden' }} target="_blank" className="underline underline-offset-2 hover:text-moroww-dark">
                  {nl ? 'boekingsvoorwaarden' : fr ? 'conditions de réservation' : 'booking terms'}
                </Link>
                {nl ? ', de huisregels en de annuleringsregels.' : fr ? ', le règlement de la maison et les règles d\'annulation.' : ', the house rules and the cancellation rules.'}
              </span>
            </label>
          </div>

          {status === 'bezet' && (
            <p className="rounded-xl bg-moroww-blush px-mw-3 py-mw-2 text-body text-moroww-dark" role="alert">
              {nl ? 'Iemand was je net voor. Deze data zijn intussen geboekt.' : fr ? 'Quelqu\'un vous a devancé. Ces dates viennent d\'être réservées.' : 'Someone was just ahead of you. These dates have been booked.'}{' '}
              <Link href={{ pathname: '/collectie/[id]', params: { id: woning.id } }} className="underline underline-offset-2">
                {nl ? 'Kies andere data' : fr ? 'Choisir d\'autres dates' : 'Choose other dates'}
              </Link>
            </p>
          )}
          {status === 'fout' && (
            <p className="rounded-xl bg-moroww-blush px-mw-3 py-mw-2 text-body text-moroww-dark" role="alert">
              {nl ? 'Betalen lukt even niet. Probeer zo opnieuw of mail naar info@moroww.com.' : fr ? 'Le paiement est indisponible pour le moment. Réessayez dans un instant ou écrivez à info@moroww.com.' : 'Payment is unavailable right now. Try again shortly or email info@moroww.com.'}
            </p>
          )}
          {status === 'fout' && <FoutMelden fout="betalen niet gestart" context={`afrekenen ${woning.id}`} taal={nl ? 'nl' : fr ? 'fr' : 'en'} />}

          <button
            type="submit"
            disabled={!offerte || status === 'bezig'}
            className="flex min-h-[56px] w-full items-center justify-center rounded-full bg-moroww-orange px-mw-5 text-body-lg font-semibold text-moroww-dark transition-colors hover:bg-moroww-orange/85 disabled:opacity-50"
          >
            {status === 'bezig'
              ? nl ? 'even geduld…' : fr ? 'un instant…' : 'one moment…'
              : offerte
                ? nl ? `betaal ${fmt(offerte.totaal)}` : fr ? `payer ${fmt(offerte.totaal)}` : `pay ${fmt(offerte.totaal)}`
                : nl ? 'betalen' : fr ? 'payer' : 'pay'}
          </button>

          <ul className="space-y-mw-2 text-sm text-moroww-ink-2">
            <li className="flex gap-3">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-moroww-label-tekst" aria-hidden />
              {nl ? 'Veilig betalen via Stripe: Bancontact, kaart of Apple Pay.' : fr ? 'Paiement sécurisé via Stripe : Bancontact, carte ou Apple Pay.' : 'Pay securely via Stripe: Bancontact, card or Apple Pay.'}
            </li>
            <li className="flex gap-3">
              <CalendarCheck className="mt-0.5 h-4 w-4 shrink-0 text-moroww-label-tekst" aria-hidden />
              {nl ? 'Je verblijf staat vast zodra je betaald hebt.' : fr ? 'Votre séjour est confirmé dès que vous avez payé.' : 'Your stay is confirmed as soon as you have paid.'}
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-moroww-label-tekst" aria-hidden />
              {nl ? 'Vragen? Mail naar info@moroww.com.' : fr ? 'Des questions ? Écrivez à info@moroww.com.' : 'Questions? Email info@moroww.com.'}
            </li>
          </ul>
        </form>
      </div>
    </div>
    </>
  )
}
