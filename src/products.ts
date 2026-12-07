import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import type { Category } from './i18n';
import { fetchShowcase, refKey, type Showcase } from './live';

type Entry = CollectionEntry<'nezka'>['data'];

export interface Product {
  ref: string;
  category: Category;
  brand: string;
  name: Entry['name'];
  size: string;
  pack: string;
  /** Local photo, or the app's photo URL for products the site doesn't have yet. */
  image?: ImageMetadata | string;
  /** Price per box, only when the app publishes prices. */
  price?: number;
}

/** The site's own Nezka list (src/data/products.json), in catalog (Ref.) order. */
const own: (Product & { image: ImageMetadata })[] = (await getCollection('nezka'))
  .map((e) => ({ ...e.data, ref: e.id }))
  .sort((a, b) => Number(a.ref) - Number(b.ref));

/**
 * What the app published, read once per build. Missing (not published yet or unreachable):
 * the site shows its own list, without prices, as before.
 */
export const showcase: Showcase | null = await fetchShowcase();

function merge(list: Product[], live: Showcase | null): Product[] {
  if (!live) return list;
  const byRef = new Map(list.map((p) => [refKey(p.ref), p]));
  // The app decides what is for sale and in which order; the site adds its names and photos.
  return live.items.map((item) => {
    const mine = byRef.get(refKey(item.ref));
    if (mine) return { ...mine, price: item.price };
    // A product the site doesn't know yet: the app's description in both languages.
    return {
      ref: item.ref,
      category: 'other',
      brand: '',
      name: { es: item.description, en: item.description },
      size: item.size,
      pack: item.pack,
      image: item.photoUrl || undefined,
      price: item.price,
    };
  });
}

/** The Nezka products on sale now. */
export const products: Product[] = merge(own, showcase);

/** Products shown on the home page (those still on sale). */
export const featuredRefs = ['02', '26', '70', '11'];
const onSale = new Set(products.map((p) => refKey(p.ref)));
export const featured = featuredRefs.flatMap((ref) =>
  own.filter((p) => refKey(p.ref) === refKey(ref) && onSale.has(refKey(ref))),
);
