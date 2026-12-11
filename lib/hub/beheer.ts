import { redirect } from 'next/navigation';
import { hubSessie, hubBeheerClient } from '@/lib/hub/supabase';

export async function eisBeheer(naar = '/beheer') {
  const s = await hubSessie();
  if (!s.user) redirect(`/inloggen?naar=${naar}`);
  if (!s.beheerder) redirect('/leden');
  return { ...s, db: hubBeheerClient() };
}
