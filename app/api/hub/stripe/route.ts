import { NextRequest, NextResponse } from 'next/server';
import { leesWebhook, type HubAbonnement, type HubSessie } from '@/lib/stripe';
import { activeer, volgAbonnement } from '@/lib/hub/lidmaatschap';

// Stripe-webhook voor het lidmaatschap van de hub, los van die van de boekingen.
// Endpoint: https://www.moroww.com/api/hub/stripe, met de events
// checkout.session.completed, customer.subscription.updated en
// customer.subscription.deleted. Geheim in STRIPE_HUB_WEBHOOK_SECRET.

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const ruw = await req.text();
  const event = leesWebhook<HubSessie | HubAbonnement>(ruw, req.headers.get('stripe-signature'), process.env.STRIPE_HUB_WEBHOOK_SECRET);
  if (!event) return NextResponse.json({ error: 'ongeldige handtekening' }, { status: 400 });

  try {
    if (event.type === 'checkout.session.completed') {
      const s = event.data.object as HubSessie;
      const id = s.metadata?.hub_profiel;
      if (id && s.status === 'complete') await activeer(id, s.customer, s.subscription);
    } else if (event.type === 'customer.subscription.updated' || event.type === 'customer.subscription.deleted') {
      await volgAbonnement(event.data.object as HubAbonnement);
    }
  } catch (e) {
    console.error('[hub/stripe]', event.type, e);
    return NextResponse.json({ error: 'verwerken mislukt' }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
