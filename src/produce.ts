import type { ImageMetadata } from 'astro';
import data from './data/produce.json';
import type { ProduceCategory } from './i18n';

export interface ProduceItem {
  id: string;
  category: ProduceCategory;
  name: { es: string; en: string };
  featured: boolean;
  /** Photo at src/assets/produce/<id>.(png|jpg|webp), when there is one. */
  image?: ImageMetadata;
}

const images = import.meta.glob<{ default: ImageMetadata }>('./assets/produce/*.{png,jpg,jpeg,webp}', {
  eager: true,
});
const photoFor = (id: string) =>
  Object.entries(images).find(([path]) => path.replace(/^.*\/|\.\w+$/g, '') === id)?.[1].default;

/** The produce list, in the order of src/data/produce.json. */
export const produce: ProduceItem[] = data.map((p) => ({
  ...p,
  category: p.category as ProduceCategory,
  image: photoFor(p.id),
}));

export const featuredProduce = produce.filter((p) => p.featured);
