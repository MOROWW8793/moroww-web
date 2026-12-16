// Teksten van moroww advisory in drie talen (dec 2026).
import type { Locale } from '@/lib/woningen'
import { eigenaarsPad, hubAdres } from '@/lib/eigenaars/taal'

type Item = { titel: string; tekst?: string; href?: string }
type Stap = { titel: string; wanneer?: string; tekst: string }

export interface AdvisoryTekst {
  layout: { titel: string; sjabloon: string; beschrijving: string; dienst: string; soort: string; cta: string; ogLocale: string; htmlLang: string }
  home: {
    nr: string; titel: [string, string]; lead: string; knop: string; linkHoe: string
    fotoAlts: [string, string, string]
    plan: { kop: [string, string]; vraag: string; stappen: [string, string][]; voet: string }
    werkwijzeNr: string; werkwijzeTitel: string; werkwijze: Stap[]
    vragenNr: string; vragenTitel: string; vragenTekst: string; vragen: Item[]
    krijgNr: string; krijgTitel: string; belofte: Item[]
    noamAlt: string; noamRol: string; wieNr: string; wieTitel: string; wieTekst: string
    faqNr: string; faqTitel: string; faq: [string, string][]
    slotTitel: string; slotHub: string
  }
  website: {
    metaTitel: string; metaBeschrijving: string
    nr: string; titel: [string, string]; lead: string; knop: string; linkHoe: string
    fotoAlts: [string, string]; voorbeeldAria: string
    voorbeeld: { domein: string; label: string; huis: string; velden: string; boek: string }
    inbegrepenNr: string; inbegrepenTitel: string; inbegrepen: Item[]
    waaromNr: string; waaromTitel: string; waarom: Item[]
    stappenNr: string; stappenTitel: string; stappen: Stap[]
    toolsNr: string; toolsTitel: string; toolsTekst: string; toolsLink: string
    aanvraagNr: string; aanvraagTitel: string
    velden: { naam: string; email: string; adres: string; kanalen: string; kanalenOpties: string[]; bericht: string }
  }
  contact: {
    metaTitel: string; metaBeschrijving: string
    nr: string; titel: string; tekst: string
    velden: { naam: string; email: string; telefoon: string; adres: string; onderwerp: string; onderwerpOpties: string[]; bericht: string }
  }
}

export function advisoryTekst(l: Locale): AdvisoryTekst {
  const website = eigenaarsPad('advisoryWebsite', l)
  const contact = eigenaarsPad('advisoryContact', l)
  const beheerders = hubAdres(l, '/property-managers')
  if (l === 'en') {
    return {
      layout: {
        titel: 'moroww advisory · every question, a plan', sjabloon: '%s · moroww advisory',
        beschrijving: 'moroww advisory helps anyone who wants to rent out a holiday home or is stuck: permit, start-up, prices, photos or texts. A plan on paper per question.',
        dienst: 'Tailored advice for owners of a holiday home in Belgium: permit and rules, start-up, prices, photos, texts and your own booking website. A plan on paper per question: what, who, when and what it costs.',
        soort: 'advice for holiday rentals', cta: 'Tell us your question', ogLocale: 'en_US', htmlLang: 'en',
      },
      home: {
        nr: 'tailored help for those starting out or stuck', titel: ['every question,', 'a plan.'],
        lead: 'Tell us what is going on. You get a plan on paper: what needs to happen, who does it, when, and what it costs.',
        knop: 'tell us your question', linkHoe: 'how it works',
        fotoAlts: ['Roof terrace with a sea view at a moroww home', 'Living space of a moroww home, with someone opening the curtains', 'Bathroom with a stone washbasin in a moroww home'],
        plan: {
          kop: ['the plan', 'example'], vraag: 'may I rent out my house by the sea as a holiday home?',
          stappen: [['check the rules for your address', 'this week'], ['registration with the competent authority', ''], ['have a fire safety certificate drawn up', ''], ['adjust the insurance for rental', '']],
          voet: 'Per step: who does it (you, a partner or we), a date, and what it costs. In advance.',
        },
        werkwijzeNr: 'how we work', werkwijzeTitel: 'from question to plan.',
        werkwijze: [
          { titel: 'your question', wanneer: 'now', tekst: 'Tell us what is going on. In a few sentences, or with the documents you already have.' },
          { titel: 'the conversation', wanneer: 'within two working days', tekst: 'A short conversation. Where needed we come by and look at what is already there.' },
          { titel: 'the plan', wanneer: 'on paper', tekst: 'What needs to happen, who does it, when, and what it costs. In advance.' },
          { titel: 'carrying it out', wanneer: 'you or we', tekst: 'You carry out the plan yourself, with a partner, or we arrange it.' },
        ],
        vragenNr: 'what owners come with', vragenTitel: 'a few examples.',
        vragenTekst: 'Is your question not listed? Tell us. If we cannot help, we say so right away, and who can.',
        vragen: [
          { titel: 'is short-term rental allowed here?', tekst: 'Permit, registration, fire safety, the rules of your municipality. We find out what applies to your address and what comes first.' },
          { titel: 'the house is there. how do I start?', tekst: 'Furnishing, insurance, the first listings, cleaning and linen. We list what is still missing and in which order.' },
          { titel: 'I want direct bookings.', tekst: 'Your own booking website for your home, in your name, without platform commission.', href: website },
          { titel: 'the figures do not add up.', tekst: 'What a night really costs you, how to set prices and what your home can earn. We review your prices and say what can be better.' },
          { titel: 'my listing does not stand out.', tekst: 'Photos that show how the home really feels, and texts that tell guests in a few sentences why they want to be here.' },
          { titel: 'I manage homes for others.', tekst: 'For managers there is moroww hub: craftspeople and the academy for all your homes. With a concrete question you are welcome here too.', href: beheerders },
          { titel: 'something else.', tekst: 'Is your question not listed? Tell us. If we cannot help, we say so right away, and who can.', href: contact },
        ],
        krijgNr: 'what you get', krijgTitel: 'a plan you can act on.',
        belofte: [
          { titel: 'one plan, in black and white', tekst: 'No advice that gets stuck in a conversation. You get it on paper: what, who, when, what it costs.' },
          { titel: 'you choose who does it', tekst: 'You carry out the plan yourself, with a partner, or we arrange it. You decide per step.' },
          { titel: 'honest when it cannot be done', tekst: 'Is your home not allowed to be rented out, or is something not worth the money? Then we say so.' },
          { titel: 'the right people', tekst: 'Where we are not the best ourselves, we bring you to who is: the same partners who work in the homes of the collection.' },
        ],
        noamAlt: 'at the table in a moroww home', noamRol: 'co-founder of moroww',
        wieNr: 'who you talk to', wieTitel: 'no call centre. a conversation.',
        wieTekst: 'Your question reaches Noam. He looks at it with you, finds out what is needed and brings you to the right people.',
        faqNr: 'often asked', faqTitel: 'briefly answered.',
        faq: [
          ['Do I have to rent out with moroww afterwards?', 'No. A plan from moroww advisory stands on its own. Afterwards you rent out the way you want.'],
          ['What does a plan cost?', 'That depends on your question. After the first conversation you know in advance what the plan costs, and the plan states per step what carrying it out costs.'],
          ['How soon do I have a plan?', 'We agree on that in the first conversation, depending on what needs to be looked into.'],
          ['Do you come by?', 'If that is needed for your question, yes. For some questions the documents and a conversation are enough.'],
        ],
        slotTitel: 'stuck somewhere? tell us.', slotHub: 'to moroww hub',
      },
      website: {
        metaTitel: 'your own booking site', metaBeschrijving: 'Your own booking website for your holiday home. Guests book directly with you, without platform commission.',
        nr: 'your own booking site', titel: ['your own booking website.', 'in your name.'],
        lead: 'For owners who rent out themselves. We build a website for your home where guests book directly, without platform commission.',
        knop: 'request a website', linkHoe: 'how it works',
        fotoAlts: ['Living room of a holiday home', 'Living room with a view of the North Sea'], voorbeeldAria: 'Example of your own booking website',
        voorbeeld: { domein: 'yourhome.be', label: 'example', huis: 'your home', velden: 'arrival · departure · guests', boek: 'book' },
        inbegrepenNr: 'included', inbegrepenTitel: 'ready to book.',
        inbegrepen: [
          { titel: 'a site with your home, photos and the surroundings' },
          { titel: 'availability and prices, linked to your calendar' },
          { titel: 'direct booking and payment' },
          { titel: 'your own domain name' },
          { titel: 'findable in Google, in Dutch and English' },
        ],
        waaromNr: 'why direct', waaromTitel: 'your guests, your terms.',
        waarom: [
          { titel: 'no commission per booking', tekst: 'Whoever books through your own site pays no platform. What the guest pays comes to you.' },
          { titel: 'you know your guest', tekst: 'Name and email are yours. Whoever returns books directly the next time.' },
          { titel: 'your rules', tekst: 'Cancellation, deposit, house rules: you decide, not the platform.' },
          { titel: 'alongside the platforms', tekst: 'Airbnb and Booking.com simply keep running. One calendar keeps everything in sync.' },
        ],
        stappenNr: 'how it works', stappenTitel: 'from conversation to first booking.',
        stappen: [
          { titel: 'a conversation', tekst: 'About your home, your guests and how you rent out today.' },
          { titel: 'photos and text', tekst: 'No good photos yet? Then we bring you to a photographer who works to the moroww standard.' },
          { titel: 'we build', tekst: 'Your site, linked to your calendar and your prices. You approve before it goes online.' },
          { titel: 'online', tekst: 'On your own domain name, findable in Google. Your first guests book directly.' },
        ],
        toolsNr: 'the tools behind it', toolsTitel: 'calendar, prices, guest messages', toolsTekst: 'Through the tools of our partners in moroww hub.', toolsLink: 'to moroww hub →',
        aanvraagNr: 'request', aanvraagTitel: 'tell us about your home.',
        velden: { naam: 'name', email: 'email', adres: 'where is your home', kanalen: 'where do you rent out today', kanalenOpties: ['Airbnb or Booking.com', 'own site', 'not yet'], bericht: 'anything we should know' },
      },
      contact: {
        metaTitel: 'tell us your question', metaBeschrijving: 'Tell us what you are running into with your holiday home: permit, start-up, prices or your own booking site. A short conversation within two working days.',
        nr: 'your question', titel: 'tell us what you are running into.',
        tekst: 'In a few sentences, or with the documents you already have. A short conversation within two working days.',
        velden: {
          naam: 'name', email: 'email', telefoon: 'phone', adres: 'address of the home (if it concerns a home)', onderwerp: 'what is it about',
          onderwerpOpties: ['permit and rules', 'start-up of the home', 'your own booking website', 'figures and prices', 'full management', 'something else'], bericht: 'your question',
        },
      },
    }
  }
  if (l === 'fr') {
    return {
      layout: {
        titel: 'moroww advisory · à chaque question, un plan', sjabloon: '%s · moroww advisory',
        beschrijving: 'moroww advisory aide ceux qui veulent louer une maison de vacances ou sont bloqués : autorisation, lancement, prix, photos ou textes. Un plan écrit par question.',
        dienst: 'Conseil sur mesure pour les propriétaires d’une maison de vacances en Belgique : autorisation et règles, lancement, prix, photos, textes et site de réservation propre. Un plan écrit par question : quoi, qui, quand et à quel coût.',
        soort: 'conseil en location de vacances', cta: 'Posez votre question', ogLocale: 'fr_BE', htmlLang: 'fr-BE',
      },
      home: {
        nr: 'une aide sur mesure pour ceux qui démarrent ou sont bloqués', titel: ['à chaque question,', 'un plan.'],
        lead: 'Dites-nous ce qui se passe. Vous recevez un plan écrit : ce qui doit être fait, qui le fait, quand, et ce que cela coûte.',
        knop: 'posez-nous votre question', linkHoe: 'comment cela fonctionne',
        fotoAlts: ['Toit-terrasse avec vue sur la mer dans une maison moroww', 'Pièce de vie d’une maison moroww, quelqu’un ouvre les rideaux', 'Salle de bain avec lavabo en pierre dans une maison moroww'],
        plan: {
          kop: ['le plan', 'exemple'], vraag: 'puis-je louer ma maison en bord de mer comme maison de vacances ?',
          stappen: [['vérifier les règles pour votre adresse', 'cette semaine'], ['enregistrement auprès de l’autorité compétente', ''], ['faire établir l’attestation de sécurité incendie', ''], ['adapter l’assurance à la location', '']],
          voet: 'Par étape : qui le fait (vous, un partenaire ou nous), une date, et ce que cela coûte. À l’avance.',
        },
        werkwijzeNr: 'notre méthode', werkwijzeTitel: 'de la question au plan.',
        werkwijze: [
          { titel: 'votre question', wanneer: 'maintenant', tekst: 'Dites-nous ce qui se passe. En quelques phrases, ou avec les documents que vous avez déjà.' },
          { titel: 'l’entretien', wanneer: 'dans les deux jours ouvrables', tekst: 'Un bref entretien. Si nécessaire, nous passons et regardons ce qui existe déjà.' },
          { titel: 'le plan', wanneer: 'par écrit', tekst: 'Ce qui doit être fait, qui le fait, quand, et ce que cela coûte. À l’avance.' },
          { titel: 'l’exécution', wanneer: 'vous ou nous', tekst: 'Vous exécutez le plan vous-même, avec un partenaire, ou nous nous en chargeons.' },
        ],
        vragenNr: 'ce avec quoi les propriétaires viennent', vragenTitel: 'quelques exemples.',
        vragenTekst: 'Votre question n’y figure pas ? Posez-la-nous. Si nous ne pouvons pas aider, nous le disons tout de suite, et qui le peut.',
        vragen: [
          { titel: 'la location de courte durée est-elle permise ici ?', tekst: 'Autorisation, enregistrement, sécurité incendie, les règles de votre commune. Nous cherchons ce qui s’applique à votre adresse et ce qui doit venir en premier.' },
          { titel: 'la maison est là. comment je démarre ?', tekst: 'Aménagement, assurance, les premières annonces, nettoyage et linge. Nous listons ce qui manque encore et dans quel ordre.' },
          { titel: 'je veux des réservations directes.', tekst: 'Votre propre site de réservation pour votre maison, à votre nom, sans commission de plateforme.', href: website },
          { titel: 'les chiffres ne collent pas.', tekst: 'Ce qu’une nuit vous coûte vraiment, comment fixer vos prix et ce que votre maison peut rapporter. Nous revoyons vos prix et disons ce qui peut être mieux.' },
          { titel: 'mon annonce ne se démarque pas.', tekst: 'Des photos qui montrent ce que l’on ressent vraiment dans la maison, et des textes qui disent aux voyageurs en quelques phrases pourquoi ils veulent être ici.' },
          { titel: 'je gère des maisons pour d’autres.', tekst: 'Pour les gestionnaires, il y a moroww hub : des artisans et l’academy pour toutes vos maisons. Avec une question concrète, vous êtes aussi le bienvenu ici.', href: beheerders },
          { titel: 'autre chose.', tekst: 'Votre question n’y figure pas ? Posez-la-nous. Si nous ne pouvons pas aider, nous le disons tout de suite, et qui le peut.', href: contact },
        ],
        krijgNr: 'ce que vous recevez', krijgTitel: 'un plan dont vous pouvez faire quelque chose.',
        belofte: [
          { titel: 'un seul plan, noir sur blanc', tekst: 'Pas de conseil qui reste suspendu à une conversation. Vous le recevez par écrit : quoi, qui, quand, à quel coût.' },
          { titel: 'vous choisissez qui le fait', tekst: 'Vous exécutez le plan vous-même, avec un partenaire, ou nous nous en chargeons. Vous décidez à chaque étape.' },
          { titel: 'honnêtes quand ce n’est pas possible', tekst: 'Votre maison ne peut pas être louée, ou quelque chose ne vaut pas la dépense ? Alors nous le disons.' },
          { titel: 'les bonnes personnes', tekst: 'Là où nous ne sommes pas les meilleurs nous-mêmes, nous vous amenons à ceux qui le sont : les mêmes partenaires qui travaillent dans les maisons de la collection.' },
        ],
        noamAlt: 'à table dans une maison moroww', noamRol: 'cofondateur de moroww',
        wieNr: 'avec qui vous parlez', wieTitel: 'pas de centre d’appels. une conversation.',
        wieTekst: 'Votre question arrive chez Noam. Il la regarde avec vous, cherche ce qu’il faut et vous amène aux bonnes personnes.',
        faqNr: 'souvent demandé', faqTitel: 'réponses brèves.',
        faq: [
          ['Dois-je ensuite louer avec moroww ?', 'Non. Un plan de moroww advisory se suffit à lui-même. Vous louez ensuite comme vous le souhaitez.'],
          ['Combien coûte un plan ?', 'Cela dépend de votre question. Après le premier entretien, vous savez à l’avance ce que coûte le plan, et le plan indique pour chaque étape ce que coûte l’exécution.'],
          ['En combien de temps ai-je un plan ?', 'Nous en convenons lors du premier entretien, selon ce qu’il faut vérifier.'],
          ['Passez-vous sur place ?', 'Si c’est nécessaire pour votre question, oui. Pour certaines questions, les documents et un entretien suffisent.'],
        ],
        slotTitel: 'bloqué quelque part ? dites-le-nous.', slotHub: 'vers moroww hub',
      },
      website: {
        metaTitel: 'votre propre site de réservation', metaBeschrijving: 'Votre propre site de réservation pour votre maison de vacances. Les voyageurs réservent directement chez vous, sans commission de plateforme.',
        nr: 'votre propre site de réservation', titel: ['votre propre site de réservation.', 'à votre nom.'],
        lead: 'Pour les propriétaires qui louent eux-mêmes. Nous construisons pour votre maison un site où les voyageurs réservent directement, sans commission de plateforme.',
        knop: 'demander un site', linkHoe: 'comment cela fonctionne',
        fotoAlts: ['Séjour d’une maison de vacances', 'Salon avec vue sur la mer du Nord'], voorbeeldAria: 'Exemple d’un site de réservation propre',
        voorbeeld: { domein: 'votremaison.be', label: 'exemple', huis: 'votre maison', velden: 'arrivée · départ · voyageurs', boek: 'réserver' },
        inbegrepenNr: 'inclus', inbegrepenTitel: 'prêt à réserver.',
        inbegrepen: [
          { titel: 'un site avec votre maison, des photos et les environs' },
          { titel: 'disponibilités et prix, reliés à votre calendrier' },
          { titel: 'réservation et paiement en direct' },
          { titel: 'votre propre nom de domaine' },
          { titel: 'visible dans Google, en néerlandais et en anglais' },
        ],
        waaromNr: 'pourquoi en direct', waaromTitel: 'vos voyageurs, vos conditions.',
        waarom: [
          { titel: 'pas de commission par réservation', tekst: 'Celui qui réserve via votre propre site ne paie pas de plateforme. Ce que le voyageur paie vous revient.' },
          { titel: 'vous connaissez votre voyageur', tekst: 'Le nom et l’e-mail sont à vous. Celui qui revient réserve directement la fois suivante.' },
          { titel: 'vos règles', tekst: 'Annulation, caution, règlement de la maison : c’est vous qui décidez, pas la plateforme.' },
          { titel: 'à côté des plateformes', tekst: 'Airbnb et Booking.com continuent simplement de tourner. Un seul calendrier garde tout à jour.' },
        ],
        stappenNr: 'comment cela fonctionne', stappenTitel: 'de l’entretien à la première réservation.',
        stappen: [
          { titel: 'un entretien', tekst: 'Sur votre maison, vos voyageurs et la façon dont vous louez aujourd’hui.' },
          { titel: 'photos et texte', tekst: 'Pas encore de bonnes photos ? Nous vous amenons à un photographe qui travaille selon le standard moroww.' },
          { titel: 'nous construisons', tekst: 'Votre site, relié à votre calendrier et à vos prix. Vous validez avant la mise en ligne.' },
          { titel: 'en ligne', tekst: 'Sur votre propre nom de domaine, visible dans Google. Vos premiers voyageurs réservent en direct.' },
        ],
        toolsNr: 'les outils derrière', toolsTitel: 'calendrier, prix, messages aux voyageurs', toolsTekst: 'Grâce aux outils de nos partenaires dans moroww hub.', toolsLink: 'vers moroww hub →',
        aanvraagNr: 'demande', aanvraagTitel: 'parlez-nous de votre maison.',
        velden: { naam: 'nom', email: 'e-mail', adres: 'où se trouve votre maison', kanalen: 'où louez-vous aujourd’hui', kanalenOpties: ['Airbnb ou Booking.com', 'site propre', 'pas encore'], bericht: 'quelque chose que nous devons savoir' },
      },
      contact: {
        metaTitel: 'posez votre question', metaBeschrijving: 'Dites-nous à quoi vous vous heurtez avec votre maison de vacances : autorisation, lancement, prix ou site de réservation. Un entretien dans les deux jours ouvrables.',
        nr: 'votre question', titel: 'dites-nous à quoi vous vous heurtez.',
        tekst: 'En quelques phrases, ou avec les documents que vous avez déjà. Un bref entretien dans les deux jours ouvrables.',
        velden: {
          naam: 'nom', email: 'e-mail', telefoon: 'téléphone', adres: 'adresse de la maison (s’il s’agit d’une maison)', onderwerp: 'de quoi s’agit-il',
          onderwerpOpties: ['autorisation et règles', 'lancement de la maison', 'un site de réservation propre', 'chiffres et prix', 'la gestion complète', 'autre chose'], bericht: 'votre question',
        },
      },
    }
  }
  return {
    layout: {
      titel: 'moroww advisory · elke vraag, een plan', sjabloon: '%s · moroww advisory',
      beschrijving: 'moroww advisory helpt wie een vakantiewoning wil verhuren of ergens op vastloopt: vergunning, opstart, prijzen, foto\'s of teksten. Per vraag een plan op papier.',
      dienst: 'Advies op maat voor eigenaars van een vakantiewoning in België: vergunning en regels, opstart, prijzen, foto\'s, teksten en een eigen boekingswebsite. Per vraag een plan op papier: wat, wie, wanneer en wat het kost.',
      soort: 'advies voor vakantieverhuur', cta: 'Vertel je vraag', ogLocale: 'nl_BE', htmlLang: 'nl-BE',
    },
    home: {
      nr: 'hulp op maat voor wie start of vastloopt', titel: ['elke vraag,', 'een plan.'],
      lead: 'Vertel ons wat er speelt. Je krijgt een plan op papier: wat er moet gebeuren, wie het doet, wanneer, en wat het kost.',
      knop: 'vertel ons je vraag', linkHoe: 'hoe het werkt',
      fotoAlts: ['Dakterras met zicht op zee bij een moroww-huis', 'Leefruimte van een moroww-huis, met iemand die de gordijnen opent', 'Badkamer met stenen wastafel in een moroww-huis'],
      plan: {
        kop: ['het plan', 'voorbeeld'], vraag: 'mag ik mijn huis aan zee als vakantiewoning verhuren?',
        stappen: [['regels voor jouw adres nagaan', 'deze week'], ['registratie bij de bevoegde overheid', ''], ['brandveiligheidsattest laten opmaken', ''], ['verzekering voor verhuur aanpassen', '']],
        voet: 'Per stap: wie het doet (jij, een partner of wij), een datum, en wat het kost. Vooraf.',
      },
      werkwijzeNr: 'werkwijze', werkwijzeTitel: 'van vraag tot plan.',
      werkwijze: [
        { titel: 'je vraag', wanneer: 'nu', tekst: 'Vertel wat er speelt. In een paar zinnen, of met de documenten die er al zijn.' },
        { titel: 'het gesprek', wanneer: 'binnen twee werkdagen', tekst: 'Een kort gesprek. Waar nodig komen we langs en bekijken we wat er al is.' },
        { titel: 'het plan', wanneer: 'op papier', tekst: 'Wat er moet gebeuren, wie het doet, wanneer, en wat het kost. Vooraf.' },
        { titel: 'uitvoering', wanneer: 'jij of wij', tekst: 'Je voert het plan zelf uit, met een partner, of wij regelen het.' },
      ],
      vragenNr: 'waar eigenaars mee komen', vragenTitel: 'een paar voorbeelden.',
      vragenTekst: 'Staat je vraag er niet bij? Vertel ze ons. Kunnen we niet helpen, dan zeggen we dat meteen, en wie wel kan.',
      vragen: [
        { titel: 'mag hier kortverhuur?', tekst: 'Vergunning, registratie, brandveiligheid, de regels van je gemeente. We zoeken uit wat geldt voor jouw adres en wat eerst moet.' },
        { titel: 'het huis is er. hoe start ik?', tekst: 'Inrichting, verzekering, de eerste listings, schoonmaak en linnen. We zetten op een rij wat nog ontbreekt en in welke volgorde.' },
        { titel: 'ik wil rechtstreeks boekingen.', tekst: 'Een eigen boekingswebsite voor je huis, in jouw naam, zonder platformcommissie.', href: website },
        { titel: 'de cijfers kloppen niet.', tekst: 'Wat een nacht je echt kost, hoe je prijzen zet en wat je huis kan opbrengen. We kijken je prijzen na en zeggen wat beter kan.' },
        { titel: 'mijn listing valt niet op.', tekst: 'Foto\'s die tonen hoe het huis echt voelt, en teksten die gasten in een paar zinnen vertellen waarom ze hier willen zijn.' },
        { titel: 'ik beheer huizen voor anderen.', tekst: 'Voor beheerders is er moroww hub: vakmensen en de academy voor al je huizen. Met een concrete vraag kun je ook hier terecht.', href: beheerders },
        { titel: 'iets anders.', tekst: 'Staat je vraag er niet bij? Vertel ze ons. Kunnen we niet helpen, dan zeggen we dat meteen, en wie wel kan.', href: contact },
      ],
      krijgNr: 'wat je krijgt', krijgTitel: 'een plan waar je iets mee kan.',
      belofte: [
        { titel: 'één plan, zwart op wit', tekst: 'Geen advies dat in een gesprek blijft hangen. Je krijgt het op papier: wat, wie, wanneer, wat het kost.' },
        { titel: 'jij kiest wie het doet', tekst: 'Je voert het plan zelf uit, met een partner, of wij regelen het. Je beslist per stap.' },
        { titel: 'eerlijk als het niet kan', tekst: 'Mag je huis niet verhuurd worden, of is iets het geld niet waard? Dan zeggen we dat.' },
        { titel: 'de juiste mensen', tekst: 'Waar we zelf niet de beste zijn, brengen we je bij wie het wel is: dezelfde partners die in de huizen van de collectie werken.' },
      ],
      noamAlt: 'aan tafel in een moroww-huis', noamRol: 'medeoprichter van moroww',
      wieNr: 'met wie je praat', wieTitel: 'geen callcenter. een gesprek.',
      wieTekst: 'Je vraag komt bij Noam. Hij kijkt mee, zoekt uit wat nodig is en brengt je bij de juiste mensen.',
      faqNr: 'vaak gevraagd', faqTitel: 'kort beantwoord.',
      faq: [
        ['Moet ik daarna met moroww verhuren?', 'Nee. Een plan van moroww advisory staat op zichzelf. Je verhuurt daarna zoals je zelf wil.'],
        ['Wat kost een plan?', 'Dat hangt af van je vraag. Na het eerste gesprek weet je vooraf wat het plan kost, en in het plan staat per stap wat de uitvoering kost.'],
        ['Hoe snel heb ik een plan?', 'Dat spreken we af in het eerste gesprek, afhankelijk van wat er uitgezocht moet worden.'],
        ['Komen jullie langs?', 'Als dat nodig is voor je vraag, ja. Voor sommige vragen volstaan de documenten en een gesprek.'],
      ],
      slotTitel: 'loop je ergens op vast? vertel het ons.', slotHub: 'naar moroww hub',
    },
    website: {
      metaTitel: 'je eigen boekingssite', metaBeschrijving: 'Een eigen boekingswebsite voor je vakantiewoning. Gasten boeken rechtstreeks bij jou, zonder platformcommissie.',
      nr: 'je eigen boekingssite', titel: ['je eigen boekingswebsite.', 'in jouw naam.'],
      lead: 'Voor eigenaars die zelf verhuren. Wij bouwen een website voor je huis waar gasten rechtstreeks boeken, zonder platformcommissie.',
      knop: 'vraag een website aan', linkHoe: 'hoe het werkt',
      fotoAlts: ['Living van een vakantiewoning', 'Woonkamer met zicht op de Noordzee'], voorbeeldAria: 'Voorbeeld van een eigen boekingswebsite',
      voorbeeld: { domein: 'jouwhuis.be', label: 'voorbeeld', huis: 'jouw huis', velden: 'aankomst · vertrek · gasten', boek: 'boek' },
      inbegrepenNr: 'inbegrepen', inbegrepenTitel: 'klaar om te boeken.',
      inbegrepen: [
        { titel: 'een site met je huis, foto\'s en de omgeving' },
        { titel: 'beschikbaarheid en prijzen, gekoppeld aan je kalender' },
        { titel: 'rechtstreeks boeken en betalen' },
        { titel: 'je eigen domeinnaam' },
        { titel: 'vindbaar in Google, in het Nederlands en het Engels' },
      ],
      waaromNr: 'waarom rechtstreeks', waaromTitel: 'je gasten, je voorwaarden.',
      waarom: [
        { titel: 'geen commissie per boeking', tekst: 'Wie via je eigen site boekt, betaalt geen platform. Wat de gast betaalt, komt bij jou.' },
        { titel: 'je kent je gast', tekst: 'Naam en e-mail zijn van jou. Wie terugkomt, boekt de volgende keer meteen rechtstreeks.' },
        { titel: 'jouw regels', tekst: 'Annulering, waarborg, huisregels: jij beslist, niet het platform.' },
        { titel: 'naast de platformen', tekst: 'Airbnb en Booking.com blijven gewoon draaien. Eén kalender houdt alles gelijk.' },
      ],
      stappenNr: 'zo werkt het', stappenTitel: 'van gesprek tot eerste boeking.',
      stappen: [
        { titel: 'een gesprek', tekst: 'Over je huis, je gasten en hoe je vandaag verhuurt.' },
        { titel: 'foto\'s en tekst', tekst: 'Heb je nog geen goede foto\'s? Dan brengen we je bij een fotograaf die met de moroww-standaard werkt.' },
        { titel: 'we bouwen', tekst: 'Je site, gekoppeld aan je kalender en je prijzen. Jij keurt goed voor ze online gaat.' },
        { titel: 'online', tekst: 'Op je eigen domeinnaam, vindbaar in Google. Je eerste gasten boeken rechtstreeks.' },
      ],
      toolsNr: 'de tools erachter', toolsTitel: 'kalender, prijzen, gastberichten', toolsTekst: 'Via de tools van onze partners in moroww hub.', toolsLink: 'naar moroww hub →',
      aanvraagNr: 'aanvraag', aanvraagTitel: 'vertel ons over je huis.',
      velden: { naam: 'naam', email: 'e-mail', adres: 'waar staat je huis', kanalen: 'waar verhuur je vandaag', kanalenOpties: ['Airbnb of Booking.com', 'eigen site', 'nog niet'], bericht: 'iets dat we moeten weten' },
    },
    contact: {
      metaTitel: 'vertel je vraag', metaBeschrijving: 'Vertel waar je tegenaan loopt met je vakantiewoning: vergunning, opstart, prijzen of een eigen boekingssite. Een kort gesprek binnen twee werkdagen.',
      nr: 'je vraag', titel: 'vertel waar je tegenaan loopt.',
      tekst: 'In een paar zinnen, of met de documenten die er al zijn. Een kort gesprek binnen twee werkdagen.',
      velden: {
        naam: 'naam', email: 'e-mail', telefoon: 'telefoon', adres: 'adres van het huis (als het om een huis gaat)', onderwerp: 'waar gaat het over',
        onderwerpOpties: ['vergunning en regels', 'opstart van het huis', 'een eigen boekingswebsite', 'cijfers en prijzen', 'het volledige beheer', 'iets anders'], bericht: 'je vraag',
      },
    },
  }
}
