// Teksten van aanmelden, inloggen en merk aanmelden op de hub, in drie talen.
// Ook bruikbaar in client-componenten: geen servercode hier.
import type { Locale } from '@/lib/woningen'

type Paar = [string, string]

export interface ToegangTekst {
  stappen: [string, string, string, string]
  stappenAria: string
  naarHub: string
  later: string
  binnen: { stappen: Paar[] }
  aanmelden: {
    metaTitel: string
    fouten: Record<'naam' | 'email' | 'zwak' | 'bestaat' | 'teveel' | 'opslaan', string>
    kort: (n: number) => string
    accountTitel: string; accountMet: string; accountZonder: string
    email: string; emailVoorbeeld: string; wachtwoord: string; minstens: (n: number) => string
    verder: string; alLid: string; logIn: string
    wieTitel: string; wieMet: string; wieZonder: string
    naam: string; ikBen: string; eigenaar: string; beheerder: string
    aantal: string; telefoon: string; streek: string; streekVoorbeeld: string
    betaalUitleg: string; naarBetalen: string; verstuur: string; terug: string
    gelukt: string; betalingBinnen: string; geluktTekst: string; betalingTekst: string
    naBetalen: Paar[]; inloggen: string
    bedankt: string; bedanktTekst: string
  }
  inloggen: {
    metaTitel: string
    groet: [string, string, string, string]
    uitleg: string; email: string; wachtwoord: string; vergeten: string; knop: string
    nogGeenLid: string; meldAan: string; meteenIn: string; weBekijken: string
    bellen: string; watIs: string; logoAria: string
    fouten: Record<'gegevens' | 'bevestig' | 'teveel' | 'link', string>
    link: {
      boven: string; titel: [string, string]; verstuurd: string; uitleg: string; email: string
      foutEmail: string; foutTeveel: string; knop: string; terug: string
    }
    beeld: Paar
  }
  merk: {
    metaTitel: string
    boven: string
    fouten: Record<'leeg' | 'email' | 'zwak' | 'anders' | 'bestaat' | 'teveel' | 'opslaan', string>
    kort: (n: number) => string
    mailTitel: [string, string]; mailTekst: string
    titel: [string, string]; inleiding: string
    merk: string; naam: string; email: string; telefoon: string; wachtwoord: string; herhaal: string
    minstens: (n: number) => string
    wat: string; plek: string; plekken: Record<string, string>; website: string; voordeel: string; bericht: string
    knop: string; alAccount: string; logIn: string; vakman: string; vertel: string
  }
}

const NL: ToegangTekst = {
  stappen: ['Account', 'Over jou', 'Lidmaatschap', 'Opstarten'],
  stappenAria: 'Stappen',
  naarHub: 'Naar moroww hub',
  later: 'Opslaan en later verder',
  binnen: {
    stappen: [
      ['We kijken je aanvraag na', 'Een mens bij moroww leest ze, geen automaat.'],
      ['Je krijgt een mail met je toegang', 'Naar het adres waarmee je je account maakte.'],
      ['Je zet je huizen en je vaste partners in de hub', 'Daarna kan je je eerste vraag stellen.'],
    ],
  },
  aanmelden: {
    metaTitel: 'Meld je aan',
    kort: (n) => `Kies een wachtwoord van minstens ${n} tekens.`,
    fouten: {
      naam: 'Vul je naam in.',
      email: 'Dat e-mailadres klopt niet.',
      zwak: 'Dat wachtwoord is te makkelijk te raden. Kies een ander.',
      bestaat: 'Er is al een account met dit e-mailadres. Log in, of vraag een link als je je wachtwoord niet meer weet.',
      teveel: 'Te veel aanmeldingen op korte tijd. Probeer het binnen een uur opnieuw.',
      opslaan: 'Aanmelden lukte niet. Probeer het opnieuw, of mail ons op info@moroww.com.',
    },
    accountTitel: 'Maak je account aan',
    accountMet: 'Daarna stel je jezelf kort voor en koppel je je kaart. Dan zit je er meteen in.',
    accountZonder: 'Daarna stel je jezelf kort voor. Je betaalt nog niets.',
    email: 'E-mailadres', emailVoorbeeld: 'naam@voorbeeld.be', wachtwoord: 'Wachtwoord', minstens: (n) => `Minstens ${n} tekens.`,
    verder: 'Ga verder', alLid: 'Al lid?', logIn: 'Log in',
    wieTitel: 'Wie ben je?',
    wieMet: 'Hiermee weten we voor wie we werken.',
    wieZonder: 'We keuren elk lid persoonlijk goed. Hiermee weten we voor wie we werken.',
    naam: 'Naam', ikBen: 'Ik ben', eigenaar: 'Eigenaar die zelf verhuurt', beheerder: 'Property manager',
    aantal: 'Aantal huizen', telefoon: 'Telefoon', streek: 'In welke streek liggen je huizen', streekVoorbeeld: 'gemeente of regio',
    betaalUitleg: 'Je betaalt per huis, per maand. Stripe schrijft het elke maand van je kaart af.',
    naarBetalen: 'Ga verder naar betalen', verstuur: 'Verstuur mijn aanvraag', terug: 'Terug naar je account',
    gelukt: 'Gelukt. Je bent lid.', betalingBinnen: 'Je betaling is binnen.',
    geluktTekst: 'Je kaart is gekoppeld. Stripe schrijft elke maand af. Bevestig nog je e-mailadres met de link die we je stuurden en log in.',
    betalingTekst: 'Bevestig je e-mailadres met de link die we je stuurden en log in. Je toegang staat binnen enkele minuten klaar.',
    naBetalen: [
      ['Bevestig je e-mailadres', 'Met de link in je mailbox.'],
      ['Log in op de hub', 'Met je e-mailadres en je wachtwoord.'],
      ['Zet je huizen en je vaste partners in de hub', 'Daarna kan je je eerste vraag stellen.'],
    ],
    inloggen: 'Inloggen',
    bedankt: 'Bedankt. je aanvraag is binnen.',
    bedanktTekst: 'Bevestig eerst je e-mailadres met de link die we je net stuurden. Je hoort daarna van ons binnen enkele werkdagen.',
  },
  inloggen: {
    metaTitel: 'Inloggen',
    groet: ['Goeienacht', 'Goeiemorgen', 'Goeiemiddag', 'Goeienavond'],
    uitleg: 'Log in om je huizen, je vragen en je partners op te volgen.',
    email: 'E-mailadres', wachtwoord: 'Wachtwoord', vergeten: 'Vergeten?', knop: 'Inloggen',
    nogGeenLid: 'Nog geen lid?', meldAan: 'Meld je aan', meteenIn: 'Je zit er meteen in.', weBekijken: 'We bekijken je aanvraag en mailen je zodra je erin kan.',
    bellen: 'Liever even bellen? Noam neemt op:', watIs: 'Wat is moroww hub', logoAria: 'moroww hub, naar de website',
    fouten: {
      gegevens: 'Dat e-mailadres en wachtwoord passen niet bij elkaar.',
      bevestig: 'Bevestig eerst je e-mailadres, met de link die we je stuurden.',
      teveel: 'Te veel pogingen op korte tijd. Wacht even en probeer het opnieuw.',
      link: 'Die link werkt niet meer. Was je adres al bevestigd, log dan gewoon in. Anders vraag je hieronder een nieuwe link.',
    },
    link: {
      boven: 'moroww hub · wachtwoord', titel: ['Een link', 'per mail.'],
      verstuurd: 'Is dat adres bij ons gekend, dan staat er nu een link in je mailbox. Hij werkt één keer en een uur lang. Daarna kies je een nieuw wachtwoord.',
      uitleg: 'Wachtwoord vergeten, of nog nooit een gekozen? Vul je e-mailadres in. Je krijgt een link, en daarna kies je een wachtwoord.',
      email: 'E-mail', foutEmail: 'Dat e-mailadres klopt niet.',
      foutTeveel: 'Er zijn op korte tijd te veel links aangevraagd. Probeer het binnen een uur opnieuw.',
      knop: 'Stuur me een link', terug: 'Terug naar inloggen',
    },
    beeld: ['Vraag het moroww.', 'Van een extra schoonmaak tot een vraag over btw of de verkoop van je woning. Binnen 2 uur een antwoord, ook als niemand kan.'],
  },
  merk: {
    metaTitel: 'Meld je merk aan',
    boven: 'moroww hub · voor merken',
    kort: (n) => `Kies een wachtwoord van minstens ${n} tekens.`,
    fouten: {
      leeg: 'Vul je naam, je merk en wat je maakt in.',
      email: 'Dat e-mailadres klopt niet.',
      zwak: 'Dat wachtwoord is te makkelijk te raden. Kies een ander.',
      anders: 'De twee wachtwoorden zijn niet hetzelfde.',
      bestaat: 'Er is al een account met dit e-mailadres. Log in, of vraag een link als je je wachtwoord niet meer weet.',
      teveel: 'Te veel aanmeldingen op korte tijd. Probeer het binnen een uur opnieuw.',
      opslaan: 'Aanmelden lukte niet. Probeer het opnieuw, of mail ons op info@moroww.com.',
    },
    mailTitel: ['Kijk in je', 'mailbox.'],
    mailTekst: 'We stuurden je een link om je e-mailadres te bevestigen. Daarna kan je je fiche aanvullen en producten toevoegen. Wij kijken alles na en laten je weten wanneer je merk in de hub staat.',
    titel: ['Meld je merk', 'aan.'],
    inleiding: 'Voor merken die in de huizen van moroww willen staan. Je kiest een wachtwoord en vult je fiche in. Wij kijken ze na. Daarna zien eigenaars je merk in de hub en vragen ze het aan voor hun huis.',
    merk: 'Je merk', naam: 'Je naam', email: 'E-mail', telefoon: 'Telefoon', wachtwoord: 'Wachtwoord', herhaal: 'Nog eens',
    minstens: (n) => `Minstens ${n} tekens.`,
    wat: 'Wat je maakt, in één zin', plek: 'Waar in het huis', plekken: {}, website: 'Website',
    voordeel: 'Voordeel voor eigenaars die je product plaatsen', bericht: 'Iets dat we moeten weten',
    knop: 'Meld mijn merk aan', alAccount: 'Al een account?', logIn: 'Log in', vakman: 'Vakman of tool?', vertel: 'Vertel ons wat je doet',
  },
}

const EN: ToegangTekst = {
  stappen: ['Account', 'About you', 'Membership', 'Getting started'],
  stappenAria: 'Steps',
  naarHub: 'To moroww hub',
  later: 'Save and continue later',
  binnen: {
    stappen: [
      ['We review your application', 'A person at moroww reads it, not a machine.'],
      ['You receive an email with your access', 'At the address you created your account with.'],
      ['You put your homes and your regular partners in the hub', 'After that you can ask your first question.'],
    ],
  },
  aanmelden: {
    metaTitel: 'Sign up',
    kort: (n) => `Choose a password of at least ${n} characters.`,
    fouten: {
      naam: 'Enter your name.',
      email: 'That email address is not correct.',
      zwak: 'That password is too easy to guess. Choose another one.',
      bestaat: 'There is already an account with this email address. Log in, or request a link if you no longer know your password.',
      teveel: 'Too many sign-ups in a short time. Try again within an hour.',
      opslaan: 'Signing up did not work. Try again, or email us at info@moroww.com.',
    },
    accountTitel: 'Create your account',
    accountMet: 'Next you briefly introduce yourself and link your card. Then you are in right away.',
    accountZonder: 'Next you briefly introduce yourself. You do not pay anything yet.',
    email: 'Email address', emailVoorbeeld: 'name@example.com', wachtwoord: 'Password', minstens: (n) => `At least ${n} characters.`,
    verder: 'Continue', alLid: 'Already a member?', logIn: 'Log in',
    wieTitel: 'Who are you?',
    wieMet: 'This tells us who we are working for.',
    wieZonder: 'We approve every member personally. This tells us who we are working for.',
    naam: 'Name', ikBen: 'I am', eigenaar: 'An owner who rents out myself', beheerder: 'A property manager',
    aantal: 'Number of homes', telefoon: 'Phone', streek: 'In which area are your homes', streekVoorbeeld: 'municipality or region',
    betaalUitleg: 'You pay per home, per month. Stripe charges your card every month.',
    naarBetalen: 'Continue to payment', verstuur: 'Send my application', terug: 'Back to your account',
    gelukt: 'Done. You are a member.', betalingBinnen: 'Your payment has been received.',
    geluktTekst: 'Your card is linked. Stripe charges it every month. Now confirm your email address with the link we sent you and log in.',
    betalingTekst: 'Confirm your email address with the link we sent you and log in. Your access will be ready within a few minutes.',
    naBetalen: [
      ['Confirm your email address', 'With the link in your inbox.'],
      ['Log in to the hub', 'With your email address and your password.'],
      ['Put your homes and your regular partners in the hub', 'After that you can ask your first question.'],
    ],
    inloggen: 'Log in',
    bedankt: 'Thank you. Your application has been received.',
    bedanktTekst: 'First confirm your email address with the link we just sent you. After that you will hear from us within a few working days.',
  },
  inloggen: {
    metaTitel: 'Log in',
    groet: ['Good night', 'Good morning', 'Good afternoon', 'Good evening'],
    uitleg: 'Log in to follow up on your homes, your questions and your partners.',
    email: 'Email address', wachtwoord: 'Password', vergeten: 'Forgotten?', knop: 'Log in',
    nogGeenLid: 'Not a member yet?', meldAan: 'Sign up', meteenIn: 'You are in right away.', weBekijken: 'We review your application and email you as soon as you can get in.',
    bellen: 'Prefer to call? Noam picks up:', watIs: 'What is moroww hub', logoAria: 'moroww hub, to the website',
    fouten: {
      gegevens: 'That email address and password do not match.',
      bevestig: 'First confirm your email address, with the link we sent you.',
      teveel: 'Too many attempts in a short time. Wait a moment and try again.',
      link: 'That link no longer works. If your address was already confirmed, simply log in. Otherwise request a new link below.',
    },
    link: {
      boven: 'moroww hub · password', titel: ['A link', 'by email.'],
      verstuurd: 'If we know that address, there is now a link in your inbox. It works once and for one hour. After that you choose a new password.',
      uitleg: 'Forgot your password, or never chose one? Enter your email address. You receive a link, and then you choose a password.',
      email: 'Email', foutEmail: 'That email address is not correct.',
      foutTeveel: 'Too many links were requested in a short time. Try again within an hour.',
      knop: 'Send me a link', terug: 'Back to log in',
    },
    beeld: ['Ask moroww.', 'From an extra cleaning to a question about VAT or the sale of your home. An answer within 2 hours, even if nobody is available.'],
  },
  merk: {
    metaTitel: 'Register your brand',
    boven: 'moroww hub · for brands',
    kort: (n) => `Choose a password of at least ${n} characters.`,
    fouten: {
      leeg: 'Enter your name, your brand and what you make.',
      email: 'That email address is not correct.',
      zwak: 'That password is too easy to guess. Choose another one.',
      anders: 'The two passwords are not the same.',
      bestaat: 'There is already an account with this email address. Log in, or request a link if you no longer know your password.',
      teveel: 'Too many sign-ups in a short time. Try again within an hour.',
      opslaan: 'Signing up did not work. Try again, or email us at info@moroww.com.',
    },
    mailTitel: ['Check your', 'inbox.'],
    mailTekst: 'We sent you a link to confirm your email address. After that you can complete your profile and add products. We review everything and let you know when your brand is in the hub.',
    titel: ['Register your', 'brand.'],
    inleiding: 'For brands that want to be in the homes of moroww. You choose a password and fill in your profile. We review it. After that owners see your brand in the hub and request it for their home.',
    merk: 'Your brand', naam: 'Your name', email: 'Email', telefoon: 'Phone', wachtwoord: 'Password', herhaal: 'Once more',
    minstens: (n) => `At least ${n} characters.`,
    wat: 'What you make, in one sentence', plek: 'Where in the home',
    plekken: { 'in de badkamer': 'in the bathroom', 'in de keuken': 'in the kitchen', 'in de living': 'in the living room', 'in de slaapkamer': 'in the bedroom', 'aan de voordeur': 'at the front door', buiten: 'outside', 'ergens anders': 'somewhere else' },
    website: 'Website',
    voordeel: 'Benefit for owners who place your product', bericht: 'Anything we should know',
    knop: 'Register my brand', alAccount: 'Already have an account?', logIn: 'Log in', vakman: 'Craftsperson or tool?', vertel: 'Tell us what you do',
  },
}

const FR: ToegangTekst = {
  stappen: ['Compte', 'À propos de vous', 'Adhésion', 'Démarrage'],
  stappenAria: 'Étapes',
  naarHub: 'Vers moroww hub',
  later: 'Enregistrer et continuer plus tard',
  binnen: {
    stappen: [
      ['Nous examinons votre demande', 'Une personne chez moroww la lit, pas une machine.'],
      ['Vous recevez un e-mail avec votre accès', 'À l’adresse avec laquelle vous avez créé votre compte.'],
      ['Vous mettez vos maisons et vos partenaires habituels dans le hub', 'Ensuite, vous pouvez poser votre première demande.'],
    ],
  },
  aanmelden: {
    metaTitel: 'Inscription',
    kort: (n) => `Choisissez un mot de passe d’au moins ${n} caractères.`,
    fouten: {
      naam: 'Indiquez votre nom.',
      email: 'Cette adresse e-mail n’est pas correcte.',
      zwak: 'Ce mot de passe est trop facile à deviner. Choisissez-en un autre.',
      bestaat: 'Il existe déjà un compte avec cette adresse e-mail. Connectez-vous, ou demandez un lien si vous ne connaissez plus votre mot de passe.',
      teveel: 'Trop d’inscriptions en peu de temps. Réessayez dans l’heure.',
      opslaan: 'L’inscription n’a pas fonctionné. Réessayez, ou écrivez-nous à info@moroww.com.',
    },
    accountTitel: 'Créez votre compte',
    accountMet: 'Ensuite, vous vous présentez brièvement et vous liez votre carte. Vous y êtes alors tout de suite.',
    accountZonder: 'Ensuite, vous vous présentez brièvement. Vous ne payez encore rien.',
    email: 'Adresse e-mail', emailVoorbeeld: 'nom@exemple.be', wachtwoord: 'Mot de passe', minstens: (n) => `Au moins ${n} caractères.`,
    verder: 'Continuer', alLid: 'Déjà membre ?', logIn: 'Connectez-vous',
    wieTitel: 'Qui êtes-vous ?',
    wieMet: 'Nous savons ainsi pour qui nous travaillons.',
    wieZonder: 'Nous approuvons chaque membre personnellement. Nous savons ainsi pour qui nous travaillons.',
    naam: 'Nom', ikBen: 'Je suis', eigenaar: 'Propriétaire qui loue moi-même', beheerder: 'Gestionnaire (property manager)',
    aantal: 'Nombre de maisons', telefoon: 'Téléphone', streek: 'Dans quelle région se trouvent vos maisons', streekVoorbeeld: 'commune ou région',
    betaalUitleg: 'Vous payez par maison, par mois. Stripe débite votre carte chaque mois.',
    naarBetalen: 'Continuer vers le paiement', verstuur: 'Envoyer ma demande', terug: 'Retour à votre compte',
    gelukt: 'C’est fait. Vous êtes membre.', betalingBinnen: 'Votre paiement est reçu.',
    geluktTekst: 'Votre carte est liée. Stripe la débite chaque mois. Confirmez encore votre adresse e-mail avec le lien que nous vous avons envoyé et connectez-vous.',
    betalingTekst: 'Confirmez votre adresse e-mail avec le lien que nous vous avons envoyé et connectez-vous. Votre accès est prêt en quelques minutes.',
    naBetalen: [
      ['Confirmez votre adresse e-mail', 'Avec le lien dans votre boîte mail.'],
      ['Connectez-vous au hub', 'Avec votre adresse e-mail et votre mot de passe.'],
      ['Mettez vos maisons et vos partenaires habituels dans le hub', 'Ensuite, vous pouvez poser votre première demande.'],
    ],
    inloggen: 'Se connecter',
    bedankt: 'Merci. Votre demande est bien reçue.',
    bedanktTekst: 'Confirmez d’abord votre adresse e-mail avec le lien que nous venons de vous envoyer. Vous aurez ensuite de nos nouvelles dans quelques jours ouvrables.',
  },
  inloggen: {
    metaTitel: 'Se connecter',
    groet: ['Bonne nuit', 'Bonjour', 'Bon après-midi', 'Bonsoir'],
    uitleg: 'Connectez-vous pour suivre vos maisons, vos demandes et vos partenaires.',
    email: 'Adresse e-mail', wachtwoord: 'Mot de passe', vergeten: 'Oublié ?', knop: 'Se connecter',
    nogGeenLid: 'Pas encore membre ?', meldAan: 'Inscrivez-vous', meteenIn: 'Vous y êtes tout de suite.', weBekijken: 'Nous examinons votre demande et vous écrivons dès que vous pouvez entrer.',
    bellen: 'Vous préférez appeler ? Noam décroche :', watIs: 'Qu’est-ce que moroww hub', logoAria: 'moroww hub, vers le site',
    fouten: {
      gegevens: 'Cette adresse e-mail et ce mot de passe ne correspondent pas.',
      bevestig: 'Confirmez d’abord votre adresse e-mail, avec le lien que nous vous avons envoyé.',
      teveel: 'Trop de tentatives en peu de temps. Patientez un instant et réessayez.',
      link: 'Ce lien ne fonctionne plus. Si votre adresse était déjà confirmée, connectez-vous simplement. Sinon, demandez un nouveau lien ci-dessous.',
    },
    link: {
      boven: 'moroww hub · mot de passe', titel: ['Un lien', 'par e-mail.'],
      verstuurd: 'Si nous connaissons cette adresse, un lien se trouve maintenant dans votre boîte mail. Il fonctionne une seule fois, pendant une heure. Ensuite, vous choisissez un nouveau mot de passe.',
      uitleg: 'Mot de passe oublié, ou jamais choisi ? Indiquez votre adresse e-mail. Vous recevez un lien, puis vous choisissez un mot de passe.',
      email: 'E-mail', foutEmail: 'Cette adresse e-mail n’est pas correcte.',
      foutTeveel: 'Trop de liens ont été demandés en peu de temps. Réessayez dans l’heure.',
      knop: 'Envoyez-moi un lien', terug: 'Retour à la connexion',
    },
    beeld: ['Demandez à moroww.', 'D’un nettoyage supplémentaire à une question sur la TVA ou la vente de votre bien. Une réponse dans les 2 heures, même si personne n’est disponible.'],
  },
  merk: {
    metaTitel: 'Inscrire votre marque',
    boven: 'moroww hub · pour les marques',
    kort: (n) => `Choisissez un mot de passe d’au moins ${n} caractères.`,
    fouten: {
      leeg: 'Indiquez votre nom, votre marque et ce que vous fabriquez.',
      email: 'Cette adresse e-mail n’est pas correcte.',
      zwak: 'Ce mot de passe est trop facile à deviner. Choisissez-en un autre.',
      anders: 'Les deux mots de passe ne sont pas identiques.',
      bestaat: 'Il existe déjà un compte avec cette adresse e-mail. Connectez-vous, ou demandez un lien si vous ne connaissez plus votre mot de passe.',
      teveel: 'Trop d’inscriptions en peu de temps. Réessayez dans l’heure.',
      opslaan: 'L’inscription n’a pas fonctionné. Réessayez, ou écrivez-nous à info@moroww.com.',
    },
    mailTitel: ['Consultez votre', 'boîte mail.'],
    mailTekst: 'Nous vous avons envoyé un lien pour confirmer votre adresse e-mail. Ensuite, vous pouvez compléter votre fiche et ajouter des produits. Nous vérifions tout et vous prévenons quand votre marque est dans le hub.',
    titel: ['Inscrivez votre', 'marque.'],
    inleiding: 'Pour les marques qui veulent être présentes dans les maisons de moroww. Vous choisissez un mot de passe et remplissez votre fiche. Nous la vérifions. Ensuite, les propriétaires voient votre marque dans le hub et la demandent pour leur maison.',
    merk: 'Votre marque', naam: 'Votre nom', email: 'E-mail', telefoon: 'Téléphone', wachtwoord: 'Mot de passe', herhaal: 'Encore une fois',
    minstens: (n) => `Au moins ${n} caractères.`,
    wat: 'Ce que vous fabriquez, en une phrase', plek: 'Où dans la maison',
    plekken: { 'in de badkamer': 'dans la salle de bain', 'in de keuken': 'dans la cuisine', 'in de living': 'dans le séjour', 'in de slaapkamer': 'dans la chambre', 'aan de voordeur': 'à la porte d’entrée', buiten: 'à l’extérieur', 'ergens anders': 'ailleurs' },
    website: 'Site web',
    voordeel: 'Avantage pour les propriétaires qui placent votre produit', bericht: 'Quelque chose que nous devons savoir',
    knop: 'Inscrire ma marque', alAccount: 'Déjà un compte ?', logIn: 'Connectez-vous', vakman: 'Artisan ou outil ?', vertel: 'Dites-nous ce que vous faites',
  },
}

export const toegangTekst = (l: Locale): ToegangTekst => (l === 'en' ? EN : l === 'fr' ? FR : NL)
