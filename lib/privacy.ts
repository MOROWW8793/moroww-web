// Privacybeleid in het Engels en het Frans (dec 2026). De Nederlandse tekst
// staat uitgeschreven in app/[locale]/privacy/page.tsx; wijzig je daar iets,
// pas het dan ook hier aan en verhoog de versie in de drie talen.
//
// Opmaak in de teksten: **vet** en het adres info@moroww.com wordt een link.

export type PrivacyBlok = { p: string } | { ul: string[] } | { kop: string }

export interface PrivacyTekst {
  metaTitel: string
  metaBeschrijving: string
  label: string
  titel: string
  versie: string
  intro: string
  secties: { titel: string; blokken: PrivacyBlok[] }[]
}

const en: PrivacyTekst = {
  metaTitel: 'Privacy policy',
  metaBeschrijving: 'The moroww privacy policy: which personal data we process and why, how long we keep it, which cookies we place and which rights you have.',
  label: 'Privacy policy',
  titel: 'Your data, clearly explained.',
  versie: 'Version 1.5 — Last updated: 16 December 2026',
  intro:
    'This policy explains which personal data moroww processes, why, with whom we share it, how long we keep it and which rights you have. It applies to guests, owners and hosts, prospective hosts and visitors of moroww.com.',
  secties: [
    {
      titel: '1. Who is responsible',
      blokken: [
        { p: 'The data controller is:' },
        { p: 'moroww bv (private limited company)\nNeerstraat 10, 8793 Sint-Eloois-Vijve (Waregem), Belgium\nCompany number / VAT: BE1030.667.956\nEmail: info@moroww.com' },
      ],
    },
    {
      titel: '2. Which data we process',
      blokken: [
        { p: 'Which data we process depends on your relationship with moroww.' },
        { kop: 'Guests' },
        {
          ul: [
            '**Identity and contact:** name, email address, phone number and language.',
            '**Booking:** home, dates of stay, number of guests, price and payment status.',
            '**Communication:** messages you exchange with us or through the guest page.',
            '**Access:** the temporary code for the smart lock during your stay.',
            '**Noise level:** decibel values from the noise monitor in the home (see point 3).',
            '**Partner link:** through which partner you reached us, if you gave consent for this (see point 9).',
          ],
        },
        { p: 'Your card details are processed by the payment service or the booking platform through which you pay. moroww does not see them.' },
        { kop: 'Owners and hosts' },
        {
          ul: [
            '**Identity and contact:** name, email address and phone number.',
            '**Home and collaboration:** details about the home and the agreements with moroww.',
            '**Financial:** payouts, statements, commission and invoicing details.',
            '**Account:** your login details for the host portal and the time at which you accepted the terms.',
          ],
        },
        { kop: 'Prospective hosts' },
        { p: 'Publicly available information about the home and the contact details of the owner or manager. We use them to assess the home and possibly to contact you.' },
        { kop: 'Website visitors' },
        { p: 'Cookies (see point 9) and whatever you enter yourself in a contact form.' },
      ],
    },
    {
      titel: '3. The noise monitor and the smart lock',
      blokken: [
        { p: 'The homes in the collection contain smart devices. Two of them process data.' },
        { p: '**The noise monitor** measures decibel values only. It does not record conversations, voices or any other sound. We use the values only to safeguard quality and protect the neighbours, so that we notice nuisance in time without affecting your privacy.' },
        { p: '**The smart lock** makes keyless access possible. For your stay we create a temporary code that expires afterwards. moroww manages the codes; the owner of the home does not see them.' },
      ],
    },
    {
      titel: '4. For what purpose and on what basis',
      blokken: [
        { p: 'We process your data only for these purposes, each time on a legal basis under the GDPR.' },
        {
          ul: [
            '**Your booking and stay** (reservation, communication, access to the home). Basis: performance of the contract.',
            '**The collaboration with owners** (statements, payouts, portal). Basis: performance of the contract.',
            '**Quality and quiet** (noise monitor, protection of the neighbourhood, security of the home). Basis: legitimate interest of moroww and the owner.',
            '**Assessing and contacting prospective hosts.** Basis: legitimate interest in building the collection. You can object to this (see point 10).',
            '**Following up collaborations with partners** (partner link). Basis: consent.',
            '**Legal obligations** (accounting, VAT, tax retention duty). Basis: legal obligation.',
            '**News and offers,** if you wish. Basis: consent, which you can withdraw at any time.',
          ],
        },
      ],
    },
    {
      titel: '5. With whom we share data',
      blokken: [
        { p: 'moroww does not sell your data. We share it only with those who need it to deliver the service, and only what is needed for that:' },
        {
          ul: [
            '**Service providers** for reservation and channel management, pricing, payments, smart locks, email, hosting and storage, and automatic translation of messages.',
            '**Partners on site,** such as the cleaning team, for what they need to prepare your stay.',
            '**The owner or host** of the home, as far as needed for your stay.',
            '**Booking platforms** through which you book. They are themselves responsible for the data they collect.',
            '**Our accountant** and, where the law requires it, the competent authorities.',
          ],
        },
        { p: 'Partners who send guests to moroww.com receive totals only: how many visitors and bookings came through them. Never data that could identify you.' },
        { p: 'With every service provider that processes data on our behalf, we conclude a data processing agreement. A list of these service providers is available on request via info@moroww.com.' },
      ],
    },
    {
      titel: '6. Transfers outside the European Economic Area',
      blokken: [
        { p: 'Some service providers are established outside the EEA, including in the United States. If your data goes there, this happens with appropriate safeguards, such as the standard contractual clauses of the European Commission.' },
      ],
    },
    {
      titel: '7. How long we keep your data',
      blokken: [
        { p: 'No longer than necessary for the purposes above:' },
        {
          ul: [
            '**Booking and guest data:** during the collaboration and for a reasonable period afterwards.',
            '**Accounting and tax data:** the statutory period of seven years.',
            '**Decibel values:** no longer than necessary for quality monitoring and protection of the neighbourhood.',
            '**Access codes:** during the stay and for a short period afterwards.',
            '**Account data of hosts:** as long as the account is active.',
            '**Data of prospective hosts:** until you object or it is no longer relevant.',
            '**Partner linked to a reservation:** as long as we keep the booking data.',
          ],
        },
      ],
    },
    {
      titel: '8. How we secure your data',
      blokken: [
        { p: 'We take appropriate technical and organisational measures against loss, misuse and unauthorised access. Only those who need the data have access to it.' },
      ],
    },
    {
      titel: '9. Cookies',
      blokken: [
        { p: 'To measure the use of the site we use a cookieless analytics tool, which stores no personal data or unique identifiers. In addition we place:' },
        {
          ul: [
            '**Necessary cookies:** your language choice (NEXT_LOCALE, and on hub.moroww.com hub_taal, 1 year) and your cookie choice (moroww_toestemming, 6 months). Without these the site does not work as it should; they require no consent.',
            '**Partner link** (moroww_partner, up to 18 months), only with your consent. If you arrive through the link of a partner, such as a real estate agency, this cookie contains the name of that partner and the time of your first visit. If you book within 18 months of that visit, we note with your reservation through which partner you came. Because some browsers delete a cookie after about 13 months, we renew it at each visit, but never beyond those 18 months.',
            '**Statistics** (Google Analytics: _ga and _ga_8MZYWYW0N0, up to 2 years), only with your consent. With these we measure which pages are visited and how the site is used. The data goes to Google (see point 6).',
          ],
        },
        { p: 'At your first visit we ask for your choice. If you refuse, we place only the necessary cookies. We remember your choice for 6 months and then ask again. You can always change it via "cookie settings" at the bottom of every page. If you withdraw your consent, we delete the partner cookie and the Google Analytics cookies immediately.' },
      ],
    },
    {
      titel: '10. Your rights',
      blokken: [
        { p: 'Under the GDPR you have the right to:' },
        {
          ul: [
            'request access to the data we process about you;',
            'have incorrect data corrected;',
            'have your data erased;',
            'have the processing restricted;',
            'receive your data in a portable format;',
            'object to processing based on legitimate interest;',
            'withdraw a given consent at any time.',
          ],
        },
        { p: 'You do so via info@moroww.com. If you disagree with how we handle your data, you can lodge a complaint with the Belgian Data Protection Authority, Drukpersstraat 35, 1000 Brussels (www.dataprotectionauthority.be).' },
      ],
    },
    {
      titel: '11. Changes',
      blokken: [{ p: 'We may amend this policy. The most recent version is always on this page, with the date of the last change at the top.' }],
    },
    {
      titel: '12. Contact',
      blokken: [{ p: 'Questions about this policy or about your data? Write to us at info@moroww.com.' }],
    },
  ],
}

const fr: PrivacyTekst = {
  metaTitel: 'Politique de confidentialité',
  metaBeschrijving: 'La politique de confidentialité de moroww : quelles données nous traitons et pourquoi, leur durée de conservation, nos cookies et vos droits.',
  label: 'Politique de confidentialité',
  titel: 'Vos données, expliquées clairement.',
  versie: 'Version 1.5 — Dernière mise à jour : 16 décembre 2026',
  intro:
    'Cette politique explique quelles données à caractère personnel moroww traite, pourquoi, avec qui nous les partageons, combien de temps nous les conservons et quels sont vos droits. Elle s’applique aux voyageurs, aux propriétaires et hôtes, aux candidats hôtes et aux visiteurs de moroww.com.',
  secties: [
    {
      titel: '1. Qui est responsable',
      blokken: [
        { p: 'Le responsable du traitement est :' },
        { p: 'moroww bv (société à responsabilité limitée)\nNeerstraat 10, 8793 Sint-Eloois-Vijve (Waregem), Belgique\nNuméro d’entreprise / TVA : BE1030.667.956\nE-mail : info@moroww.com' },
      ],
    },
    {
      titel: '2. Quelles données nous traitons',
      blokken: [
        { p: 'Les données que nous traitons dépendent de votre relation avec moroww.' },
        { kop: 'Voyageurs' },
        {
          ul: [
            '**Identité et contact :** nom, adresse e-mail, numéro de téléphone et langue.',
            '**Réservation :** maison, dates du séjour, nombre de voyageurs, prix et statut du paiement.',
            '**Communication :** les messages que vous échangez avec nous ou via la page du voyageur.',
            '**Accès :** le code temporaire de la serrure connectée pendant votre séjour.',
            '**Niveau sonore :** les valeurs en décibels du sonomètre installé dans la maison (voir point 3).',
            '**Lien partenaire :** par quel partenaire vous êtes arrivé chez nous, si vous y avez consenti (voir point 9).',
          ],
        },
        { p: 'Les données de votre carte sont traitées par le service de paiement ou la plateforme de réservation par laquelle vous payez. moroww ne les voit pas.' },
        { kop: 'Propriétaires et hôtes' },
        {
          ul: [
            '**Identité et contact :** nom, adresse e-mail et numéro de téléphone.',
            '**Maison et collaboration :** les données relatives à la maison et les accords conclus avec moroww.',
            '**Données financières :** versements, décomptes, commission et données de facturation.',
            '**Compte :** vos identifiants pour le portail des hôtes et le moment où vous avez accepté les conditions.',
          ],
        },
        { kop: 'Candidats hôtes' },
        { p: 'Les informations publiquement disponibles sur la maison et les coordonnées du propriétaire ou du gestionnaire. Nous les utilisons pour évaluer la maison et éventuellement vous contacter.' },
        { kop: 'Visiteurs du site' },
        { p: 'Les cookies (voir point 9) et ce que vous saisissez vous-même dans un formulaire de contact.' },
      ],
    },
    {
      titel: '3. Le sonomètre et la serrure connectée',
      blokken: [
        { p: 'Les maisons de la collection sont équipées d’appareils connectés. Deux d’entre eux traitent des données.' },
        { p: '**Le sonomètre** mesure uniquement des valeurs en décibels. Il n’enregistre ni conversations, ni voix, ni aucun autre son. Nous utilisons ces valeurs uniquement pour veiller à la qualité et protéger les voisins, afin de constater les nuisances à temps sans porter atteinte à votre vie privée.' },
        { p: '**La serrure connectée** permet un accès sans clé. Pour votre séjour, nous créons un code temporaire qui expire ensuite. moroww gère les codes ; le propriétaire de la maison ne les voit pas.' },
      ],
    },
    {
      titel: '4. Pour quelles finalités et sur quelle base',
      blokken: [
        { p: 'Nous traitons vos données uniquement pour les finalités suivantes, chaque fois sur une base juridique prévue par le RGPD.' },
        {
          ul: [
            '**Votre réservation et votre séjour** (réservation, communication, accès à la maison). Base : exécution du contrat.',
            '**La collaboration avec les propriétaires** (décomptes, versements, portail). Base : exécution du contrat.',
            '**Qualité et tranquillité** (sonomètre, protection du voisinage, sécurité de la maison). Base : intérêt légitime de moroww et du propriétaire.',
            '**Évaluer et contacter les candidats hôtes.** Base : intérêt légitime à constituer la collection. Vous pouvez vous y opposer (voir point 10).',
            '**Suivre les collaborations avec les partenaires** (lien partenaire). Base : consentement.',
            '**Obligations légales** (comptabilité, TVA, obligation fiscale de conservation). Base : obligation légale.',
            '**Actualités et offres,** si vous le souhaitez. Base : consentement, que vous pouvez retirer à tout moment.',
          ],
        },
      ],
    },
    {
      titel: '5. Avec qui nous partageons les données',
      blokken: [
        { p: 'moroww ne vend pas vos données. Nous ne les partageons qu’avec ceux qui en ont besoin pour fournir le service, et uniquement ce qui est nécessaire à cette fin :' },
        {
          ul: [
            '**Prestataires de services** pour la gestion des réservations et des canaux, la tarification, les paiements, les serrures connectées, l’e-mail, l’hébergement et le stockage, et la traduction automatique des messages.',
            '**Partenaires sur place,** comme l’équipe de nettoyage, pour ce dont ils ont besoin afin de préparer votre séjour.',
            '**Le propriétaire ou l’hôte** de la maison, dans la mesure nécessaire à votre séjour.',
            '**Plateformes de réservation** par lesquelles vous réservez. Elles sont elles-mêmes responsables des données qu’elles collectent.',
            '**Notre comptable** et, lorsque la loi l’exige, les autorités compétentes.',
          ],
        },
        { p: 'Les partenaires qui envoient des voyageurs vers moroww.com ne reçoivent que des totaux : combien de visiteurs et de réservations sont venus par leur intermédiaire. Jamais de données permettant de vous identifier.' },
        { p: 'Avec chaque prestataire qui traite des données pour notre compte, nous concluons un contrat de sous-traitance. La liste de ces prestataires est disponible sur demande via info@moroww.com.' },
      ],
    },
    {
      titel: '6. Transferts en dehors de l’Espace économique européen',
      blokken: [
        { p: 'Certains prestataires sont établis en dehors de l’EEE, notamment aux États-Unis. Si vos données y sont transférées, cela se fait avec des garanties appropriées, telles que les clauses contractuelles types de la Commission européenne.' },
      ],
    },
    {
      titel: '7. Combien de temps nous conservons vos données',
      blokken: [
        { p: 'Pas plus longtemps que nécessaire pour les finalités ci-dessus :' },
        {
          ul: [
            '**Données de réservation et des voyageurs :** pendant la collaboration et une période raisonnable ensuite.',
            '**Données comptables et fiscales :** le délai légal de sept ans.',
            '**Valeurs en décibels :** pas plus longtemps que nécessaire pour le suivi de la qualité et la protection du voisinage.',
            '**Codes d’accès :** pendant le séjour et une courte période ensuite.',
            '**Données de compte des hôtes :** tant que le compte est actif.',
            '**Données des candidats hôtes :** jusqu’à ce que vous vous y opposiez ou qu’elles ne soient plus pertinentes.',
            '**Partenaire lié à une réservation :** tant que nous conservons les données de réservation.',
          ],
        },
      ],
    },
    {
      titel: '8. Comment nous protégeons vos données',
      blokken: [
        { p: 'Nous prenons des mesures techniques et organisationnelles appropriées contre la perte, l’utilisation abusive et l’accès non autorisé. Seules les personnes qui ont besoin des données y ont accès.' },
      ],
    },
    {
      titel: '9. Cookies',
      blokken: [
        { p: 'Pour mesurer l’utilisation du site, nous utilisons un outil d’analyse sans cookies, qui ne stocke ni données à caractère personnel ni identifiants uniques. Nous plaçons en outre :' },
        {
          ul: [
            '**Cookies nécessaires :** votre choix de langue (NEXT_LOCALE, et sur hub.moroww.com hub_taal, 1 an) et votre choix en matière de cookies (moroww_toestemming, 6 mois). Sans eux, le site ne fonctionne pas comme il le devrait ; ils ne requièrent pas de consentement.',
            '**Lien partenaire** (moroww_partner, jusqu’à 18 mois), uniquement avec votre consentement. Si vous arrivez par le lien d’un partenaire, comme une agence immobilière, ce cookie contient le nom de ce partenaire et le moment de votre première visite. Si vous réservez dans les 18 mois suivant cette visite, nous notons avec votre réservation par quel partenaire vous êtes venu. Comme certains navigateurs effacent un cookie après environ 13 mois, nous le renouvelons à chaque visite, mais jamais au-delà de ces 18 mois.',
            '**Statistiques** (Google Analytics : _ga et _ga_8MZYWYW0N0, jusqu’à 2 ans), uniquement avec votre consentement. Ils nous permettent de mesurer quelles pages sont visitées et comment le site est utilisé. Les données sont transmises à Google (voir point 6).',
          ],
        },
        { p: 'Lors de votre première visite, nous vous demandons votre choix. Si vous refusez, nous ne plaçons que les cookies nécessaires. Nous retenons votre choix pendant 6 mois, puis nous vous le redemandons. Vous pouvez toujours le modifier via « paramètres des cookies » au bas de chaque page. Si vous retirez votre consentement, nous supprimons immédiatement le cookie partenaire et les cookies de Google Analytics.' },
      ],
    },
    {
      titel: '10. Vos droits',
      blokken: [
        { p: 'En vertu du RGPD, vous avez le droit :' },
        {
          ul: [
            'de demander l’accès aux données que nous traitons à votre sujet ;',
            'de faire rectifier des données inexactes ;',
            'de faire effacer vos données ;',
            'de faire limiter le traitement ;',
            'de recevoir vos données dans un format portable ;',
            'de vous opposer à un traitement fondé sur l’intérêt légitime ;',
            'de retirer à tout moment un consentement donné.',
          ],
        },
        { p: 'Vous exercez ces droits via info@moroww.com. Si vous n’êtes pas d’accord avec la manière dont nous traitons vos données, vous pouvez introduire une plainte auprès de l’Autorité de protection des données, rue de la Presse 35, 1000 Bruxelles (www.autoriteprotectiondonnees.be).' },
      ],
    },
    {
      titel: '11. Modifications',
      blokken: [{ p: 'Nous pouvons modifier cette politique. La version la plus récente se trouve toujours sur cette page, avec la date de la dernière modification en haut.' }],
    },
    {
      titel: '12. Contact',
      blokken: [{ p: 'Des questions sur cette politique ou sur vos données ? Écrivez-nous à info@moroww.com.' }],
    },
  ],
}

export const privacyVertaald: Record<'en' | 'fr', PrivacyTekst> = { en, fr }
