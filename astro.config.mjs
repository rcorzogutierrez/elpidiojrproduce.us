// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import trimPhotos from './src/trim-photos';

const SITE = 'https://elpidiojrproduce.us';
// Spanish page, English page. Slugs differ (/productos, /en/products), so the pairs are listed by hand.
const PAGE_PAIRS = [
  ['/', '/en'],
  ['/productos', '/en/products'],
  ['/nezka', '/en/nezka'],
  ['/distribuidores', '/en/distributors'],
];

export default defineConfig({
  site: SITE,
  trailingSlash: 'never',
  build: { format: 'file' },
  // Links are fetched ahead when the visitor hovers or touches them, so pages open instantly.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // Figtree (OFL) ships with the site from src/assets/fonts; Astro adds preload links and a size-matched fallback.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Figtree',
      cssVariable: '--font-figtree',
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/figtree-latin-wght-normal.woff2'], weight: '300 900', style: 'normal' },
        ],
      },
    },
  ],
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    // The app's photos cut to the product with the same small margin (src/trim-photos.ts).
    trimPhotos(),
    // Each page lists its Spanish and English versions, the same hreflang links as the page head (Base.astro).
    sitemap({
      serialize(item) {
        const path = new URL(item.url).pathname.replace(/\/$/, '') || '/';
        // A product's page has the same slug in both languages: /nezka/x and /en/nezka/x.
        const product = path.match(/^(?:\/en)?\/nezka\/([^/]+)$/);
        const pair = product
          ? [`/nezka/${product[1]}`, `/en/nezka/${product[1]}`]
          : PAGE_PAIRS.find(([es, en]) => es === path || en === path);
        if (!pair) return item;
        const [es, en] = pair.map((p) => SITE + (p === '/' ? '/' : p));
        item.links = [
          { lang: 'es', url: es },
          { lang: 'en', url: en },
          { lang: 'x-default', url: es },
        ];
        return item;
      },
    }),
  ],
  // Photos of products published from the app that the site doesn't have yet (see src/products.ts).
  image: { domains: ['firebasestorage.googleapis.com'] },
  vite: { plugins: [tailwindcss()] },
});
