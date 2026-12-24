import { readLead } from '@/lib/lead';

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (body?.website) return Response.json({ ok: true }); // пастка для ботів
  const lead = readLead(body);
  if (!lead) return Response.json({ ok: false, error: 'invalid' }, { status: 400 });
  const url = process.env.LEADS_WEBHOOK_URL;
  if (!url) return Response.json({ ok: false, error: 'not_configured' }, { status: 503 });
  try {
    const r = await fetch(url, {
      method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(12000),
      body: JSON.stringify({ ...lead, page: 'Франція', secret: process.env.LEADS_SECRET || '' }),
    });
    const j = await r.json().catch(() => null);
    if (!r.ok || j?.ok !== true) throw new Error('webhook ' + r.status);
    return Response.json({ ok: true });
  } catch (e) {
    console.error('lead failed', (e as Error).message); // без даних гостя в логах
    return Response.json({ ok: false, error: 'failed' }, { status: 502 });
  }
}
