import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories, produceCategories } from './i18n';

const name = z.object({ es: z.string().min(1), en: z.string().min(1) });

/** Fresh produce, the site's main catalog (src/data/produce.json). */
const produce = defineCollection({
  loader: file('src/data/produce.json'),
  schema: ({ image }) =>
    z.object({
      category: z.enum(produceCategories),
      name,
      /** Shown on the home page. */
      featured: z.boolean().default(false),
      /** Optional photo, relative to the JSON file (e.g. "../assets/produce/cilantro.jpg"). */
      image: image().optional(),
    }),
});

/** Nezka groceries (src/data/products.json); the id is the catalog Ref. */
const nezka = defineCollection({
  loader: file('src/data/products.json'),
  schema: ({ image }) =>
    z.object({
      category: z.enum(categories),
      brand: z.string(),
      name,
      size: z.string(),
      pack: z.string(),
      image: image(),
    }),
});

export const collections = { produce, nezka };
