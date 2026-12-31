import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(req: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    return NextResponse.json({ error: 'Missing Supabase server credentials' }, { status: 500 });
  }

  const supabase = createClient(url, key);
  const body = await req.json().catch(() => ({}));
  const project = typeof body?.project === 'string' ? body.project : '';

  const { error } = await supabase
    .from('traffic')
    .insert({ project_name: project, visits: 1 });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return new NextResponse(null, { status: 204 });
}
