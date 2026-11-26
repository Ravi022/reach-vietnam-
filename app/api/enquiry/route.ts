import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

const FIELDS = ['Name', 'Company', 'Email', 'Country', 'Product', 'Quantity / pack count', 'Destination port', 'Packaging', 'Required delivery', 'Message'] as const;
const MAX_LEN = 4000;
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v: unknown) => String(v ?? '').replace(/\r/g, '').trim().slice(0, MAX_LEN);
const oneLine = (v: string) => v.replace(/[\r\n]+/g, ' ');

export async function POST(req: Request) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.ENQUIRY_TO?.trim();
  const cc = process.env.ENQUIRY_CC?.split(',').map(e => e.trim()).filter(Boolean);

  if (!host || !port || !user || !pass || !to) {
    console.error('Enquiry: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, and ENQUIRY_TO must be set in .env');
    return Response.json({ ok: false, error: 'not_configured' }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return Response.json({ ok: false, error: 'bad_request' }, { status: 400 }); }

  // Honeypot: real visitors never fill this field.
  if (clean(body.website)) return Response.json({ ok: true });

  const ip = (req.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
  if (limited(ip)) return Response.json({ ok: false, error: 'rate_limited' }, { status: 429 });

  const data = Object.fromEntries(FIELDS.map(k => [k, clean(body[k])])) as Record<(typeof FIELDS)[number], string>;
  if (!data.Name || !data.Country || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.Email)) {
    return Response.json({ ok: false, error: 'invalid' }, { status: 400 });
  }

  const text = ['REACH VIETNAM — PRODUCT ENQUIRY', '', ...FIELDS.map(k => `${k}: ${data[k] || '—'}`)].join('\n');
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  try {
    await transporter.sendMail({
      from: `"Reach Vietnam Website" <${user}>`,
      to,
      ...(cc?.length ? { cc } : {}),
      replyTo: `"${oneLine(data.Name).replace(/"/g, '')}" <${data.Email}>`,
      subject: oneLine(`Product enquiry — ${data.Product || 'Reach Vietnam sourcing'} — ${data.Name}`),
      text,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error('Enquiry send failed:', err);
    return Response.json({ ok: false, error: 'send_failed' }, { status: 502 });
  }
}
