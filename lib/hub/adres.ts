// moroww hub: het platform (inloggen, ledenzone, partners, beheer) draait op
// hub.moroww.com. De publieke pagina's blijven op moroww.com/hub.
// Binnen het platform zijn de paden kort (/leden, /beheer); de middleware
// zet ze intern om naar de routes onder app/hub/(platform).
export const HUB_URL = (process.env.NEXT_PUBLIC_HUB_URL || 'https://hub.moroww.com').replace(/\/$/, '');
export const SITE_URL = 'https://www.moroww.com';
export const hubLink = (pad: string) => `${HUB_URL}${pad}`;

// De eerste stukken van een pad die bij het platform horen.
export const PLATFORM_DELEN = ['leden', 'partner', 'beheer', 'inloggen', 'aanmelden', 'opdracht', 'merk-aanmelden', 'uitloggen', 'auth'] as const;
