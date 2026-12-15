// Wat een boekingspagina moet vermelden, per huis en per manier van boeken
// (dec 2026). Zoals de grote boekingssites het tonen vóór de gast boekt:
// aankomst en vertrek, huisregels, annuleren, prijs en betalen, veiligheid,
// en wie verhuurt, met het registratienummer.
//
// Alles komt uit bestaande bronnen: lib/woningen.ts, lib/labelInhoud.ts,
// lib/pandDetails.ts, lib/voorwaarden.ts (eigen collectie) en
// lib/boekingsvoorwaarden.ts (labelhuizen via moroww). Ontbreekt een gegeven,
// dan staat er niets in de plaats: de pagina claimt niets wat niet vastligt.
// `ontbrekend` somt op wat nog ingevuld moet worden; de pagina toont die lijst
// enkel lokaal (niet in productie).

import type { Woning } from '@/lib/woningen'
import { huisregels } from '@/lib/huisregels'
import type { Annulering } from '@/lib/boekingsvoorwaarden'
import { pandDetails, voorzieningenPerGroep, groepen } from '@/lib/pandDetails'

export type Boekwijze = 'eigen' | 'label' | 'labelAanvraag' | 'extern' | 'aanvraag' | 'geen'

export interface Blok {
  sleutel: 'aankomst' | 'regels' | 'annuleren' | 'prijs' | 'veiligheid'
  titel: string
  regels: string[]
  link?: { href: '/voorwaarden' | '/boekingsvoorwaarden'; tekst: string }
}

export function goedOmTeWeten(w: Woning, wijze: Boekwijze, locale: string, regeling: Annulering | null): { blokken: Blok[]; verhuur: string[]; ontbrekend: string[] } {
  const nl = locale === 'nl'
  const fr = locale === 'fr'
  const blokken: Blok[] = []
  const ontbrekend: string[] = []
  const viaMoroww = wijze === 'eigen' || wijze === 'label' || wijze === 'labelAanvraag'

  // Aankomst en vertrek
  const aankomst: string[] = []
  if (w.inCheckin) aankomst.push(nl ? `Inchecken vanaf ${w.inCheckin}` : fr ? `Arrivée à partir de ${w.inCheckin}` : `Check-in from ${w.inCheckin}`)
  else ontbrekend.push('incheckuur')
  if (w.uitCheckin) aankomst.push(nl ? `Uitchecken voor ${w.uitCheckin}` : fr ? `Départ avant ${w.uitCheckin}` : `Check-out before ${w.uitCheckin}`)
  else ontbrekend.push('uitcheckuur')
  if (viaMoroww) aankomst.push(nl ? 'Aankomstinfo na je boeking' : fr ? 'Détails de l\'arrivée après la réservation' : 'Arrival details after booking')
  if (aankomst.length) blokken.push({ sleutel: 'aankomst', titel: nl ? 'aankomst en vertrek' : fr ? 'arrivée et départ' : 'arrival and departure', regels: aankomst })

  // Huisregels
  if (!w.maxGasten) ontbrekend.push('maximum aantal gasten')
  blokken.push({ sleutel: 'regels', titel: nl ? 'huisregels' : fr ? 'règlement de la maison' : 'house rules', regels: huisregels(w, locale) })

  // Annuleren
  if (wijze === 'eigen') {
    blokken.push({
      sleutel: 'annuleren',
      titel: nl ? 'annuleren' : fr ? 'annulation' : 'cancellation',
      regels: nl
        ? ['Volledig terug tot 30 dagen voor aankomst', 'Daarna de helft terug', 'Niet komen opdagen: niets terug']
        : fr
          ? ['Remboursement intégral jusqu\'à 30 jours avant l\'arrivée', 'Ensuite, la moitié est remboursée', 'Non-présentation : aucun remboursement']
          : ['Full refund up to 30 days before arrival', 'Half refunded after that', 'No-show: no refund'],
      link: { href: '/voorwaarden', tekst: nl ? 'alle voorwaarden' : fr ? 'conditions complètes' : 'full terms' },
    })
  } else if (wijze === 'label') {
    if (!regeling) ontbrekend.push('annuleringsregeling uit Hostaway (niet op te halen)')
    blokken.push({
      sleutel: 'annuleren',
      titel: nl ? 'annuleren' : fr ? 'annulation' : 'cancellation',
      regels: regeling
        ? regeling.regels
        : [nl ? 'Je ziet de regels voor je betaalt' : fr ? 'Vous voyez les règles avant de payer' : 'You see the rules before you pay'],
      link: { href: '/boekingsvoorwaarden', tekst: nl ? 'alle voorwaarden' : fr ? 'conditions complètes' : 'full terms' },
    })
  } else if (wijze === 'labelAanvraag') {
    blokken.push({
      sleutel: 'annuleren',
      titel: nl ? 'annuleren' : fr ? 'annulation' : 'cancellation',
      regels: [nl ? 'Je krijgt de voorwaarden bij de bevestiging, voor je iets betaalt' : fr ? 'Vous recevez les conditions avec la confirmation, avant de payer quoi que ce soit' : 'You receive the terms with the confirmation, before you pay anything'],
    })
  } else if (wijze === 'extern' || wijze === 'aanvraag') {
    blokken.push({
      sleutel: 'annuleren',
      titel: nl ? 'annuleren' : fr ? 'annulation' : 'cancellation',
      regels: [nl ? 'Volgens de voorwaarden van de eigenaar' : fr ? "Selon les conditions du propriétaire" : "According to the owner's terms"],
    })
  }

  // Prijs en betalen
  if (wijze === 'eigen') {
    blokken.push({
      sleutel: 'prijs',
      titel: nl ? 'prijs en betalen' : fr ? 'prix et paiement' : 'price and payment',
      regels: nl
        ? ['Schoonmaak, btw en toeristenbelasting inbegrepen', 'De helft bij boeking, de rest 30 dagen voor aankomst', 'Betalen met je kaart']
        : fr
          ? ['Nettoyage, TVA et taxe de séjour inclus', 'La moitié à la réservation, le reste 30 jours avant l\'arrivée', 'Paiement par carte']
          : ['Cleaning, VAT and tourist tax included', 'Half when booking, the rest 30 days before arrival', 'Pay by card'],
    })
  } else if (wijze === 'label') {
    blokken.push({
      sleutel: 'prijs',
      titel: nl ? 'prijs en betalen' : fr ? 'prix et paiement' : 'price and payment',
      regels: nl
        ? ['Schoonmaak en toeristenbelasting inbegrepen', 'Geen servicekosten', 'Alles bij boeking, met je kaart']
        : fr
          ? ['Nettoyage et taxe de séjour inclus', 'Sans frais de service', 'Paiement intégral à la réservation, par carte']
          : ['Cleaning and tourist tax included', 'No service fees', 'Paid in full when booking, by card'],
    })
  } else if (wijze === 'labelAanvraag') {
    blokken.push({
      sleutel: 'prijs',
      titel: nl ? 'prijs en betalen' : fr ? 'prix et paiement' : 'price and payment',
      regels: nl
        ? ['Je stuurt eerst een aanvraag, nog zonder te betalen', 'moroww bevestigt beschikbaarheid en prijs per mail']
        : fr
          ? ['Vous envoyez d\'abord une demande, sans payer', 'moroww confirme la disponibilité et le prix par e-mail']
          : ['You send a request first, without paying', 'moroww confirms availability and price by email'],
    })
  } else if (wijze === 'extern' || wijze === 'aanvraag') {
    blokken.push({
      sleutel: 'prijs',
      titel: nl ? 'prijs en betalen' : fr ? 'prix et paiement' : 'price and payment',
      regels: [nl ? 'Bij de eigenaar' : fr ? 'Auprès du propriétaire' : 'With the owner'],
    })
  }

  // Veiligheid: enkel wat gedocumenteerd is.
  const details = pandDetails(w.id)
  if (!details) ontbrekend.push('kamers, bedden en voorzieningen (lib/pandDetails.ts)')
  const veilig = details ? voorzieningenPerGroep(details.voorzieningen).find((g) => g.groep === groepen.veiligheid) : undefined
  const veiligheid = veilig ? veilig.items.map((i) => (nl ? i.nl : fr ? i.fr : i.en)) : []
  if (w.geluidssensor)
    veiligheid.push(nl ? 'Geluidsmeter, zonder camera of opname' : fr ? 'Sonomètre, pas de caméra ni d\'enregistrement' : 'Noise meter, no camera or recording')
  if (veiligheid.length) blokken.push({ sleutel: 'veiligheid', titel: nl ? 'veiligheid' : fr ? 'sécurité' : 'safety', regels: veiligheid.map(hoofdletter) })
  else ontbrekend.push('veiligheid (rookmelder, CO-melder, brandblusser)')

  // Wie verhuurt
  const verhuur: string[] = []
  if (wijze === 'eigen')
    verhuur.push(nl ? 'Verhuurd door de eigenaar, geboekt en betaald via moroww' : fr ? 'Louée par le propriétaire, réservée et payée via moroww' : 'Rented out by the owner, booked and paid through moroww')
  else if (wijze === 'label')
    verhuur.push(nl ? 'Geboekt en betaald via moroww, verblijf verzorgd door de beheerder' : fr ? 'Réservée et payée via moroww, séjour pris en charge par le gestionnaire' : 'Booked and paid through moroww, stay looked after by the manager')
  else if (wijze === 'labelAanvraag')
    verhuur.push(nl ? 'Aangevraagd via moroww, verblijf verzorgd door de beheerder' : fr ? 'Demandée via moroww, séjour pris en charge par le gestionnaire' : 'Requested through moroww, stay looked after by the manager')
  else if (wijze === 'extern' || wijze === 'aanvraag') verhuur.push(nl ? 'Verhuurd door de eigenaar zelf' : fr ? 'Louée directement par le propriétaire' : 'Rented out by the owner directly')
  if (w.vergunningsnummer) verhuur.push(nl ? `Registratienummer ${w.vergunningsnummer}` : fr ? `Numéro d'enregistrement ${w.vergunningsnummer}` : `Registration number ${w.vergunningsnummer}`)
  else ontbrekend.push('registratienummer (Toerisme Vlaanderen of het lokale register)')
  if (viaMoroww) verhuur.push('moroww BV · BE1030.667.956')

  return { blokken, verhuur, ontbrekend }
}

const hoofdletter = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
