// Teksten van de publieke hub (productpagina, voor beheerders, partner worden)
// in drie talen.
import type { Locale } from '@/lib/woningen'
import { eigenaarsPad } from '@/lib/eigenaars/taal'
import { SITE_URL } from '@/lib/hub/adres'
import { hubPad } from '@/lib/hub/taal'

type Paar = [string, string]
type Stap = { titel: string; tekst: string }

export interface HubSiteTekst {
  layout: { titel: string; sjabloon: string; beschrijving: string; dienst: string; soort: string; htmlLang: string }
  schil: { wordLid: string; hoe: string; beheerders: string; partner: string; inloggen: string }
  home: {
    metaTitel: string
    prijs: { bedrag: string; voet: string; regel: [string, string] }
    voor: string; h1: string; lead: string; wordLid: string; hoe: string
    venster: {
      aria: string; groet: string; sub: string; voorbeeld: string
      cijfers: [string, string][]; kolommen: [string, string, string, string]
      huizen: { huis: string; binnen: number; ingepland: number; geregeld: number; volgende: string }[]
      eerstvolgende: string; nietsOpen: string; melding: [string, string]
    }
    hoeH2: string; hoeIntro: string; stappen: Stap[]
    wieH3: string; wieP: string; schemaAria: string; schema: Paar[]
    vragenH2: string; vragenIntro: string
    waaromAlt: string; waaromH2: string; waarom: Paar[]
    merkenH2: string; merkenIntro: string
    merken: Record<string, { wat: string; categorie: string }>
    merkOpen: [string, string, string]
    academyH2: string; academyIntro: string; academy: Paar[]
    lidH2: string; noamAlt: string; mens: string; inbegrepen: string[]; alLid: string; logIn: string
    door: Paar[]
  }
  beheerders: {
    metaTitel: string; metaBeschrijving: string
    voor: string; h1: string; lead: string; knop: string; hoeHub: string; prijsregel: string; heldAlt: string
    krijgtH2: string; aanbod: { titel: string; tekst: string; href: string; voet: string }[]
    afsprakenAlt: string; afsprakenH2: string; afspraken: Paar[]
    kennisH2: string; kennisIntro: string; noamAlt: string; bellen: string; bedankt: string
    velden: { naam: string; bedrijf: string; email: string; telefoon: string; regio: string; aantal: string; aantalOpties: string[]; bericht: string }
  }
  partner: {
    metaTitel: string; metaBeschrijving: string
    voor: string; h1: string; lead: string; merkKnop: string; vakmanKnop: string; collageTitel: string
    soortenH2: string; soortenIntro: string; soorten: Stap[]
    kiezenH2: string; kiezenIntro: string; kiezen: Paar[]
    gangH2: string; stappen: Stap[]
    aanmeldenH2: string; aanmeldenIntro: string; knop: string; bedankt: string
    categorieen: string[]
    velden: { naam: string; bedrijf: string; email: string; categorie: string; regio: string; bericht: string }
  }
}

export function hubSiteTekst(l: Locale): HubSiteTekst {
  const hoe = hubPad(l, '/#hoe')
  const academy = hubPad(l, '/#academy')
  const advisory = `${SITE_URL}${eigenaarsPad('advisory', l)}`
  if (l === 'en') {
    return {
      layout: {
        titel: 'moroww hub · for those who rent out or manage homes', sjabloon: '%s · moroww hub',
        beschrijving: 'moroww hub brings owners, managers and hotels together with the professionals and the software that strengthen their home and raise revenue, and with brands looking for a location for shoots and product experiences. A question between two guests? moroww solves it.',
        dienst: 'Platform for owners, managers and hotels: ask what your home needs and moroww schedules a partner nearby, with follow-up and a photo. With brands, the academy and the members’ letter.',
        soort: 'services for holiday homes', htmlLang: 'en',
      },
      schil: { wordLid: 'Join', hoe: 'How it works', beheerders: 'For managers', partner: 'Become a partner', inloggen: 'Log in' },
      home: {
        metaTitel: 'moroww hub · the right partners around your holiday home',
        prijs: { bedrag: '29.99', voet: 'Per month, per listing, excl. VAT. Discount from 5 listings.', regel: ['From', 'per month per listing, excl. VAT'] },
        voor: 'For owners, managers and hotels', h1: 'The right partners around your holiday home.',
        lead: 'Craftspeople, software and brands that strengthen your home and raise your revenue. If something needs to happen between two guests, you ask in the hub and we solve it.',
        wordLid: 'Join', hoe: 'How it works',
        venster: {
          aria: 'Example of the hub: your homes and what is in progress', groet: 'Good morning, Sofie.', sub: '4 homes in the hub', voorbeeld: 'Example',
          cijfers: [['2', 'In progress'], ['16', 'Done'], ['1h 48', 'From request to done']],
          kolommen: ['Home', 'Received', 'Scheduled', 'Done'],
          huizen: [
            { huis: 'Villa by the dunes, De Panne', binnen: 0, ingepland: 1, geregeld: 4, volgende: 'tomorrow 9:30' },
            { huis: 'Farmhouse in the Meetjesland', binnen: 1, ingepland: 0, geregeld: 2, volgende: 'today 16:00' },
            { huis: 'Apartment on the seafront, Nieuwpoort', binnen: 0, ingepland: 0, geregeld: 7, volgende: '' },
            { huis: 'Loft in Ghent', binnen: 0, ingepland: 0, geregeld: 3, volgende: '' },
          ],
          eerstvolgende: 'Next', nietsOpen: 'Nothing open',
          melding: ['Scheduled.', 'A partner 3.1 km away comes today at 13:00 for the extra cleaning.'],
        },
        hoeH2: 'You ask, we arrange.', hoeIntro: 'One point of contact for everything your home needs between two stays.',
        stappen: [
          { titel: 'You ask', tekst: 'In the hub, or simply by WhatsApp or phone. What needs to happen, in which home, and by when.' },
          { titel: 'We schedule', tekst: 'The hub finds the partner who can get to the home soonest. You see who is coming, and when.' },
          { titel: 'It is done', tekst: 'We follow up until it is finished. You see the result with a photo and tell us how it went.' },
        ],
        wieH3: 'Who gets your request?',
        wieP: 'The hub first asks whoever already works for you. If they cannot, the request goes to a partner nearby, and then to the rest of the network. If we find nobody, you hear that within 2 hours, in time to act yourself.',
        schemaAria: 'The order in which partners receive your request',
        schema: [['Your own partner', 'Whoever already works for you today'], ['A moroww partner', 'Close to the home, chosen by us'], ['The network', 'Whoever is available in the region'], ['Within 2 hours', 'An answer, even if nobody is available']],
        vragenH2: 'What you can ask.', vragenIntro: 'Not listed? Ask anyway. moroww looks for who can do it.',
        waaromAlt: 'Towel and MORO products in a bathroom of a moroww home', waaromH2: 'Why owners join.',
        waarom: [
          ['The whole network, in one place', 'Craftspeople, software and brands around your home. Everything followed up in the same place, without five numbers in your phone.'],
          ['Your own people first', 'Whoever works for you today keeps working for you. The network steps in when someone is not available.'],
          ['Partners that make your home stronger', 'Chosen by moroww, for what strengthens your home and raises your revenue. First tested in the homes of the collection.'],
          ['The label included', 'If your home meets the moroww standard, it receives the label at no extra cost.'],
        ],
        merkenH2: 'Brands and software, with a benefit.',
        merkenIntro: 'Put their products in your home and you get a discount. Brands looking for a location for a shoot or product experience are put in touch with the right owners. As a member you see the craftspeople in the hub.',
        merken: {
          'MORO Essentials': { wat: 'bathroom products, Belgian brand', categorie: 'In the home' },
          Nuki: { wat: 'smart locks · moroww is a certified Nuki Pro Partner and installs them itself', categorie: 'Smart devices' },
        },
        merkOpen: ['Your brand or tool?', 'If it suits the homes of moroww, we would love to hear it.', 'Become a partner'],
        academyH2: 'The academy.',
        academyIntro: 'Small sessions in a moroww home, for owners, hosts and the teams of managers. And once a month the members’ letter with what is changing. Members sign up through the hub.',
        academy: [
          ['The first ten seconds', 'Scent, light and warmth on arrival, and what that does to your reviews.'],
          ['Your figures', 'What a night really costs you, and how to set prices that add up.'],
          ['Reviews', 'Why guests give five stars, and why they do not.'],
          ['The rules', 'What is changing, and what it means for your home. With moroww advisory.'],
        ],
        lidH2: 'One membership, the whole network around your home.', noamAlt: 'Noam, founder of moroww',
        mens: 'You talk to moroww, not to a help desk. Questions about the hub? Call or message Noam:',
        inbegrepen: ['Craftspeople and experts nearby, with follow-up', 'Software partners for your rental', 'Brands in your home, with a discount', 'Shoots and product experiences from brands', 'The academy and the members’ letter', 'The moroww label, if your home meets the standard'],
        alLid: 'Already a member?', logIn: 'Log in',
        door: [['Do you manage homes for others?', 'The hub for managers: one point of contact for your whole portfolio.'], ['A craftsperson, software partner or brand?', 'Become a partner of the hub and get into the homes of moroww.']],
      },
      beheerders: {
        metaTitel: 'For managers',
        metaBeschrijving: 'moroww hub for managers of holiday homes: one point of contact for the partners around your whole portfolio, and the academy for your team.',
        voor: 'For managers', h1: 'You manage the homes. We bring the rest together.',
        lead: 'In the hub you ask what your homes need, and moroww arranges it with the partners we use ourselves. Plus the academy for your team. One point of contact, for your whole portfolio.',
        knop: 'Request an introduction', hoeHub: 'How the hub works', prijsregel: 'Discount from 5 listings', heldAlt: 'A guest walks into the living room of a moroww home',
        krijgtH2: 'Three things, one point of contact.',
        aanbod: [
          { titel: 'Ask moroww', tekst: 'An extra cleaning, the windows or a repair in one of your homes? Ask in the hub. moroww schedules the partner, follows up and shows the result with a photo.', href: hoe, voet: 'How it works' },
          { titel: 'The academy', tekst: 'Small sessions in a moroww home, for those who do the turnovers and those who welcome the guests. About the first ten seconds, figures and reviews.', href: academy, voet: 'About the academy' },
          { titel: 'moroww advisory', tekst: 'A concrete question, such as a permit for a new address or your own booking site? Then you get a plan: what, who, when and what it costs.', href: advisory, voet: 'To advisory' },
        ],
        afsprakenAlt: 'Interior of a moroww home', afsprakenH2: 'Clear, per home.',
        afspraken: [
          ['One point of contact', 'A dedicated line for your office, for every home in your portfolio.'],
          ['You remain the manager', 'A booking through the collection comes to you. Your owners remain your owners.'],
          ['Your portfolio in one go', 'We put your homes in the hub for you, from Hostaway, Guesty or a list.'],
          ['One overview', 'Per home you see what is in progress, what is waiting and what is done.'],
        ],
        kennisH2: 'A half-hour conversation.', kennisIntro: 'We look at your portfolio and what the hub can do for you and your team.',
        noamAlt: 'Noam, founder of moroww', bellen: 'Prefer to call right away?', bedankt: 'Thank you. We will call you to agree on a time.',
        velden: { naam: 'Name', bedrijf: 'Company', email: 'Email', telefoon: 'Phone', regio: 'Region', aantal: 'Number of homes under management', aantalOpties: ['1 to 5', '6 to 15', '16 to 40', 'More than 40'], bericht: 'What do you want to start with?' },
      },
      partner: {
        metaTitel: 'Become a partner', metaBeschrijving: 'A brand, a craftsperson or a tool that suits moroww? Become a partner of moroww hub.',
        voor: 'Become a partner', h1: 'Few partners, deliberately chosen.',
        lead: 'A brand, a craftsperson or a tool that suits what guests feel in a moroww home? Tell us what you do, in which region, and what benefit you give members.',
        merkKnop: 'Register your brand', vakmanKnop: 'Craftsperson or software', collageTitel: 'MORO Essentials in a moroww home. Photo: Amelie Bauwens',
        soortenH2: 'Three kinds of partners.', soortenIntro: 'What you do determines how you enter the hub.',
        soorten: [
          { titel: 'Brands', tekst: 'Guests use your product during their stay, in the bathroom, the kitchen or at the front door. Owners who place your product get a discount with you, which brings you into more homes. moroww places it.' },
          { titel: 'Craftspeople', tekst: 'When an owner asks for something in your region, you receive the job with the home, the time and what needs to happen. You do the work, we keep the owner informed.' },
          { titel: 'Software', tekst: 'Tools for those who rent out themselves: calendar, prices, guest messages. With a benefit for the members of the hub.' },
        ],
        kiezenH2: 'Four questions, for every partner.', kiezenIntro: 'We take on few, so that every partner matters to the members.',
        kiezen: [
          ['It suits the label', 'What a partner does should be noticed by a guest in a moroww home. Or precisely not noticed.'],
          ['We use it ourselves', 'A partner first works in the homes of the collection, before entering the hub.'],
          ['A benefit for members', 'Every partner gives members of the hub something others do not get.'],
          ['One point of contact', 'Members know who to call, and get a quick answer.'],
        ],
        gangH2: 'From introduction to inside the homes.',
        stappen: [
          { titel: 'Introduction', tekst: 'We look at whether your offer suits the label and test it in the homes of the collection.' },
          { titel: 'Benefit for members', tekst: 'A discount or an extra for the members of the hub.' },
          { titel: 'In the hub', tekst: 'A partner profile for the members, and the badge for your own site.' },
          { titel: 'At work', tekst: 'A brand gets into the members’ homes. A craftsperson receives jobs through moroww.' },
        ],
        aanmeldenH2: 'Tell us what you do.',
        aanmeldenIntro: 'For craftspeople and software. A brand is better off registering through the separate page: there you immediately create an account for your profile.',
        knop: 'Send', bedankt: 'Thank you. We will be in touch soon.',
        categorieen: ['Tools and software', 'In the home', 'Smart devices', 'Craftspeople', 'Something else'],
        velden: { naam: 'Name', bedrijf: 'Company', email: 'Email', categorie: 'What do you do', regio: 'Region', bericht: 'What do you do, and what benefit do you give members?' },
      },
    }
  }
  if (l === 'fr') {
    return {
      layout: {
        titel: 'moroww hub · pour ceux qui louent ou gèrent des maisons', sjabloon: '%s · moroww hub',
        beschrijving: 'moroww hub réunit propriétaires, gestionnaires et hôtels avec les professionnels et les logiciels qui renforcent leur maison et augmentent les revenus, et avec des marques qui cherchent un lieu pour des shootings et des expériences produit. Une demande entre deux voyageurs ? moroww s’en occupe.',
        dienst: 'Plateforme pour propriétaires, gestionnaires et hôtels : demandez ce dont votre maison a besoin et moroww planifie un partenaire à proximité, avec suivi et photo. Avec des marques, l’academy et la lettre aux membres.',
        soort: 'services pour maisons de vacances', htmlLang: 'fr-BE',
      },
      schil: { wordLid: 'Devenir membre', hoe: 'Comment ça marche', beheerders: 'Pour les gestionnaires', partner: 'Devenir partenaire', inloggen: 'Se connecter' },
      home: {
        metaTitel: 'moroww hub · les bons partenaires autour de votre maison de vacances',
        prijs: { bedrag: '29,99', voet: 'Par mois, par annonce, hors TVA. Réduction à partir de 5 annonces.', regel: ['À partir de', 'par mois et par annonce, hors TVA'] },
        voor: 'Pour les propriétaires, les gestionnaires et les hôtels', h1: 'Les bons partenaires autour de votre maison de vacances.',
        lead: 'Des artisans, des logiciels et des marques qui renforcent votre maison et augmentent vos revenus. Si quelque chose doit se faire entre deux voyageurs, vous le demandez dans le hub et nous nous en occupons.',
        wordLid: 'Devenir membre', hoe: 'Comment ça marche',
        venster: {
          aria: 'Exemple du hub : vos maisons et ce qui est en cours', groet: 'Bonjour, Sofie.', sub: '4 maisons dans le hub', voorbeeld: 'Exemple',
          cijfers: [['2', 'En cours'], ['16', 'Réglé'], ['1 h 48', 'De la demande au résultat']],
          kolommen: ['Maison', 'Reçu', 'Planifié', 'Réglé'],
          huizen: [
            { huis: 'Villa près des dunes, La Panne', binnen: 0, ingepland: 1, geregeld: 4, volgende: 'demain 9 h 30' },
            { huis: 'Ferme dans le Meetjesland', binnen: 1, ingepland: 0, geregeld: 2, volgende: 'aujourd’hui 16 h' },
            { huis: 'Appartement sur la digue, Nieuport', binnen: 0, ingepland: 0, geregeld: 7, volgende: '' },
            { huis: 'Loft à Gand', binnen: 0, ingepland: 0, geregeld: 3, volgende: '' },
          ],
          eerstvolgende: 'Prochain', nietsOpen: 'Rien en cours',
          melding: ['Planifié.', 'Un partenaire à 3,1 km vient aujourd’hui à 13 h pour le nettoyage supplémentaire.'],
        },
        hoeH2: 'Vous demandez, nous réglons.', hoeIntro: 'Un seul interlocuteur pour tout ce dont votre maison a besoin entre deux séjours.',
        stappen: [
          { titel: 'Vous demandez', tekst: 'Dans le hub, ou simplement par WhatsApp ou par téléphone. Ce qui doit être fait, dans quelle maison, et pour quand.' },
          { titel: 'Nous planifions', tekst: 'Le hub cherche le partenaire qui peut être le plus vite à la maison. Vous voyez qui vient, et quand.' },
          { titel: 'C’est réglé', tekst: 'Nous assurons le suivi jusqu’à ce que ce soit terminé. Vous voyez le résultat en photo et vous dites comment cela s’est passé.' },
        ],
        wieH3: 'Qui reçoit votre demande ?',
        wieP: 'Le hub la propose d’abord à celui qui travaille déjà pour vous. S’il ne peut pas, la demande va à un partenaire à proximité, puis au reste du réseau. Si nous ne trouvons personne, vous le savez dans les 2 heures, à temps pour agir vous-même.',
        schemaAria: 'L’ordre dans lequel les partenaires reçoivent votre demande',
        schema: [['Votre propre partenaire', 'Celui qui travaille déjà pour vous aujourd’hui'], ['Un partenaire de moroww', 'Près de la maison, choisi par nous'], ['Le réseau', 'Celui qui est disponible dans la région'], ['Dans les 2 heures', 'Une réponse, même si personne n’est disponible']],
        vragenH2: 'Ce que vous pouvez demander.', vragenIntro: 'Ce n’est pas dans la liste ? Demandez quand même. moroww cherche qui peut le faire.',
        waaromAlt: 'Serviette et produits MORO dans une salle de bain d’une maison moroww', waaromH2: 'Pourquoi les propriétaires deviennent membres.',
        waarom: [
          ['Tout le réseau, en un seul endroit', 'Des artisans, des logiciels et des marques autour de votre maison. Tout est suivi au même endroit, sans cinq numéros dans votre téléphone.'],
          ['Vos propres contacts d’abord', 'Celui qui travaille pour vous aujourd’hui continue de travailler pour vous. Le réseau prend le relais quand quelqu’un n’est pas disponible.'],
          ['Des partenaires qui renforcent votre maison', 'Choisis par moroww, pour ce qui renforce votre maison et augmente vos revenus. D’abord testés dans les maisons de la collection.'],
          ['Le label en plus', 'Si votre maison répond au standard moroww, elle reçoit le label sans surcoût.'],
        ],
        merkenH2: 'Des marques et des logiciels, avec un avantage.',
        merkenIntro: 'Placez leurs produits dans votre maison et vous bénéficiez d’une réduction. Les marques qui cherchent un lieu pour un shooting ou une expérience produit sont mises en contact avec les bons propriétaires. En tant que membre, vous voyez les artisans dans le hub.',
        merken: {
          'MORO Essentials': { wat: 'produits de salle de bain, marque belge', categorie: 'Dans la maison' },
          Nuki: { wat: 'serrures connectées · moroww est Nuki Pro Partner certifié et les installe lui-même', categorie: 'Appareils connectés' },
        },
        merkOpen: ['Votre marque ou votre outil ?', 'S’il convient aux maisons de moroww, nous serons ravis de l’apprendre.', 'Devenir partenaire'],
        academyH2: 'L’academy.',
        academyIntro: 'De petites sessions dans une maison moroww, pour les propriétaires, les hôtes et les équipes des gestionnaires. Et une fois par mois, la lettre aux membres avec ce qui change. Les membres s’inscrivent via le hub.',
        academy: [
          ['Les dix premières secondes', 'Parfum, lumière et chaleur à l’arrivée, et ce que cela fait à vos avis.'],
          ['Vos chiffres', 'Ce qu’une nuit vous coûte vraiment, et comment fixer des prix qui tiennent la route.'],
          ['Les avis', 'Pourquoi les voyageurs donnent cinq étoiles, et pourquoi pas.'],
          ['Les règles', 'Ce qui change, et ce que cela signifie pour votre maison. Avec moroww advisory.'],
        ],
        lidH2: 'Une seule adhésion, tout le réseau autour de votre maison.', noamAlt: 'Noam, fondateur de moroww',
        mens: 'Vous parlez à moroww, pas à un guichet. Des questions sur le hub ? Appelez Noam ou envoyez-lui un message :',
        inbegrepen: ['Des artisans et des experts à proximité, avec suivi', 'Des partenaires logiciels pour votre location', 'Des marques dans votre maison, avec réduction', 'Shootings et expériences produit de marques', 'L’academy et la lettre aux membres', 'Le label moroww, si votre maison atteint le standard'],
        alLid: 'Déjà membre ?', logIn: 'Connectez-vous',
        door: [['Vous gérez des maisons pour d’autres ?', 'Le hub pour les gestionnaires : un seul interlocuteur pour tout votre portefeuille.'], ['Artisan, partenaire logiciel ou marque ?', 'Devenez partenaire du hub et entrez dans les maisons de moroww.']],
      },
      beheerders: {
        metaTitel: 'Pour les gestionnaires',
        metaBeschrijving: 'moroww hub pour les gestionnaires de maisons de vacances : un seul interlocuteur pour les partenaires autour de tout votre portefeuille, et l’academy pour votre équipe.',
        voor: 'Pour les gestionnaires', h1: 'Vous gérez les maisons. Nous réunissons le reste.',
        lead: 'Dans le hub, vous demandez ce dont vos maisons ont besoin, et moroww le règle avec les partenaires que nous utilisons nous-mêmes. Plus l’academy pour votre équipe. Un seul interlocuteur, pour tout votre portefeuille.',
        knop: 'Demander une prise de contact', hoeHub: 'Comment fonctionne le hub', prijsregel: 'Réduction à partir de 5 annonces', heldAlt: 'Un voyageur entre dans le séjour d’une maison moroww',
        krijgtH2: 'Trois choses, un seul interlocuteur.',
        aanbod: [
          { titel: 'Demandez à moroww', tekst: 'Un nettoyage supplémentaire, les vitres ou une réparation dans l’une de vos maisons ? Demandez-le dans le hub. moroww planifie le partenaire, assure le suivi et montre le résultat en photo.', href: hoe, voet: 'Comment ça marche' },
          { titel: 'L’academy', tekst: 'De petites sessions dans une maison moroww, pour ceux qui font les changements et ceux qui accueillent les voyageurs. Sur les dix premières secondes, les chiffres et les avis.', href: academy, voet: 'À propos de l’academy' },
          { titel: 'moroww advisory', tekst: 'Une question concrète, comme une autorisation pour une nouvelle adresse ou un site de réservation propre ? Vous recevez alors un plan : quoi, qui, quand et à quel coût.', href: advisory, voet: 'Vers advisory' },
        ],
        afsprakenAlt: 'Intérieur d’une maison moroww', afsprakenH2: 'Clair, maison par maison.',
        afspraken: [
          ['Un seul interlocuteur', 'Une ligne dédiée à votre bureau, pour chaque maison de votre portefeuille.'],
          ['Vous restez le gestionnaire', 'Une réservation via la collection vous revient. Vos propriétaires restent vos propriétaires.'],
          ['Votre portefeuille en une fois', 'Nous mettons vos maisons dans le hub pour vous, depuis Hostaway, Guesty ou une liste.'],
          ['Une seule vue d’ensemble', 'Par maison, vous voyez ce qui est en cours, ce qui attend et ce qui est réglé.'],
        ],
        kennisH2: 'Un entretien d’une demi-heure.', kennisIntro: 'Nous regardons votre portefeuille et ce que le hub peut faire pour vous et votre équipe.',
        noamAlt: 'Noam, fondateur de moroww', bellen: 'Vous préférez appeler tout de suite ?', bedankt: 'Merci. Nous vous appelons pour convenir d’un moment.',
        velden: { naam: 'Nom', bedrijf: 'Entreprise', email: 'E-mail', telefoon: 'Téléphone', regio: 'Région', aantal: 'Nombre de maisons en gestion', aantalOpties: ['1 à 5', '6 à 15', '16 à 40', 'Plus de 40'], bericht: 'Par quoi voulez-vous commencer ?' },
      },
      partner: {
        metaTitel: 'Devenir partenaire', metaBeschrijving: 'Une marque, un artisan ou un outil qui convient à moroww ? Devenez partenaire de moroww hub.',
        voor: 'Devenir partenaire', h1: 'Peu de partenaires, choisis avec soin.',
        lead: 'Une marque, un artisan ou un outil qui convient à ce que les voyageurs ressentent dans une maison moroww ? Dites-nous ce que vous faites, dans quelle région, et quel avantage vous offrez aux membres.',
        merkKnop: 'Inscrire votre marque', vakmanKnop: 'Artisan ou logiciel', collageTitel: 'MORO Essentials dans une maison moroww. Photo : Amelie Bauwens',
        soortenH2: 'Trois types de partenaires.', soortenIntro: 'Ce que vous faites détermine comment vous entrez dans le hub.',
        soorten: [
          { titel: 'Marques', tekst: 'Les voyageurs utilisent votre produit pendant leur séjour, dans la salle de bain, la cuisine ou à la porte d’entrée. Les propriétaires qui placent votre produit bénéficient d’une réduction chez vous, ce qui vous fait entrer dans plus de maisons. moroww le place.' },
          { titel: 'Artisans', tekst: 'Quand un propriétaire demande quelque chose dans votre région, vous recevez la mission avec la maison, le moment et ce qui doit être fait. Vous faites le travail, nous tenons le propriétaire informé.' },
          { titel: 'Logiciels', tekst: 'Des outils pour ceux qui louent eux-mêmes : calendrier, prix, messages aux voyageurs. Avec un avantage pour les membres du hub.' },
        ],
        kiezenH2: 'Quatre questions, pour chaque partenaire.', kiezenIntro: 'Nous en acceptons peu, pour que chaque partenaire compte pour les membres.',
        kiezen: [
          ['Il convient au label', 'Ce que fait un partenaire, un voyageur doit le remarquer dans une maison moroww. Ou justement ne pas le remarquer.'],
          ['Nous l’utilisons nous-mêmes', 'Un partenaire travaille d’abord dans les maisons de la collection, avant d’entrer dans le hub.'],
          ['Un avantage pour les membres', 'Chaque partenaire offre aux membres du hub quelque chose que les autres n’obtiennent pas.'],
          ['Un seul interlocuteur', 'Les membres savent qui appeler, et reçoivent vite une réponse.'],
        ],
        gangH2: 'De la prise de contact aux maisons.',
        stappen: [
          { titel: 'Prise de contact', tekst: 'Nous regardons si votre offre convient au label et la testons dans les maisons de la collection.' },
          { titel: 'Avantage pour les membres', tekst: 'Une réduction ou un extra pour les membres du hub.' },
          { titel: 'Dans le hub', tekst: 'Un profil partenaire pour les membres, et le badge pour votre propre site.' },
          { titel: 'Au travail', tekst: 'Une marque entre dans les maisons des membres. Un artisan reçoit des missions via moroww.' },
        ],
        aanmeldenH2: 'Dites-nous ce que vous faites.',
        aanmeldenIntro: 'Pour les artisans et les logiciels. Une marque s’inscrit de préférence via la page séparée : vous y créez tout de suite un compte pour votre fiche.',
        knop: 'Envoyer', bedankt: 'Merci. Nous vous contactons rapidement.',
        categorieen: ['Outils et logiciels', 'Dans la maison', 'Appareils connectés', 'Artisans', 'Autre chose'],
        velden: { naam: 'Nom', bedrijf: 'Entreprise', email: 'E-mail', categorie: 'Que faites-vous', regio: 'Région', bericht: 'Que faites-vous, et quel avantage offrez-vous aux membres ?' },
      },
    }
  }
  return {
    layout: {
      titel: 'moroww hub · voor wie huizen verhuurt of beheert', sjabloon: '%s · moroww hub',
      beschrijving: 'moroww hub brengt eigenaars, beheerders en hotels samen met de professionals en de software die hun huis versterken en de opbrengst verhogen, en met merken die een locatie zoeken voor shoots en productbeleving. Een vraag tussen twee gasten? moroww lost het op.',
      dienst: 'Platform voor eigenaars, beheerders en hotels met het moroww-label: vraag wat je huis nodig heeft en moroww plant een partner in de buurt in, met opvolging en foto. Met merken, de academy en de ledenbrief.',
      soort: 'diensten voor vakantiewoningen', htmlLang: 'nl-BE',
    },
    schil: { wordLid: 'Word lid', hoe: 'Zo werkt het', beheerders: 'Voor beheerders', partner: 'Partner worden', inloggen: 'Inloggen' },
    home: {
      metaTitel: 'moroww hub · de juiste partners rond je vakantiewoning',
      prijs: { bedrag: '29,99', voet: 'Per maand, per listing, excl. btw. Korting vanaf 5 listings.', regel: ['Vanaf', 'per maand per listing, excl. btw'] },
      voor: 'Voor eigenaars, beheerders en hotels', h1: 'De juiste partners rond je vakantiewoning.',
      lead: 'Vakmensen, software en merken die je huis versterken en je opbrengst verhogen. Moet er tussen twee gasten iets gebeuren, dan vraag je het in de hub en lossen wij het op.',
      wordLid: 'Word lid', hoe: 'Zo werkt het',
      venster: {
        aria: 'Voorbeeld van de hub: je huizen en wat er loopt', groet: 'Goeiemorgen, Sofie.', sub: '4 huizen in de hub', voorbeeld: 'Voorbeeld',
        cijfers: [['2', 'Lopen nu'], ['16', 'Geregeld'], ['1u 48', 'Van vraag tot geregeld']],
        kolommen: ['Huis', 'Binnen', 'Ingepland', 'Geregeld'],
        huizen: [
          { huis: 'Villa aan de duinen, De Panne', binnen: 0, ingepland: 1, geregeld: 4, volgende: 'morgen 9u30' },
          { huis: 'Hoeve in het Meetjesland', binnen: 1, ingepland: 0, geregeld: 2, volgende: 'vandaag 16u' },
          { huis: 'Appartement op de dijk, Nieuwpoort', binnen: 0, ingepland: 0, geregeld: 7, volgende: '' },
          { huis: 'Loft in Gent', binnen: 0, ingepland: 0, geregeld: 3, volgende: '' },
        ],
        eerstvolgende: 'Eerstvolgende', nietsOpen: 'Niets open',
        melding: ['Ingepland.', 'Een partner op 3,1 km komt vandaag om 13u voor de extra schoonmaak.'],
      },
      hoeH2: 'Jij vraagt, wij regelen.', hoeIntro: 'Eén aanspreekpunt voor alles wat je huis tussen twee verblijven nodig heeft.',
      stappen: [
        { titel: 'Je vraagt', tekst: 'In de hub, of gewoon via WhatsApp of telefoon. Wat moet er gebeuren, in welk huis, en tegen wanneer.' },
        { titel: 'Wij plannen in', tekst: 'De hub zoekt de partner die het snelst bij het huis kan. Je ziet wie er komt, en wanneer.' },
        { titel: 'Het is geregeld', tekst: 'We volgen op tot het klaar is. Je ziet het resultaat met een foto en zegt hoe het ging.' },
      ],
      wieH3: 'Wie krijgt je vraag?',
      wieP: 'De hub vraagt het eerst aan wie al voor jou werkt. Kan die niet, dan gaat de vraag naar een partner in de buurt, en daarna naar de rest van het netwerk. Vinden we niemand, dan hoor je dat binnen de 2 uur, op tijd om zelf nog te schakelen.',
      schemaAria: 'De volgorde waarin partners je vraag krijgen',
      schema: [['Je eigen partner', 'Wie vandaag al voor je werkt'], ['Een partner van moroww', 'Dicht bij het huis, gekozen door ons'], ['Het netwerk', 'Wie in de regio kan'], ['Binnen 2 uur', 'Een antwoord, ook als niemand kan']],
      vragenH2: 'Wat je kan vragen.', vragenIntro: 'Staat het er niet bij? Vraag het toch. moroww zoekt wie het kan.',
      waaromAlt: 'Handdoek en MORO-producten in een badkamer van een moroww-huis', waaromH2: 'Waarom eigenaars lid worden.',
      waarom: [
        ['Het hele netwerk, op één plek', 'Vakmensen, software en merken rond je huis. Alles op dezelfde plek opgevolgd, zonder vijf nummers in je telefoon.'],
        ['Je eigen mensen eerst', 'Wie vandaag voor je werkt, blijft voor je werken. Het netwerk vangt op als iemand niet kan.'],
        ['Partners die je huis sterker maken', 'Gekozen door moroww, voor wat je huis versterkt en je opbrengst verhoogt. Eerst getest in de huizen van de collectie.'],
        ['Het label erbij', 'Voldoet je huis aan de moroww-standaard, dan krijgt het het label zonder meerkost.'],
      ],
      merkenH2: 'Merken en software, met een voordeel.',
      merkenIntro: 'Zet je hun producten in je huis, dan krijg je korting. Merken die een locatie zoeken voor een shoot of productbeleving, brengen we in contact met de juiste eigenaars. De vakmensen zie je als lid in de hub.',
      merken: {},
      merkOpen: ['Jouw merk of tool?', 'Past het bij de huizen van moroww, dan horen we het graag.', 'Word partner'],
      academyH2: 'De academy.',
      academyIntro: 'Kleine sessies in een moroww-huis, voor eigenaars, hosts en de teams van beheerders. En één keer per maand de ledenbrief met wat er verandert. Leden schrijven zich in via de hub.',
      academy: [],
      lidH2: 'Eén lidmaatschap, het hele netwerk rond je huis.', noamAlt: 'Noam, oprichter van moroww',
      mens: 'Je praat met moroww, niet met een loket. Vragen over de hub? Bel of stuur Noam een bericht:',
      inbegrepen: ['Vakmensen en experts in de buurt, met opvolging', 'Softwarepartners voor je verhuur', 'Merken in je huis, met korting', 'Shoots en productbeleving van merken', 'De academy en de ledenbrief', 'Het moroww-label, als je huis de standaard haalt'],
      alLid: 'Al lid?', logIn: 'Log in',
      door: [['Beheer je huizen voor anderen?', 'De hub voor beheerders: één aanspreekpunt voor je hele portefeuille.'], ['Een vakman, softwarepartner of merk?', 'Word partner van de hub en kom in de huizen van moroww.']],
    },
    beheerders: {
      metaTitel: 'Voor beheerders',
      metaBeschrijving: 'moroww hub voor beheerders van vakantiewoningen: één aanspreekpunt voor de partners rond je hele portefeuille, en de academy voor je team.',
      voor: 'Voor beheerders', h1: 'Jij beheert de huizen. Wij brengen de rest samen.',
      lead: 'In de hub vraag je wat je huizen nodig hebben, en moroww regelt het met de partners die we zelf gebruiken. Plus de academy voor je team. Eén aanspreekpunt, voor je hele portefeuille.',
      knop: 'Vraag een kennismaking', hoeHub: 'Zo werkt de hub', prijsregel: 'Korting vanaf 5 listings', heldAlt: 'Een gast komt binnen in de living van een moroww-huis',
      krijgtH2: 'Drie dingen, één aanspreekpunt.',
      aanbod: [
        { titel: 'Vraag het moroww', tekst: 'Een extra schoonmaak, de ramen of een herstelling in een van je huizen? Vraag het in de hub. moroww plant de partner in, volgt op en toont het resultaat met een foto.', href: hoe, voet: 'Zo werkt het' },
        { titel: 'De academy', tekst: 'Kleine sessies in een moroww-huis, voor wie de wissels doet en wie de gasten ontvangt. Over de eerste tien seconden, cijfers en reviews.', href: academy, voet: 'Over de academy' },
        { titel: 'moroww advisory', tekst: 'Een concrete vraag, zoals een vergunning voor een nieuw adres of een eigen boekingssite? Dan krijg je een plan: wat, wie, wanneer en wat het kost.', href: advisory, voet: 'Naar advisory' },
      ],
      afsprakenAlt: 'Interieur van een moroww-huis', afsprakenH2: 'Helder, per huis.',
      afspraken: [
        ['Eén aanspreekpunt', 'Een vaste lijn voor jouw kantoor, voor elk huis in je portefeuille.'],
        ['Jij blijft de beheerder', 'De boeking via de collectie komt bij jou. Je eigenaars blijven jouw eigenaars.'],
        ['Je portefeuille in één keer', 'Wij zetten je huizen voor je in de hub, uit Hostaway, Guesty of een lijst.'],
        ['Eén overzicht', 'Per huis zie je wat loopt, wat wacht en wat geregeld is.'],
      ],
      kennisH2: 'Een gesprek van een half uur.', kennisIntro: 'We bekijken je portefeuille en wat de hub voor jou en je team kan doen.',
      noamAlt: 'Noam, oprichter van moroww', bellen: 'Liever meteen bellen?', bedankt: 'Bedankt. We bellen je om een moment af te spreken.',
      velden: { naam: 'Naam', bedrijf: 'Bedrijf', email: 'E-mail', telefoon: 'Telefoon', regio: 'Regio', aantal: 'Aantal huizen in beheer', aantalOpties: ['1 tot 5', '6 tot 15', '16 tot 40', 'Meer dan 40'], bericht: 'Waar wil je mee starten?' },
    },
    partner: {
      metaTitel: 'Partner worden', metaBeschrijving: 'Een merk, een vakman of een tool die past bij moroww? Word partner van moroww hub.',
      voor: 'Partner worden', h1: 'Weinig partners, bewust gekozen.',
      lead: 'Een merk, een vakman of een tool die past bij wat gasten in een moroww-huis voelen? Vertel ons wat je doet, in welke regio, en welk voordeel je leden geeft.',
      merkKnop: 'Meld je merk aan', vakmanKnop: 'Vakman of software', collageTitel: 'MORO Essentials in een moroww-huis. Foto: Amelie Bauwens',
      soortenH2: 'Drie soorten partners.', soortenIntro: 'Wat je doet, bepaalt hoe je in de hub komt.',
      soorten: [
        { titel: 'Merken', tekst: 'Gasten gebruiken je product tijdens hun verblijf, in de badkamer, de keuken of aan de voordeur. Eigenaars die je product plaatsen krijgen korting bij jou, zo kom je in meer huizen. moroww plaatst het.' },
        { titel: 'Vakmensen', tekst: 'Vraagt een eigenaar iets in jouw regio, dan krijg je de opdracht met het huis, het moment en wat er moet gebeuren. Jij doet het werk, wij houden de eigenaar op de hoogte.' },
        { titel: 'Software', tekst: 'Tools voor wie zelf verhuurt: kalender, prijzen, gastberichten. Met een voordeel voor de leden van de hub.' },
      ],
      kiezenH2: 'Vier vragen, voor elke partner.', kiezenIntro: 'We nemen er weinig op, zodat elke partner er voor de leden toe doet.',
      kiezen: [],
      gangH2: 'Van kennismaking tot in de huizen.',
      stappen: [
        { titel: 'Kennismaking', tekst: 'We bekijken of je aanbod past bij het label en testen het in de huizen van de collectie.' },
        { titel: 'Voordeel voor leden', tekst: 'Een korting of een extra voor de leden van de hub.' },
        { titel: 'In de hub', tekst: 'Een partnerprofiel voor de leden, en de badge voor je eigen site.' },
        { titel: 'Aan het werk', tekst: 'Een merk komt in de huizen van de leden. Een vakman krijgt opdrachten via moroww.' },
      ],
      aanmeldenH2: 'Vertel ons wat je doet.',
      aanmeldenIntro: 'Voor vakmensen en software. Een merk meldt zich beter aan via de aparte pagina: daar maak je meteen een account voor je fiche.',
      knop: 'Verstuur', bedankt: 'Bedankt. We nemen snel contact met je op.',
      categorieen: [],
      velden: { naam: 'Naam', bedrijf: 'Bedrijf', email: 'E-mail', categorie: 'Wat doe je', regio: 'Regio', bericht: 'Wat doe je, en welk voordeel geef je leden?' },
    },
  }
}
