# Worker del formulario de contacto

El formulario "Escríbanos" de la página manda los datos a este Worker de Cloudflare, y el Worker
los pasa a **CRM Lead** (`POST https://crm-lead-follow-up.web.app/api/intake`) con la clave del sitio.
En el CRM aparece un **negocio nuevo** (origen *Web*) con la próxima acción "Llamar" para ahora.

¿Por qué un Worker? La página es estática en el plan gratis de Firebase y la clave del CRM no puede
ir en el HTML: con ella cualquiera podría crear negocios. El Worker la guarda como secreto.

Qué revisa antes de enviar:

- Que el envío venga de la página (`ALLOWED_ORIGINS` en `wrangler.toml`, más las vistas previas de Firebase).
- Campo trampa oculto y tiempo mínimo de 3 segundos en la página: a los bots se les responde "ok" sin enviar nada.
- Cloudflare Turnstile, solo si existe el secreto `TURNSTILE_SECRET`.
- Los mismos límites que el CRM (nombre, teléfono o correo, largo de cada campo).

## Puesta en marcha (una sola vez)

1. **Clave del CRM.** En CRM Lead, como admin: **Ajustes → Sitios web → Conectar un sitio**. Nombre
   `elpidiojrproduce.us`, elige quién recibe los negocios y pulsa *Crear clave*. Cópiala, solo se muestra una vez.
2. **Cloudflare.** En el panel de Cloudflare copia el **Account ID** (columna derecha de la página de inicio
   de la cuenta). Luego, en **My Profile → API Tokens → Create Token**, usa la plantilla
   **Edit Cloudflare Workers** y copia el token.
3. **Secretos en GitHub.** En este repo, **Settings → Secrets and variables → Actions → New repository secret**:
   `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` y `CRM_INTAKE_TOKEN` (la clave del paso 1).
4. **Publicar el Worker.** En **Actions → Worker del formulario → Run workflow** (o al hacer merge de un
   cambio en `worker/`). Al terminar, el registro muestra su dirección, del tipo
   `https://elpidio-contacto.<tu-subdominio>.workers.dev`.
5. **Mostrar el formulario.** En **Settings → Secrets and variables → Actions → Variables**, crea
   `PUBLIC_CONTACT_ENDPOINT` con esa dirección y vuelve a publicar la página (**Actions → Deploy → Run workflow**).
   Sin esa variable la página no muestra el formulario.

### Opcional: Turnstile (anti-spam de Cloudflare)

En Cloudflare → **Turnstile → Add widget**, dominio `elpidiojrproduce.us`. Guarda la *site key* como
variable `PUBLIC_TURNSTILE_SITEKEY` y la *secret key* como secreto `TURNSTILE_SECRET`, y publica los dos
(Worker y página).

## Probar

```sh
cd worker
npm install
npm test          # pruebas sin red
npx wrangler dev  # Worker local en http://localhost:8787 (pon la clave en worker/.dev.vars)
```

En la raíz, `PUBLIC_CONTACT_ENDPOINT=http://localhost:8787 npm run dev` muestra el formulario conectado al Worker local.
El negocio de prueba aparece en *Hoy* del responsable en el CRM; bórralo después desde su ficha.
