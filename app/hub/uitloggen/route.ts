import { SITE_URL } from '@/lib/hub/adres';
import { NextRequest, NextResponse } from 'next/server';
import { hubClient } from '@/lib/hub/supabase';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const sb = await hubClient();
  await sb.auth.signOut();
  return NextResponse.redirect(new URL('/hub', SITE_URL), { status: 303 });
}
