import { getCollection, type CollectionEntry } from 'astro:content';

export type Product = CollectionEntry<'nezka'>['data'] & { ref: string };

/** The Nezka catalog with photos, in catalog (Ref.) order. */
export const products: Product[] = (await getCollection('nezka'))
  .map((e) => ({ ...e.data, ref: e.id }))
  .sort((a, b) => Number(a.ref) - Number(b.ref));

/** Products shown on the home page. */
export const featuredRefs = ['02', '26', '70', '11'];
export const featured = featuredRefs.map((ref) => products.find((p) => p.ref === ref)!);
