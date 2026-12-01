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
  // Figtree and Saira (both OFL) ship with the site from src/assets/fonts; Astro adds preload links and a size-matched fallback.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Figtree',
      cssVariable: '--font-figtree',
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/figtree-latin-wght-normal.woff2'], weight: '300 900', style: 'normal' },
          { src: ['./src/assets/fonts/figtree-latin-wght-italic.woff2'], weight: '300 900', style: 'italic' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Saira',
      cssVariable: '--font-saira',
      fallbacks: ['Arial Narrow', 'sans-serif'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/saira-latin-standard-italic.woff2'], weight: '100 900', stretch: '50% 125%', style: 'italic' },
          { src: ['./src/assets/fonts/saira-latin-standard-normal.woff2'], weight: '100 900', stretch: '50% 125%', style: 'normal' },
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
  vite: { plugins: [tailwindcss()] },
});
