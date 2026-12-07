// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://elpidiojrproduce.us',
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
    sitemap({
      i18n: { defaultLocale: 'es', locales: { es: 'es-US', en: 'en-US' } },
    }),
  ],
  // Photos of products published from the app that the site doesn't have yet (see src/products.ts).
  image: { domains: ['firebasestorage.googleapis.com'] },
  vite: { plugins: [tailwindcss()] },
});
