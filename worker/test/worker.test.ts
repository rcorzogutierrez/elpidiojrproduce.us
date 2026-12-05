import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker, { checkForm, isAllowedOrigin, type Env } from '../src/index.ts';

const env: Env = {
  CRM_INTAKE_TOKEN: 'tenant.key.secret',
  CRM_INTAKE_URL: 'https://crm.test/api/intake',
  ALLOWED_ORIGINS: 'https://elpidiojrproduce.us,http://localhost:4321',
};
const ORIGIN = 'https://elpidiojrproduce.us';

const form = (extra: Record<string, unknown> = {}) => ({
  name: 'Bodega La Esquina',
  phone: '305-555-1234',
  email: '',
  company: 'La Esquina',
  interest: 'Produce',
  message: 'Cajas de lechuga',
  page: 'https://elpidiojrproduce.us/',
  website: '',
  startedAt: Date.now() - 10_000,
  submissionId: '3b1f6c1e-1d1a-4c1e-9a0b-1234567890ab',
  ...extra,
});

const post = (body: unknown, origin = ORIGIN) =>
  new Request('https://worker.test/', {
    method: 'POST',
    headers: { origin, 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });

function mockFetch(status: number, body: unknown) {
  const calls: { url: string; init: RequestInit }[] = [];
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    calls.push({ url, init });
    return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
  }) as typeof fetch;
  return calls;
}

test('origins', () => {
  assert.ok(isAllowedOrigin(ORIGIN, env.ALLOWED_ORIGINS));
  assert.ok(isAllowedOrigin('https://web-elpidiojrproduce--pr8-abc.web.app', env.ALLOWED_ORIGINS));
  assert.ok(!isAllowedOrigin('https://evil.example', env.ALLOWED_ORIGINS));
  assert.ok(!isAllowedOrigin(null, env.ALLOWED_ORIGINS));
});

test('checkForm needs a name and a phone or email', () => {
  assert.equal(checkForm(form({ name: 'A' })).ok, false);
  assert.deepEqual(checkForm(form({ phone: '', email: '' })), { ok: false, error: 'contact' });
  assert.deepEqual(checkForm(form({ phone: '', email: 'malo' })), { ok: false, error: 'email' });
  const ok = checkForm(form({ email: ' Ana@Ejemplo.COM ' }));
  assert.ok(ok.ok && ok.data.email === 'ana@ejemplo.com');
});

test('forwards a good form to the CRM with the key', async () => {
  const calls = mockFetch(201, { ok: true, id: 'x', leadId: 'y' });
  const res = await worker.fetch(post(form()), env);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('access-control-allow-origin'), ORIGIN);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, env.CRM_INTAKE_URL);
  assert.equal((calls[0].init.headers as Record<string, string>).authorization, 'Bearer tenant.key.secret');
  const sent = JSON.parse(String(calls[0].init.body));
  assert.equal(sent.name, 'Bodega La Esquina');
  assert.equal(sent.submissionId, form().submissionId);
  assert.equal(sent.website, undefined);
});

test('bots get a fake ok and nothing reaches the CRM', async () => {
  const calls = mockFetch(201, {});
  assert.equal((await worker.fetch(post(form({ website: 'spam.com' })), env)).status, 200);
  assert.equal((await worker.fetch(post(form({ startedAt: Date.now() })), env)).status, 200);
  assert.equal(calls.length, 0);
});

test('other sites are refused', async () => {
  const calls = mockFetch(201, {});
  const res = await worker.fetch(post(form(), 'https://evil.example'), env);
  assert.equal(res.status, 403);
  assert.equal(calls.length, 0);
});

test('CRM field errors reach the page, other errors do not leak', async () => {
  mockFetch(400, { ok: false, error: 'invalid:phone' });
  const bad = await worker.fetch(post(form()), env);
  assert.equal(bad.status, 400);
  assert.deepEqual(await bad.json(), { ok: false, error: 'phone' });

  mockFetch(401, { ok: false, error: 'token' });
  const down = await worker.fetch(post(form()), env);
  assert.equal(down.status, 502);
  assert.deepEqual(await down.json(), { ok: false, error: 'crm' });
});

test('turnstile is checked when its secret is set', async () => {
  const calls = mockFetch(200, { success: false });
  const res = await worker.fetch(post(form({ turnstile: 'tok' })), { ...env, TURNSTILE_SECRET: 's' });
  assert.equal(res.status, 403);
  assert.equal(calls.length, 1);
  assert.match(calls[0].url, /turnstile/);
});

test('preflight', async () => {
  const res = await worker.fetch(new Request('https://worker.test/', { method: 'OPTIONS', headers: { origin: ORIGIN } }), env);
  assert.equal(res.status, 204);
  assert.equal(res.headers.get('access-control-allow-origin'), ORIGIN);
});
