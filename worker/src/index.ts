/**
 * Contact form → CRM Lead.
 *
 * The static site posts the form here as JSON. This Worker checks it (honeypot, time on page,
 * optional Turnstile) and forwards it to CRM Lead's `POST /api/intake` with the site key, which
 * lives only here as a secret. The CRM creates the contact and a new deal with "Llamar" for now.
 */

export interface Env {
  CRM_INTAKE_TOKEN: string;
  CRM_INTAKE_URL: string;
  ALLOWED_ORIGINS: string;
  TURNSTILE_SECRET?: string;
}

/** Fields the CRM accepts, with its limits (crm-lead functions/src/intake-core.ts). */
const LIMITS = {
  name: 120,
  email: 160,
  phone: 40,
  company: 120,
  interest: 120,
  message: 2000,
  page: 300,
  utmSource: 100,
  utmMedium: 100,
  utmCampaign: 100,
} as const;
type Field = keyof typeof LIMITS;

const ID = /^[A-Za-z0-9_-]{1,64}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** Firebase preview channels of this project: web-elpidiojrproduce--<channel>.web.app */
const PREVIEW = /^https:\/\/web-elpidiojrproduce--[a-z0-9-]+\.web\.app$/;
/** A person takes longer than this to fill the form. */
const MIN_FILL_MS = 3000;

export function isAllowedOrigin(origin: string | null, allowed: string): boolean {
  if (!origin) return false;
  const list = allowed.split(',').map((o) => o.trim()).filter(Boolean);
  return list.includes(origin) || PREVIEW.test(origin);
}

function json(body: unknown, status: number, origin: string | null): Response {
  const headers: Record<string, string> = {
    'content-type': 'application/json',
    'cache-control': 'no-store',
    vary: 'Origin',
  };
  if (origin) headers['access-control-allow-origin'] = origin;
  return new Response(JSON.stringify(body), { status, headers });
}

const str = (v: unknown) => (typeof v === 'string' ? v : '');

export type Check = { ok: true; data: Record<Field, string> & { submissionId: string } } | { ok: false; error: string };

/** Cleans the form and applies the same rules as the CRM, so the visitor sees which field to fix. */
export function checkForm(src: Record<string, unknown>): Check {
  const data = {} as Record<Field, string> & { submissionId: string };
  for (const key of Object.keys(LIMITS) as Field[]) {
    const value = str(src[key])
      .replace(key === 'message' ? /[\u0000-\u0009\u000B-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, ' ')
      .trim();
    if (value.length > LIMITS[key]) return { ok: false, error: key };
    data[key] = value;
  }
  data.email = data.email.toLowerCase();
  data.submissionId = str(src.submissionId);
  if (data.name.length < 2) return { ok: false, error: 'name' };
  if (data.email && !EMAIL.test(data.email)) return { ok: false, error: 'email' };
  if (data.phone && data.phone.replace(/\D/g, '').length < 6) return { ok: false, error: 'phone' };
  if (!data.email && !data.phone) return { ok: false, error: 'contact' };
  if (!ID.test(data.submissionId)) return { ok: false, error: 'submissionId' };
  if (data.page && !/^https?:\/\//i.test(data.page)) data.page = '';
  return { ok: true, data };
}

async function turnstileOk(secret: string, token: string, ip: string | null): Promise<boolean> {
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set('remoteip', ip);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const out = (await res.json().catch(() => ({}))) as { success?: boolean };
  return out.success === true;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get('origin');
    const allowed = isAllowedOrigin(origin, env.ALLOWED_ORIGINS);

    if (request.method === 'OPTIONS') {
      if (!allowed) return new Response(null, { status: 403 });
      return new Response(null, {
        status: 204,
        headers: {
          'access-control-allow-origin': origin!,
          'access-control-allow-methods': 'POST, OPTIONS',
          'access-control-allow-headers': 'content-type',
          'access-control-max-age': '86400',
          vary: 'Origin',
        },
      });
    }
    if (!allowed) return json({ ok: false, error: 'origin' }, 403, null);
    if (request.method !== 'POST') return json({ ok: false, error: 'method' }, 405, origin);
    if (!request.headers.get('content-type')?.includes('application/json')) {
      return json({ ok: false, error: 'content-type' }, 415, origin);
    }

    const raw = await request.text();
    if (raw.length > 16 * 1024) return json({ ok: false, error: 'too-large' }, 413, origin);
    let body: Record<string, unknown>;
    try {
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('body');
      body = parsed as Record<string, unknown>;
    } catch {
      return json({ ok: false, error: 'body' }, 400, origin);
    }

    // Bots fill the hidden field or submit instantly: pretend it worked so they learn nothing.
    const startedAt = Number(body.startedAt);
    if (str(body.website) || !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
      return json({ ok: true }, 200, origin);
    }

    if (env.TURNSTILE_SECRET) {
      const ip = request.headers.get('cf-connecting-ip');
      if (!(await turnstileOk(env.TURNSTILE_SECRET, str(body.turnstile), ip))) {
        return json({ ok: false, error: 'captcha' }, 403, origin);
      }
    }

    const form = checkForm(body);
    if (!form.ok) return json({ ok: false, error: form.error }, 400, origin);
    if (!env.CRM_INTAKE_TOKEN) {
      console.error('CRM_INTAKE_TOKEN is not set');
      return json({ ok: false, error: 'config' }, 500, origin);
    }

    let res: Response;
    try {
      res = await fetch(env.CRM_INTAKE_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json', authorization: `Bearer ${env.CRM_INTAKE_TOKEN}` },
        body: JSON.stringify(form.data),
      });
    } catch (e) {
      console.error('CRM unreachable', e);
      return json({ ok: false, error: 'crm' }, 502, origin);
    }
    if (res.ok) return json({ ok: true }, 200, origin);

    const out = (await res.json().catch(() => ({}))) as { error?: string };
    console.error('CRM rejected the form', res.status, out.error);
    // A field the CRM did not like: tell the page which one. Anything else is our problem, not the visitor's.
    if (res.status === 400 && out.error?.startsWith('invalid:')) {
      return json({ ok: false, error: out.error.slice('invalid:'.length) }, 400, origin);
    }
    if (res.status === 429) return json({ ok: false, error: 'busy' }, 429, origin);
    return json({ ok: false, error: 'crm' }, 502, origin);
  },
};
