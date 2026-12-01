# elpidiojrproduce.us

Página web pública de **Elpidio Jr. Produce Co.** (Miami, FL), en español (por defecto) e inglés.
El contenido principal es el **produce fresco**. Los víveres Nezka van en una sección aparte.

- **Astro 5** genera páginas HTML estáticas: `/` (inicio), `/productos` (produce), `/nezka` (víveres Nezka) y las mismas en inglés bajo `/en`.
- **Tailwind v4**, tipografía Figtree e iconos Lucide, con la misma marca que la app Nezka.
- **Firebase Hosting**, proyecto `web-elpidiojrproduce` (plan gratis).

## Comandos

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # revisa tipos y construye en dist/
```

## Dónde se cambia cada cosa

| Qué | Archivo |
| --- | --- |
| Textos en español e inglés, teléfono, dirección y correo | `src/i18n.ts` |
| Produce (nombre ES/EN, categoría, `featured` = sale en el inicio) | `src/data/produce.json` |
| Fotos de produce (`<id>.jpg/png/webp`, opcional; sin foto se muestra un icono) | `src/assets/produce/` |
| Productos Nezka (nombre ES/EN, categoría, tamaño, caja) | `src/data/products.json` |
| Fotos Nezka (`<Ref>.png`, fondo blanco) | `src/assets/products/` |
| Colores y estilos compartidos | `src/styles/global.css` |
| Páginas | `src/views/Home.astro`, `src/views/Catalog.astro` |

Para agregar produce, añade una fila a `produce.json` con un `id` sin acentos (por ejemplo `lechuga-romana`). Si tiene foto, guárdala como `src/assets/produce/<id>.jpg`.
Para agregar un producto Nezka, añade su fila a `products.json` con su Ref. y pon la foto como
`src/assets/products/<Ref>.png`. Astro la convierte a WebP en el tamaño justo. La página no muestra precios.

## SEO

Cada página trae título y descripción propios, URL canónica, `hreflang` es/en, Open Graph
(`public/og-image.png`) y datos estructurados `WholesaleStore`. También se generan `sitemap-index.xml` y `robots.txt`.

## Publicación

`.github/workflows/deploy.yml`:

- **En cada PR** construye la página y publica una vista previa temporal (7 días), y deja el enlace en el PR.
- **Al hacer merge a `main`** publica la página en vivo.

Para publicar necesita el secreto `FIREBASE_SERVICE_ACCOUNT` en GitHub:

1. En Firebase, abre **Configuración del proyecto** y luego **Cuentas de servicio**. Ahí dale a **Generar nueva clave privada** y se descarga un archivo `.json`.
2. En GitHub, abre este repo y ve a **Settings → Secrets and variables → Actions → New repository secret**. Ponle de nombre `FIREBASE_SERVICE_ACCOUNT` y pega todo el contenido del `.json`.

## Dominio (Cloudflare → Firebase)

1. En Firebase, ve a **Hosting → Agregar dominio personalizado** y pon `elpidiojrproduce.us`. Después agrega `www.elpidiojrproduce.us`, configurado para redirigir al principal.
2. En Cloudflare, ve a **DNS → Records**. Borra los registros A, AAAA y CNAME que ya existan para `@` y `www`, y crea los que te muestra Firebase.
   Cada registro tiene que quedar con la **nube gris ("DNS only")**.
3. Vuelve a Firebase y dale a **Verificar**. El certificado HTTPS puede tardar de minutos a 24 horas.
