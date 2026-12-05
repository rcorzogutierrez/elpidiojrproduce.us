import { logger } from 'firebase-functions';
import { defineSecret } from 'firebase-functions/params';
import { onRequest } from 'firebase-functions/v2/https';
import { ALLOWED_ORIGINS, CRM_INTAKE_URL, handleContact } from './contact.js';

/** Key from CRM Lead → Ajustes → Sitios web. Set it with `firebase functions:secrets:set CRM_INTAKE_TOKEN`. */
const CRM_INTAKE_TOKEN = defineSecret('CRM_INTAKE_TOKEN');

/**
 * `POST https://us-central1-web-elpidiojrproduce.cloudfunctions.net/contacto`
 * Receives the site's contact form and forwards it to CRM Lead (see contact.ts).
 */
export const contacto = onRequest(
  {
    region: 'us-central1',
    memory: '256MiB',
    maxInstances: 3,
    timeoutSeconds: 30,
    invoker: 'public',
    secrets: [CRM_INTAKE_TOKEN],
  },
  async (req, res) => {
    try {
      const headers = new Headers();
      for (const [name, value] of Object.entries(req.headers)) {
        if (value !== undefined) headers.set(name, Array.isArray(value) ? value.join(', ') : value);
      }
      const hasBody = req.method !== 'GET' && req.method !== 'HEAD' && req.method !== 'OPTIONS';
      const request = new Request(`https://contacto.local${req.originalUrl || '/'}`, {
        method: req.method,
        headers,
        body: hasBody ? new Uint8Array(req.rawBody ?? Buffer.alloc(0)) : undefined,
      });
      const out = await handleContact(request, {
        CRM_INTAKE_TOKEN: CRM_INTAKE_TOKEN.value(),
        CRM_INTAKE_URL,
        ALLOWED_ORIGINS,
      });
      out.headers.forEach((value, name) => res.setHeader(name, value));
      res.status(out.status).send(Buffer.from(await out.arrayBuffer()));
    } catch (e) {
      logger.error('contacto falló', e);
      res.status(500).json({ ok: false, error: 'internal' });
    }
  },
);
