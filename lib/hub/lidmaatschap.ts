// ALLEEN SERVER. Het lidmaatschap van de hub: aanmelden, kaart koppelen in
// Stripe, en meteen toegang. Stripe schrijft elke maand af van de kaart.
// Stopt het abonnement, dan gaat het profiel terug naar 'aangevraagd' en ziet
// het lid in de hub de knop om opnieuw te betalen.

import { HUB_URL } from '@/lib/hub/adres';
import { hubBeheerClient, type Profiel } from '@/lib/hub/supabase';
import { mailLid, meldBeheer } from '@/lib/hub/mail';
import { haalHubSessie, maakHubSessie, type HubAbonnement } from '@/lib/stripe';

export { hubBetalenAan } from '@/lib/stripe';

/** Maakt een Stripe-betaalpagina voor dit profiel en geeft de link terug. */
export async function betaalLink(p: Pick<Profiel, 'id' | 'email' | 'huizen' | 'stripe_klant'>) {
  const sessie = await maakHubSessie({
    profielId: p.id,
    email: p.email,
    klant: p.stripe_klant,
    huizen: p.huizen ?? 1,
    terugUrl: `${HUB_URL}/aanmelden?betaald={CHECKOUT_SESSION_ID}`,
    stopUrl: `${HUB_URL}/leden?betalen=gestopt`,
  });
  return sessie.url;
}

/**
 * Zet een lid op actief na een geslaagde betaling. Alleen van 'aangevraagd'
 * naar 'actief': komt het event twee keer (webhook en terugkeer), dan mailt
 * maar één van de twee. Een geweigerd profiel blijft geweigerd.
 */
export async function activeer(profielId: string, klant: string | null, abonnement: string | null) {
  const db = hubBeheerClient();
  const { data } = await db
    .from('hub_profielen')
    .update({ status: 'actief', stripe_klant: klant, stripe_abonnement: abonnement, abonnement_status: 'active' })
    .eq('id', profielId)
    .eq('rol', 'lid')
    .eq('status', 'aangevraagd')
    .select('email,naam,huizen')
    .maybeSingle();
  if (!data) return false;
  await mailLid(data.email, data.naam);
  await meldBeheer(`nieuw lid · ${data.naam}`, [
    ['e-mail', data.email],
    ['huizen', String(data.huizen ?? 1)],
    ['abonnement', abonnement ?? ''],
  ]);
  return true;
}

/** Na de terugkeer uit Stripe: de sessie nakijken bij Stripe zelf en activeren. */
export async function activeerSessie(sessieId: string) {
  if (!/^cs_[\w]+$/.test(sessieId)) return false;
  const s = await haalHubSessie(sessieId);
  const id = s.metadata?.hub_profiel || s.client_reference_id;
  if (s.status !== 'complete' || !id) return false;
  await activeer(id, s.customer, s.subscription);
  return true;
}

/** Een wijziging aan het abonnement in Stripe: status bijhouden, en stoppen als het weg is. */
export async function volgAbonnement(a: HubAbonnement) {
  const id = a.metadata?.hub_profiel;
  if (!id) return;
  const db = hubBeheerClient();
  await db.from('hub_profielen').update({ abonnement_status: a.status }).eq('id', id).eq('stripe_abonnement', a.id);
  if (!['canceled', 'unpaid', 'incomplete_expired'].includes(a.status)) return;
  const { data } = await db
    .from('hub_profielen')
    .update({ status: 'aangevraagd' })
    .eq('id', id)
    .eq('stripe_abonnement', a.id)
    .eq('status', 'actief')
    .select('email,naam')
    .maybeSingle();
  if (data) await meldBeheer(`lidmaatschap gestopt · ${data.naam}`, [['e-mail', data.email], ['stripe-status', a.status]]);
}
