# Función del formulario de contacto

El formulario "Escríbanos" de la página manda los datos a la Firebase Function `contacto`
(proyecto `web-elpidiojrproduce`), y la función los pasa a **CRM Lead**
(`POST https://crm-lead-follow-up.web.app/api/intake`) con la clave del sitio. En el CRM aparece un
**negocio nuevo** (origen *Web*) con la próxima acción "Llamar" para ahora. Si el contacto ya existe
(mismo correo o teléfono), se agrega a ese contacto.

El **cotizador de /nezka** (`src/components/QuoteBuilder.astro`) usa esta misma función: manda la
cotización como mensaje (una línea por producto, con el total) y *Le interesa* = "Cotización Nezka".
No hace falta volver a publicar la función ni cambiar el CRM.

La clave del CRM no puede ir en el HTML: con ella cualquiera podría crear negocios. Por eso vive en
la función como secreto de Firebase (Secret Manager).

Qué revisa antes de enviar:

- Que el envío venga de la página (`ALLOWED_ORIGINS` en `src/contact.ts`, más las vistas previas de Firebase).
- Campo trampa oculto y tiempo mínimo de 3 segundos en la página: a los bots se les responde "ok" sin enviar nada.
- Los mismos límites que el CRM (nombre, teléfono o correo, largo de cada campo). El CRM además limita a 30 envíos por minuto.

## Puesta en marcha (una sola vez)

Hace falta el plan Blaze en `web-elpidiojrproduce` y la CLI de Firebase (`npm i -g firebase-tools`, `firebase login`).

1. **Clave del CRM.** En CRM Lead, como admin: **Ajustes → Sitios web → Conectar un sitio**. Nombre
   `elpidiojrproduce.us`, elige quién recibe los negocios y pulsa *Crear clave*. Cópiala, solo se muestra una vez.
2. **Guardar la clave y publicar la función**, desde la raíz del repo:

   ```sh
   npm --prefix functions ci
   firebase functions:secrets:set CRM_INTAKE_TOKEN   # pega la clave cuando la pida
   firebase deploy --only functions
   ```

   La función queda en `https://us-central1-web-elpidiojrproduce.cloudfunctions.net/contacto`.
3. **Mostrar el formulario.** En GitHub, **Settings → Secrets and variables → Actions → Variables → New repository variable**:
   `PUBLIC_CONTACT_ENDPOINT` = `https://us-central1-web-elpidiojrproduce.cloudfunctions.net/contacto`.
   Luego vuelve a publicar la página (**Actions → Deploy → Run workflow**). Sin esa variable la página no muestra el formulario.

Si cambias el código de `functions/`, vuelve a correr `firebase deploy --only functions`. Si la clave se
filtra, crea otra en el CRM, desactiva la vieja y repite `functions:secrets:set` y el deploy.

## Probar

```sh
cd functions
npm install
npm test        # pruebas sin red
npm run build
```

El negocio de prueba aparece en *Hoy* del responsable en el CRM; bórralo después desde su ficha.
