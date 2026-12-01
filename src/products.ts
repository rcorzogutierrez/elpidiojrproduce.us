import type { ImageMetadata } from 'astro';
import data from './data/products.json';
import type { Category } from './i18n';

export interface Product {
  ref: string;
  category: Category;
  brand: string;
  name: { es: string; en: string };
  size: string;
  pack: string;
  image: ImageMetadata;
}

const images = import.meta.glob<{ default: ImageMetadata }>('./assets/products/*.png', {
  eager: true,
});

/** The public catalog: every product with its photo, in catalog (Ref.) order. */
export const products: Product[] = data.map((p) => {
  const image = images[`./assets/products/${p.ref}.png`]?.default;
  if (!image) throw new Error(`Missing photo for product ${p.ref}`);
  return { ...p, category: p.category as Category, image };
});

/** Products shown on the home page, one or two per category. */
export const featuredRefs = ['02', '26', '70', '11', '100', '79', '64', '62'];
export const featured = featuredRefs.map((ref) => products.find((p) => p.ref === ref)!);
