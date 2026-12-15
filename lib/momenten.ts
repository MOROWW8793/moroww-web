// Drie momenten per huis (dec 2026): een foto en één zin die vertelt hoe het
// voelt om er te zijn ("Je ontbijt met zicht op de duinen"), in plaats van een
// lijst voorzieningen. Staat een huis hier niet, dan toont de pandpagina de
// drie eerste hoogtepunten als lijst.
//
// `foto` is het pad zoals het in de foto's van het huis staat (lib/woningen.ts),
// of voor labelhuizen de plaats van de foto in `fotos` van lib/labelInhoud.ts
// (0 = eerste foto). Een foto die niet (meer) bij het huis hoort, valt weg.

import type { BilingualText } from '@/lib/woningen'

export interface Moment {
  foto: string
  tekst: BilingualText
}

interface MomentInvoer {
  foto: string | number
  tekst: BilingualText
}

const m = (foto: string | number, nl: string, en: string, fr: string): MomentInvoer => ({ foto, tekst: { nl, en, fr } })

const MOMENTEN: Record<string, MomentInvoer[]> = {
  // Voorbeeld (dec 2026). Zinnen enkel over wat in het huis en de beschrijving staat.
  'nosso-knokke': [
    {
      foto: '/images/woningen/knokke-new/2026-AmelieBauwens-Moroww-V2-67.jpg',
      tekst: { nl: 'Een eigen patio, twee minuten van het strand.', en: 'A private patio, two minutes from the beach.', fr: 'Un patio privé, à deux minutes de la plage.' },
    },
    {
      foto: '/images/woningen/knokke-new/2026-AmelieBauwens-Moroww-V2-21.jpg',
      tekst: { nl: 'De koffie staat klaar als je aankomt.', en: 'Coffee is ready when you arrive.', fr: 'Le café est prêt à votre arrivée.' },
    },
    {
      foto: '/images/woningen/knokke-new/2026-AmelieBauwens-Moroww-V2-29.jpg',
      tekst: { nl: 'Een regendouche na een dag aan zee.', en: 'A rain shower after a day by the sea.', fr: 'Une douche pluie après une journée à la mer.' },
    },
  ],
  // Labelhuizen (dec 2026): zinnen enkel over wat op de foto te zien is of in de
  // beschrijving en hoogtepunten staat. Nummer = plaats in `fotos`.
  'the-lodge': [
    m(9, 'Een terras met zicht op de duinen en de zee.', 'A terrace looking out over the dunes and the sea.', 'Une terrasse avec vue sur les dunes et la mer.'),
    m(2, 'Een bar in zwarte zelliges, voor het aperitief.', 'A bar in black zellige tiles, for the aperitif.', 'Un bar en zelliges noirs, pour l\'apéritif.'),
    m(6, 'Een vrijstaand bad, na een dag op het strand.', 'A freestanding bath after a day on the beach.', 'Une baignoire îlot, après une journée à la plage.'),
  ],
  'le-beaulieu': [
    m(26, 'Een afgesloten tuin op de zon.', 'An enclosed garden in the sun.', 'Un jardin clos exposé au soleil.'),
    m(29, 'Een partijtje petanque voor het eten.', 'A game of pétanque before dinner.', 'Une partie de pétanque avant le repas.'),
    m(5, 'Een lange tafel naast de kachel.', 'A long table by the stove.', 'Une longue table près du poêle.'),
  ],
  'chez-marraine': [
    m(3, 'Een lange tafel voor tien, naast de open keuken.', 'A long table for ten, next to the open kitchen.', 'Une longue table pour dix, à côté de la cuisine ouverte.'),
    m(20, 'Stapelbedden voor de kinderen.', 'Bunk beds for the children.', 'Des lits superposés pour les enfants.'),
    m(22, 'Eén slaapkamer met een bad en een balkon.', 'One bedroom with a bath and a balcony.', 'Une chambre avec une baignoire et un balcon.'),
  ],
  'newstreet10': [
    m(0, 'Een lichte living in Knokke.', 'A bright living room in Knokke.', 'Un séjour lumineux à Knokke.'),
    m(10, 'Een balkon voor de eerste koffie.', 'A balcony for the first coffee.', 'Un balcon pour le premier café.'),
    m(6, 'Een regendouche na een dag aan zee.', 'A rain shower after a day by the sea.', 'Une douche pluie après une journée à la mer.'),
  ],
  'the-millhouse': [
    m(0, 'Je slaapt in een historische molen.', 'You sleep in a historic mill.', 'Vous dormez dans un moulin historique.'),
    m(3, 'Het oude molenwerk is gebleven.', 'The old mill machinery is still there.', 'L\'ancien mécanisme du moulin est resté.'),
    m(23, 'Gemaakt voor twee.', 'Made for two.', 'Fait pour deux.'),
  ],
  'ter-winterbeke': [
    m(0, 'Een hoeve in het open land rond Poperinge.', 'A farmhouse in the open land around Poperinge.', 'Une ferme dans la campagne ouverte autour de Poperinge.'),
    m(8, 'De paarden op het erf zijn je buren.', 'The horses on the farm are your neighbours.', 'Les chevaux de la cour sont vos voisins.'),
    m(20, 'Een grote tuin met een tafel voor iedereen.', 'A large garden with a table for everyone.', 'Un grand jardin avec une table pour tout le monde.'),
  ],
  'het-klaverhof': [
    m(1, 'Een zithoek onder de oude balken, met plaats voor de hele groep.', 'A lounge under the old beams, with room for the whole group.', 'Un coin salon sous les vieilles poutres, avec de la place pour tout le groupe.'),
    m(12, 'Een pooltafel, een voetbaltafel en een dartbord voor na het eten.', 'A pool table, table football and darts for after dinner.', 'Un billard, un baby-foot et un jeu de fléchettes pour après le repas.'),
    m(3, 'Rondom weiland en water.', 'Meadows and water all around.', 'Tout autour, des prairies et de l\'eau.'),
  ],
  'hulstehof': [
    m(6, 'Een privézwembad onder een overkapping.', 'A private pool under a canopy.', 'Une piscine privée sous un auvent.'),
    m(12, 'Een speeltuin in de tuin voor de kinderen.', 'A playground in the garden for the children.', 'Une aire de jeux dans le jardin pour les enfants.'),
    m(15, 'Eén lange tafel voor het hele gezelschap.', 'One long table for the whole party.', 'Une seule longue table pour tout le groupe.'),
  ],
  'de-curiositeit': [
    m(16, 'Je kijkt uit op de gevels van het centrum.', 'You look out on the façades of the town centre.', 'Vous regardez les façades du centre.'),
    m(23, 'Een badkamer in marmerlook, met ligbad.', 'A marble-look bathroom with a bathtub.', 'Une salle de bain aspect marbre, avec baignoire.'),
    m(27, 'Een slaapkamer onder de oude balken.', 'A bedroom under the old beams.', 'Une chambre sous les vieilles poutres.'),
  ],
  'au-porte-bonheur': [
    m(2, 'Een vijver voor het huis, verlicht als het donker wordt.', 'A pond in front of the house, lit after dark.', 'Un étang devant la maison, éclairé à la tombée de la nuit.'),
    m(4, 'Ontbijt met lokale producten.', 'Breakfast with local produce.', 'Petit-déjeuner aux produits locaux.'),
    m(10, 'Kamers met zicht op de velden.', 'Rooms looking out over the fields.', 'Des chambres avec vue sur les champs.'),
  ],
  'bridgerton': [
    m(9, 'Een gedeelde leefruimte onder het dak.', 'A shared living space under the roof.', 'Une pièce de vie partagée sous le toit.'),
    m(0, 'Vijf suites, elk voor twee.', 'Five suites, each for two.', 'Cinq suites, chacune pour deux.'),
    m(18, 'Warme materialen, tot in de badkamer.', 'Warm materials, down to the bathroom.', 'Des matériaux chaleureux, jusque dans la salle de bain.'),
  ],
  'bastide-garriga': [
    m(2, 'Een verwarmd zwembad voor de arcades.', 'A heated pool in front of the arcades.', 'Une piscine chauffée devant les arcades.'),
    m(7, 'Een eigen buitenbar.', 'An outdoor bar of your own.', 'Un bar extérieur rien que pour vous.'),
    m(17, 'Een terras met vrij zicht over het landschap.', 'A terrace with an open view over the landscape.', 'Une terrasse avec vue dégagée sur le paysage.'),
  ],
  'colina-del-mar': [
    m(4, 'Een privéjacuzzi met zicht op zee.', 'A private jacuzzi with a sea view.', 'Un jacuzzi privé avec vue sur la mer.'),
    m(13, 'Avondeten op het terras.', 'Dinner on the terrace.', 'Dîner sur la terrasse.'),
    m(10, 'Een woonkamer die uitkijkt op het water.', 'A living room that looks out on the water.', 'Un salon qui donne sur l\'eau.'),
  ],
  'penthouse-mi-manera': [
    m(0, 'Een terras van 245 m², met de zee aan de horizon.', 'A 245 m² terrace with the sea on the horizon.', 'Une terrasse de 245 m², avec la mer à l\'horizon.'),
    m(18, 'Een loungehoek op het dak.', 'A lounge corner on the roof.', 'Un coin lounge sur le toit.'),
    m(5, 'Een lichte living die opengaat naar het terras.', 'A bright living room that opens onto the terrace.', 'Un séjour lumineux qui s\'ouvre sur la terrasse.'),
  ],
}

export function momentenVan(id: string, fotos: string[]): Moment[] {
  return (MOMENTEN[id] ?? [])
    .map((x) => ({ foto: typeof x.foto === 'number' ? fotos[x.foto] : x.foto, tekst: x.tekst }))
    .filter((x): x is Moment => typeof x.foto === 'string' && fotos.includes(x.foto))
    .slice(0, 3)
}
