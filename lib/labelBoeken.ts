// ALLEEN SERVER: importeer dit bestand nooit in een client component.
//
// Sinds dec 2026 lopen ook de huizen van de eigen collectie langs deze weg:
// ze staan in dezelfde Hostaway, het Guesty-abonnement is stopgezet.
//
// Labelhuizen die gasten rechtstreeks via moroww boeken en betalen
// (akkoord Studio Rippple, dec 2026). Flow:
//   1. kalender en prijs komen live uit Hostaway (lib/hostaway.ts)
//   2. de gast betaalt bij moroww via Stripe Checkout (lib/stripe.ts)
//   3. de Stripe-webhook zet de reservatie als betaalde directe boeking in
//      Hostaway; lukt dat niet (data intussen weg), dan gaat het geld terug.
//
// Schakelaar: LABEL_CHECKOUT=aan in de omgevingsvariabelen, plus de sleutels
// van Hostaway en Stripe. Ontbreekt er één, dan blijft de oude knop naar de
// boekingssite van de beheerder staan. Zo breekt er niets zolang de sleutels
// er niet zijn.

import { createClient } from '@supabase/supabase-js'
import { Resend } from 'resend'
import { labelPlaats, liveLabelWoningen, type LabelWoning } from '@/lib/labelWoningen'
import { liveWoningen } from '@/lib/woningen'
import { HOSTAWAY_LISTINGS } from '@/lib/labelKalender'
import { hostawayAnnulering, hostawayIngesteld } from '@/lib/hostaway'
import { stripeIngesteld } from '@/lib/stripe'
import { demoAan } from '@/lib/demo'
import { annuleringTekst, type Annulering } from '@/lib/boekingsvoorwaarden'

export function labelCheckoutAan(): boolean {
  if (demoAan()) return true
  // Int Hostaway de betaling, dan is de eigen Stripe van moroww niet nodig.
  return process.env.LABEL_CHECKOUT === 'aan' && hostawayIngesteld() && (stripeIngesteld() || process.env.HOSTAWAY_BETALEN === 'aan')
}

/** Betalen op de Stripe-account van het huis, via Hostaway (HOSTAWAY_BETALEN=aan).
 *  Staat de schakelaar uit, dan int moroww zelf via Stripe Checkout. */
export function betalenViaHostaway(): boolean {
  return !demoAan() && process.env.HOSTAWAY_BETALEN === 'aan'
}

export type LabelWoningBoekbaar = LabelWoning & { listingId: number; maxGasten: number }

/** Labelhuis dat via moroww te boeken is, of null. B&B's niet: hun feed is die van één kamer. */
export function boekbaarLabelHuis(id: unknown): LabelWoningBoekbaar | null {
  if (!labelCheckoutAan() || typeof id !== 'string') return null
  const w = liveLabelWoningen().find((x) => x.id === id)
  const listingId = HOSTAWAY_LISTINGS[id]
  if (!w || !listingId || !w.maxGasten || w.soort === 'b&b') return null
  return { ...w, listingId, maxGasten: w.maxGasten }
}

/** Een huis dat de gast via moroww boekt en betaalt, met kalender en prijs uit
 *  Hostaway: een labelhuis van de beheerder of een huis van de eigen collectie. */
export interface HostawayHuis {
  id: string
  naam: string
  listingId: number
  maxGasten: number
  heroFoto: string
  prijs?: number
  geluidssensor?: boolean
  /** Plaats zoals ze bij het huis staat; bij een labelhuis buiten België met het land erachter. */
  plaats: (locale: string) => string
}

export function boekbaarViaHostaway(id: unknown): HostawayHuis | null {
  const label = boekbaarLabelHuis(id)
  if (label) return { id: label.id, naam: label.naam, listingId: label.listingId, maxGasten: label.maxGasten, heroFoto: label.heroFoto, prijs: label.prijs, plaats: (locale) => labelPlaats(label, locale) }
  if (!labelCheckoutAan() || typeof id !== 'string') return null
  const w = liveWoningen().find((x) => x.id === id)
  const listingId = HOSTAWAY_LISTINGS[id]
  if (!w || !listingId || w.comingSoon || w.opAanvraag || !w.maxGasten) return null
  return { id: w.id, naam: w.naam, listingId, maxGasten: w.maxGasten, heroFoto: w.heroFoto, prijs: w.prijs, geluidssensor: w.geluidssensor, plaats: () => w.locatie }
}

/** Alle huizen met een listing in Hostaway die op de site staan, voor overzichten. */
export function hostawayHuizen(): { id: string; naam: string; locatie: string; listingId: number; prijs?: number }[] {
  return [...liveLabelWoningen(), ...liveWoningen()]
    .filter((w) => HOSTAWAY_LISTINGS[w.id])
    .map((w) => ({ id: w.id, naam: w.naam, locatie: w.locatie, listingId: HOSTAWAY_LISTINGS[w.id], prijs: w.prijs }))
}

/** Naam van een huis voor mails en overzichten; onbekend = het id zelf. */
export function huisNaam(id: string): string {
  return liveLabelWoningen().find((w) => w.id === id)?.naam ?? liveWoningen().find((w) => w.id === id)?.naam ?? id
}

/** Annuleringsregeling van een huis in Hostaway, live. Null als ze niet op
 *  te halen is: de pagina toont dan niets en afrekenen gaat niet door, want de
 *  gast moet de regeling zien voor hij betaalt. */
export async function labelAnnulering(woningId: string, taal: 'nl' | 'en' | 'fr'): Promise<Annulering | null> {
  const listingId = HOSTAWAY_LISTINGS[woningId]
  if (!listingId || !hostawayIngesteld()) return null
  try {
    return annuleringTekst(await hostawayAnnulering(listingId), taal)
  } catch (err) {
    console.error('[label/annulering]', woningId, err instanceof Error ? err.message : err)
    return null
  }
}

/** Labelhuis van de beheerder (staat in Hostaway). Zolang afrekenen via moroww
 *  uit staat, boekt de gast het met een boekingsaanvraag naar moroww (dec 2026).
 *  Ook de b&b's: daar vraagt de gast een kamer aan. */
export function labelAanvraagHuis(id: unknown): boolean {
  return typeof id === 'string' && !!HOSTAWAY_LISTINGS[id] && liveLabelWoningen().some((x) => x.id === id)
}

/** Maximum gasten voor de aanvraag. Bij een b&b: per kamer; onbekend = 2. */
export function labelMaxGasten(id: string): number {
  return liveLabelWoningen().find((x) => x.id === id)?.maxGasten ?? 2
}

export type BoekingStatus = 'open' | 'betaald' | 'bevestigd' | 'geannuleerd' | 'terugbetaald' | 'fout'

export interface LabelBoeking {
  id: string
  woning_id: string
  listing_id: number
  aankomst: string
  vertrek: string
  gasten: number
  voornaam: string
  achternaam: string
  email: string
  telefoon: string
  bedrag: number
  taal: 'nl' | 'en' | 'fr'
  status: BoekingStatus
  stripe_sessie: string | null
  stripe_betaling: string | null
  hostaway_id: number | null
  fout: string | null
  aangemaakt_op: string
  geannuleerd_op: string | null
  gast_id?: string | null
  gezelschap?: string | null
  reden?: string | null
}

export function db() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  })
}

const datumFmt = (d: string, taal: 'nl' | 'en' | 'fr') =>
  new Intl.DateTimeFormat(taal === 'nl' ? 'nl-BE' : taal === 'fr' ? 'fr-BE' : 'en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${d}T00:00:00Z`))

export function nachtenTussen(van: string, tot: string) {
  return Math.round((Date.parse(tot) - Date.parse(van)) / 86_400_000)
}

/** Mail naar de gast en naar moroww. Faalt stil: de boeking zelf staat al vast. */
export async function mailBoeking(b: LabelBoeking, huisNaam: string, opties: { alleenIntern?: boolean } = {}) {
  if (!process.env.RESEND_API_KEY) return
  const resend = new Resend(process.env.RESEND_API_KEY)
  const nl = b.taal === 'nl'
  const fr = b.taal === 'fr'
  const periode = `${datumFmt(b.aankomst, b.taal)} – ${datumFmt(b.vertrek, b.taal)}`
  const bedrag = new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'EUR' }).format(b.bedrag)

  const gast =
    b.status === 'bevestigd'
      ? {
          onderwerp: nl ? `je verblijf in ${huisNaam} staat vast` : fr ? `votre séjour à ${huisNaam} est confirmé` : `your stay at ${huisNaam} is confirmed`,
          tekst: nl
            ? `Dag ${b.voornaam},\n\nJe verblijf in ${huisNaam} staat vast.\n\n${periode}\n${b.gasten} gasten\nbetaald: ${bedrag}\n\nEnkele dagen voor aankomst krijg je alles wat je nodig hebt om binnen te komen.\n\nWarme groet,\nmoroww`
            : fr ? `Bonjour ${b.voornaam},\n\nVotre séjour à ${huisNaam} est confirmé.\n\n${periode}\n${b.gasten} voyageurs\npayé : ${bedrag}\n\nQuelques jours avant l'arrivée, vous recevez tout ce qu'il faut pour entrer.\n\nBien cordialement,\nmoroww` : `Hi ${b.voornaam},\n\nYour stay at ${huisNaam} is confirmed.\n\n${periode}\n${b.gasten} guests\npaid: ${bedrag}\n\nA few days before arrival you receive everything you need to get in.\n\nWarm regards,\nmoroww`,
        }
      : b.status === 'geannuleerd'
        ? {
            onderwerp: nl ? `je verblijf in ${huisNaam} is geannuleerd` : fr ? `votre séjour à ${huisNaam} a été annulé` : `your stay at ${huisNaam} has been cancelled`,
            tekst: nl
              ? `Dag ${b.voornaam},\n\nJe verblijf in ${huisNaam} (${periode}) is geannuleerd. Je betaling van ${bedrag} is teruggestort en staat binnen enkele werkdagen op je rekening.\n\nVragen? Antwoord gewoon op deze mail.\n\nWarme groet,\nmoroww`
              : fr ? `Bonjour ${b.voornaam},\n\nVotre séjour à ${huisNaam} (${periode}) a été annulé. Votre paiement de ${bedrag} a été remboursé et arrive sur votre compte dans quelques jours ouvrables.\n\nDes questions ? Répondez simplement à cet e-mail.\n\nBien cordialement,\nmoroww` : `Hi ${b.voornaam},\n\nYour stay at ${huisNaam} (${periode}) has been cancelled. Your payment of ${bedrag} has been refunded and reaches your account within a few working days.\n\nQuestions? Just reply to this email.\n\nWarm regards,\nmoroww`,
          }
      : {
          onderwerp: nl ? `je boeking van ${huisNaam} is niet gelukt` : fr ? `votre réservation de ${huisNaam} n'a pas abouti` : `your booking of ${huisNaam} did not go through`,
          tekst: nl
            ? `Dag ${b.voornaam},\n\nJe data in ${huisNaam} werden net door iemand anders geboekt. Je betaling van ${bedrag} is teruggestort en staat binnen enkele werkdagen op je rekening.\n\nWe helpen je graag aan andere data of een ander huis: antwoord gewoon op deze mail.\n\nWarme groet,\nmoroww`
            : fr ? `Bonjour ${b.voornaam},\n\nVos dates à ${huisNaam} viennent d'être réservées par quelqu'un d'autre. Votre paiement de ${bedrag} a été remboursé et arrive sur votre compte dans quelques jours ouvrables.\n\nNous vous aidons volontiers pour d'autres dates ou une autre maison : répondez simplement à cet e-mail.\n\nBien cordialement,\nmoroww` : `Hi ${b.voornaam},\n\nYour dates at ${huisNaam} were just booked by someone else. Your payment of ${bedrag} has been refunded and reaches your account within a few working days.\n\nWe are happy to help with other dates or another home: just reply to this email.\n\nWarm regards,\nmoroww`,
        }

  const intern = [
    `huis: ${huisNaam} (${b.woning_id}, Hostaway ${b.listing_id})`,
    `status: ${b.status}`,
    `periode: ${b.aankomst} → ${b.vertrek} (${nachtenTussen(b.aankomst, b.vertrek)} nachten)`,
    `gasten: ${b.gasten}${b.gezelschap ? ` (${b.gezelschap})` : ''}`,
    b.reden ? `bericht van de gast: ${b.reden}` : '',
    `gast: ${b.voornaam} ${b.achternaam} · ${b.email} · ${b.telefoon}`,
    `bedrag: ${bedrag}`,
    b.stripe_betaling ? `stripe (moroww): ${b.stripe_betaling}` : `betaling: via Hostaway, op de Stripe-account van het huis (${b.stripe_sessie ?? '-'})`,
    `hostaway-reservatie: ${b.hostaway_id ?? '-'}`,
    b.fout ? `fout: ${b.fout}` : '',
  ]
    .filter(Boolean)
    .join('\n')

  await Promise.allSettled([
    opties.alleenIntern
      ? Promise.resolve()
      : resend.emails.send({
          from: 'moroww <info@moroww.com>',
          to: b.email,
          replyTo: 'info@moroww.com',
          subject: gast.onderwerp,
          text: gast.tekst,
        }),
    resend.emails.send({
      from: 'moroww <info@moroww.com>',
      to: process.env.AANVRAAG_MAIL_NAAR || 'info@moroww.com',
      subject: `boeking via moroww · ${b.status} · ${huisNaam} · ${b.voornaam} ${b.achternaam}`,
      text: intern,
    }),
  ])
}
