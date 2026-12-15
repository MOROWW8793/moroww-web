// Boekingsvoorwaarden voor labelhuizen die gasten via moroww boeken en betalen
// (dec 2026). Los van de algemene voorwaarden in lib/voorwaarden.ts: die gelden
// voor de eigen collectie (onder meer kosteloos annuleren tot 30 dagen).
//
// ONTWERP. Eén ding moet nog vastliggen voor dit live mag: artikel 1 (wie
// verkoopt wat aan wie), na het advies van de boekhouder over btw en wie het
// geld int. Laat het geheel nalezen door een jurist.
//
// Gasten aanvaarden een specifieke versie. Bij elke inhoudelijke wijziging de
// versie ophogen: ze wordt per boeking bewaard.

import type { Voorwaarden } from '@/lib/voorwaarden'

export const BOEKINGSVOORWAARDEN_VERSIE = 'L-0.2'

export interface Annulering {
  regels: string[]
  /** Eén zin voor de pandpagina. */
  kort: string
}

/** Maakt leesbare regels van de annuleringstrappen die live uit Hostaway komen
 *  (hostawayAnnulering in lib/hostaway.ts). Geen trappen = niet terugbetaalbaar. */
export function annuleringTekst(trappen: { procent: number; dagen: number }[], taal: 'nl' | 'en' | 'fr'): Annulering {
  const nl = taal === 'nl'
  const fr = taal === 'fr'
  if (trappen.length === 0) {
    const zin = nl ? 'Deze boeking is niet terugbetaalbaar.' : fr ? 'Cette réservation n\'est pas remboursable.' : 'This booking is non-refundable.'
    return { regels: [zin], kort: zin }
  }
  const terug = (p: number) => (p === 100 ? (nl ? 'volledige terugbetaling' : fr ? 'remboursement intégral' : 'full refund') : nl ? `${p}% terugbetaling` : fr ? `remboursement de ${p} %` : `${p}% refund`)
  const regels = trappen.map((t) =>
    nl ? `Annuleren tot ${t.dagen} dagen voor aankomst: ${terug(t.procent)}.` : fr ? `Annulation jusqu'à ${t.dagen} jours avant l'arrivée : ${terug(t.procent)}.` : `Cancel up to ${t.dagen} days before arrival: ${terug(t.procent)}.`,
  )
  regels.push(nl ? 'Later annuleren of niet komen opdagen: geen terugbetaling.' : fr ? 'Annulation plus tardive ou non-présentation : pas de remboursement.' : 'Later cancellation or no-show: no refund.')
  const kort = trappen
    .map((t, i) => {
      if (i === 0 && t.procent === 100) return nl ? `Kosteloos annuleren tot ${t.dagen} dagen voor aankomst` : fr ? `Annulation gratuite jusqu'à ${t.dagen} jours avant l'arrivée` : `Free cancellation up to ${t.dagen} days before arrival`
      return nl ? `${t.procent}% terug tot ${t.dagen} dagen` : fr ? `${t.procent} % remboursés jusqu'à ${t.dagen} jours` : `${t.procent}% refunded up to ${t.dagen} days`
    })
    .join(', ')
  return { regels, kort: `${kort}.` }
}

const nl: Voorwaarden = {
  titel: 'Boekingsvoorwaarden via moroww',
  intro: [
    'Van toepassing op een verblijf in een huis met het moroww-label dat je rechtstreeks via www.moroww.com boekt en betaalt.',
    `Versie ${BOEKINGSVOORWAARDEN_VERSIE} — december 2026.`,
  ],
  delen: [
    {
      titel: 'Deel A — Wie is wie',
      artikelen: [
        {
          titel: 'Artikel 1. Partijen',
          leden: [
            [
              '"moroww": moroww BV, Neerstraat 10, 8790 Waregem, België, ondernemingsnummer BE1030.667.956.',
              '"Beheerder": de partij die het huis namens de eigenaar verhuurt en het verblijf uitvoert: aankomst, schoonmaak, contact tijdens het verblijf.',
              '"Gast": de persoon die het verblijf boekt, en wie met hem verblijft.',
            ],
            '1.2 moroww biedt het verblijf aan op www.moroww.com, neemt de boeking aan en int de betaling. De beheerder voert het verblijf uit.',
          ],
        },
      ],
    },
    {
      titel: 'Deel B — Boeken en betalen',
      artikelen: [
        {
          titel: 'Artikel 2. De boeking',
          leden: [
            '2.1 Je boeking staat vast zodra je betaling geslaagd is en je de bevestiging per mail ontvangt.',
            '2.2 De prijs die je bij het afrekenen ziet, is de volledige prijs: verblijf, schoonmaak en toeristenbelasting zoals vermeld. Er komen geen servicekosten bij.',
            '2.3 Werd het huis net voor je betaling door iemand anders geboekt, dan betalen we je volledige bedrag automatisch terug en laten we je dat per mail weten.',
          ],
        },
        {
          titel: 'Artikel 3. Betaling',
          leden: [
            '3.1 Je betaalt het volledige bedrag bij het boeken, via Stripe. Je kaartgegevens gaan rechtstreeks naar Stripe; moroww ziet ze niet.',
          ],
        },
      ],
    },
    {
      titel: 'Deel C — Annuleren',
      artikelen: [
        {
          titel: 'Artikel 4. Annuleren door de gast',
          leden: ['4.1 De annuleringsregeling verschilt per huis. Je ziet ze op de pagina van het huis en bij het afrekenen, voor je betaalt. De regeling die je daar aanvaardt, maakt deel uit van je boeking.', '4.2 Annuleren doe je per mail naar info@moroww.com. De datum van je mail telt.', '4.3 Een terugbetaling staat binnen 10 werkdagen op je rekening.'],
        },
        {
          titel: 'Artikel 5. Annuleren door moroww of de beheerder',
          leden: [
            '5.1 Kan het verblijf niet doorgaan door een oorzaak bij moroww, de beheerder of de eigenaar, dan krijg je het volledige bedrag terug. We helpen je graag aan een gelijkwaardig huis in de collectie.',
            '5.2 Het herroepingsrecht voor overeenkomsten op afstand geldt niet voor accommodatie op een specifieke datum, conform artikel VI.53, 12° van het Wetboek van economisch recht en artikel 16(l) van Richtlijn 2011/83/EU.',
          ],
        },
      ],
    },
    {
      titel: 'Deel D — Het verblijf',
      artikelen: [
        {
          titel: 'Artikel 6. Tijdens je verblijf',
          leden: [
            '6.1 Aankomst- en vertrektijden, het maximum aantal gasten en de huisregels staan op de pagina van het huis en in de berichten van de beheerder. Ze maken deel uit van je boeking.',
            '6.2 Je behandelt het huis met zorg. Schade die je of je medegasten veroorzaken, kan de beheerder je aanrekenen.',
            '6.3 Is er iets niet in orde bij aankomst, meld het dan meteen aan de beheerder of aan info@moroww.com, zodat het opgelost kan worden.',
          ],
        },
        {
          titel: 'Artikel 7. Aansprakelijkheid',
          leden: [
            '7.1 moroww is aansprakelijk voor de juiste afhandeling van je boeking en betaling. Voor de uitvoering van het verblijf is de beheerder aansprakelijk.',
          ],
        },
      ],
    },
    {
      titel: 'Deel E — Slotbepalingen',
      artikelen: [
        {
          titel: 'Artikel 8. Privacy',
          leden: ['8.1 moroww geeft je naam, e-mail en telefoon door aan de beheerder, enkel om je verblijf uit te voeren. Meer in ons privacybeleid op www.moroww.com/privacy.'],
        },
        {
          titel: 'Artikel 9. Klachten en geschillen',
          leden: [
            '9.1 Klachten stuur je naar info@moroww.com. We antwoorden binnen 14 dagen.',
            '9.2 Consumenten kunnen ook terecht bij de Consumentenombudsdienst (www.consumentenombudsdienst.be).',
            '9.3 Op deze voorwaarden is Belgisch recht van toepassing. Geschillen behoren tot de bevoegdheid van de rechtbanken van West-Vlaanderen, afdeling Kortrijk, tenzij dwingend recht een andere rechter aanwijst.',
          ],
        },
      ],
    },
  ],
  voet: ['Vragen over deze voorwaarden? Mail naar info@moroww.com.'],
}

const en: Voorwaarden = {
  titel: 'Booking terms through moroww',
  intro: [
    'These apply to a stay in a home with the moroww label that you book and pay for directly on www.moroww.com.',
    `Version ${BOEKINGSVOORWAARDEN_VERSIE} — December 2026.`,
  ],
  delen: [
    {
      titel: 'Part A — Who is who',
      artikelen: [
        {
          titel: 'Article 1. Parties',
          leden: [
            [
              '"moroww": moroww BV, Neerstraat 10, 8790 Waregem, Belgium, company number BE1030.667.956.',
              '"Manager": the party that rents out the home on behalf of the owner and runs the stay: arrival, cleaning, contact during the stay.',
              '"Guest": the person who books the stay, and those staying with them.',
            ],
            '1.2 moroww offers the stay on www.moroww.com, takes the booking and collects the payment. The manager runs the stay.',
          ],
        },
      ],
    },
    {
      titel: 'Part B — Booking and payment',
      artikelen: [
        {
          titel: 'Article 2. The booking',
          leden: [
            '2.1 Your booking is confirmed once your payment has succeeded and you receive the confirmation by email.',
            '2.2 The price you see at checkout is the full price: stay, cleaning and tourist tax as stated. No service fees are added.',
            '2.3 If the home was booked by someone else just before your payment, we refund the full amount automatically and let you know by email.',
          ],
        },
        {
          titel: 'Article 3. Payment',
          leden: ['3.1 You pay the full amount when booking, through Stripe. Your card details go straight to Stripe; moroww does not see them.'],
        },
      ],
    },
    {
      titel: 'Part C — Cancellation',
      artikelen: [
        {
          titel: 'Article 4. Cancellation by the guest',
          leden: ['4.1 The cancellation policy differs per home. You see it on the page of the home and at checkout, before you pay. The policy you accept there is part of your booking.', '4.2 To cancel, email info@moroww.com. The date of your email counts.', '4.3 A refund reaches your account within 10 working days.'],
        },
        {
          titel: 'Article 5. Cancellation by moroww or the manager',
          leden: [
            '5.1 If the stay cannot go ahead for a reason on the side of moroww, the manager or the owner, you receive the full amount back. We are happy to help you find a comparable home in the collection.',
            '5.2 The right of withdrawal for distance contracts does not apply to accommodation on a specific date, in accordance with Article VI.53, 12° of the Belgian Code of Economic Law and Article 16(l) of Directive 2011/83/EU.',
          ],
        },
      ],
    },
    {
      titel: 'Part D — The stay',
      artikelen: [
        {
          titel: 'Article 6. During your stay',
          leden: [
            '6.1 Arrival and departure times, the maximum number of guests and the house rules are on the page of the home and in the manager’s messages. They are part of your booking.',
            '6.2 Treat the home with care. The manager may charge you for damage caused by you or your fellow guests.',
            '6.3 If something is not right on arrival, report it straight away to the manager or to info@moroww.com so it can be fixed.',
          ],
        },
        {
          titel: 'Article 7. Liability',
          leden: ['7.1 moroww is liable for handling your booking and payment correctly. The manager is liable for running the stay.'],
        },
      ],
    },
    {
      titel: 'Part E — Final provisions',
      artikelen: [
        {
          titel: 'Article 8. Privacy',
          leden: ['8.1 moroww shares your name, email and phone number with the manager, only to run your stay. More in our privacy policy at www.moroww.com/privacy.'],
        },
        {
          titel: 'Article 9. Complaints and disputes',
          leden: [
            '9.1 Send complaints to info@moroww.com. We reply within 14 days.',
            '9.2 Consumers can also contact the Belgian Consumer Mediation Service (www.consumentenombudsdienst.be).',
            '9.3 Belgian law applies. Disputes fall under the courts of West Flanders, Kortrijk division, unless mandatory law designates another court.',
          ],
        },
      ],
    },
  ],
  voet: ['Questions about these terms? Email info@moroww.com.'],
}

const fr: Voorwaarden = {
  titel: 'Conditions de réservation via moroww',
  intro: [
    'Elles s’appliquent à un séjour dans une maison portant le label moroww que vous réservez et payez directement sur www.moroww.com.',
    `Version ${BOEKINGSVOORWAARDEN_VERSIE} — décembre 2026.`,
  ],
  delen: [
    {
      titel: 'Partie A — Qui est qui',
      artikelen: [
        {
          titel: 'Article 1. Parties',
          leden: [
            [
              '« moroww » : moroww BV, Neerstraat 10, 8790 Waregem, Belgique, numéro d’entreprise BE1030.667.956.',
              '« Gestionnaire » : la partie qui loue la maison pour le compte du propriétaire et prend en charge le séjour : arrivée, nettoyage, contact pendant le séjour.',
              '« Voyageur » : la personne qui réserve le séjour, et celles qui séjournent avec elle.',
            ],
            '1.2 moroww propose le séjour sur www.moroww.com, enregistre la réservation et encaisse le paiement. Le gestionnaire prend en charge le séjour.',
          ],
        },
      ],
    },
    {
      titel: 'Partie B — Réservation et paiement',
      artikelen: [
        {
          titel: 'Article 2. La réservation',
          leden: [
            '2.1 Votre réservation est confirmée dès que votre paiement a abouti et que vous recevez la confirmation par e-mail.',
            '2.2 Le prix que vous voyez au moment de payer est le prix complet : séjour, nettoyage et taxe de séjour tels qu’indiqués. Aucuns frais de service ne s’y ajoutent.',
            '2.3 Si la maison a été réservée par quelqu’un d’autre juste avant votre paiement, nous remboursons automatiquement la totalité du montant et vous en informons par e-mail.',
          ],
        },
        {
          titel: 'Article 3. Paiement',
          leden: ['3.1 Vous payez la totalité du montant lors de la réservation, via Stripe. Les données de votre carte vont directement chez Stripe ; moroww ne les voit pas.'],
        },
      ],
    },
    {
      titel: 'Partie C — Annulation',
      artikelen: [
        {
          titel: 'Article 4. Annulation par le voyageur',
          leden: ['4.1 La politique d’annulation diffère selon la maison. Vous la voyez sur la page de la maison et au moment de payer, avant le paiement. La politique que vous y acceptez fait partie de votre réservation.', '4.2 Pour annuler, écrivez à info@moroww.com. La date de votre e-mail fait foi.', '4.3 Un remboursement arrive sur votre compte dans les 10 jours ouvrables.'],
        },
        {
          titel: 'Article 5. Annulation par moroww ou par le gestionnaire',
          leden: [
            '5.1 Si le séjour ne peut pas avoir lieu pour une raison imputable à moroww, au gestionnaire ou au propriétaire, vous récupérez la totalité du montant. Nous vous aidons volontiers à trouver une maison comparable dans la collection.',
            '5.2 Le droit de rétractation applicable aux contrats à distance ne s’applique pas à l’hébergement à une date déterminée, conformément à l’article VI.53, 12° du Code de droit économique belge et à l’article 16, l) de la directive 2011/83/UE.',
          ],
        },
      ],
    },
    {
      titel: 'Partie D — Le séjour',
      artikelen: [
        {
          titel: 'Article 6. Pendant votre séjour',
          leden: [
            '6.1 Les heures d’arrivée et de départ, le nombre maximal de voyageurs et le règlement de la maison figurent sur la page de la maison et dans les messages du gestionnaire. Ils font partie de votre réservation.',
            '6.2 Prenez soin de la maison. Le gestionnaire peut vous facturer les dommages causés par vous ou par les personnes qui vous accompagnent.',
            '6.3 Si quelque chose ne va pas à l’arrivée, signalez-le immédiatement au gestionnaire ou à info@moroww.com afin que cela puisse être résolu.',
          ],
        },
        {
          titel: 'Article 7. Responsabilité',
          leden: ['7.1 moroww répond du traitement correct de votre réservation et de votre paiement. Le gestionnaire répond du déroulement du séjour.'],
        },
      ],
    },
    {
      titel: 'Partie E — Dispositions finales',
      artikelen: [
        {
          titel: 'Article 8. Vie privée',
          leden: ['8.1 moroww partage votre nom, votre e-mail et votre numéro de téléphone avec le gestionnaire, uniquement pour le déroulement de votre séjour. Plus d’informations dans notre politique de confidentialité sur www.moroww.com/privacy.'],
        },
        {
          titel: 'Article 9. Réclamations et litiges',
          leden: [
            '9.1 Envoyez vos réclamations à info@moroww.com. Nous répondons dans les 14 jours.',
            '9.2 Les consommateurs peuvent également s’adresser au Service de Médiation pour le Consommateur (www.consumentenombudsdienst.be).',
            '9.3 Le droit belge est applicable. Les litiges relèvent des tribunaux de Flandre occidentale, division de Courtrai, sauf si le droit impératif désigne un autre tribunal.',
          ],
        },
      ],
    },
  ],
  voet: ['Des questions sur ces conditions ? Écrivez à info@moroww.com.'],
}

export const boekingsvoorwaarden: Record<'nl' | 'en' | 'fr', Voorwaarden> = { nl, en, fr }
