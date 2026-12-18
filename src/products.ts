import { getCollection, type CollectionEntry } from "astro:content";
import type { ImageMetadata } from "astro";
import type { Category } from "./i18n";
import { fetchShowcase, refKey, type Showcase } from "./live";

type Entry = CollectionEntry<"nezka">["data"];

export interface Product {
  ref: string;
  category: Category;
  brand: string;
  name: Entry["name"];
  size: string;
  pack: string;
  /** Boxes per pallet, from the app (empty when not known). */
  pallet: string;
  /** The app's photo when it has one (so new photos show up), otherwise the site's own. */
  image?: ImageMetadata | string;
  /** Price per box, only when the app publishes prices. */
  price?: number;
}

/** The site's own Nezka list (src/data/products.json), in catalog (Ref.) order. */
const own: (Product & { image: ImageMetadata })[] = (
  await getCollection("nezka")
)
  .map((e) => ({ ...e.data, ref: e.id, pallet: "" }))
  .sort((a, b) => Number(a.ref) - Number(b.ref));

/**
 * What the app published, read once per build. Missing (not published yet or unreachable):
 * the site shows its own list, without prices, as before.
 */
export const showcase: Showcase | null = await fetchShowcase();

/** The numbers in a size ("2.72 kg (96 oz)" → 2.72, 96), to tell two products apart. */
function sizeNumbers(size: string): number[] {
  return (size.replace(/,/g, "").match(/\d+(\.\d+)?/g) ?? []).map(Number);
}

/**
 * True when the site's entry is a different product than the app's under the same Ref.
 * (the app renumbered it): both sizes have numbers and they share none.
 */
function isOtherProduct(mine: Product, item: { size: string }): boolean {
  const a = sizeNumbers(mine.size);
  const b = sizeNumbers(item.size);
  return a.length > 0 && b.length > 0 && !a.some((n) => b.includes(n));
}

function merge(list: Product[], live: Showcase | null): Product[] {
  if (!live) return list;
  const byRef = new Map(list.map((p) => [refKey(p.ref), p]));
  // The app decides what is for sale, in which order, and with which photo; the site adds its
  // names in both languages, and its own photo when the app has none.
  return live.items.map((item) => {
    const mine = byRef.get(refKey(item.ref));
    if (mine && !isOtherProduct(mine, item))
      return { ...mine, image: item.photoUrl || mine.image, price: item.price, pallet: item.pallet };
    // A product the site doesn't know yet (or knows under another Ref.): the app's description.
    return {
      ref: item.ref,
      category: "other",
      brand: "",
      name: { es: item.description, en: item.description },
      size: item.size,
      pack: item.pack,
      pallet: item.pallet,
      image: item.photoUrl || undefined,
      price: item.price,
    };
  });
}

/** The Nezka products on sale now. */
export const products: Product[] = merge(own, showcase);

/** Products shown on the home page (those still on sale). */
export const featuredRefs = ["02", "26", "70", "11"];
const onSale = new Set(products.map((p) => refKey(p.ref)));
// These keep the site's own cut-out photos, which sit on the gold panel without a white box.
export const featured = featuredRefs.flatMap((ref) =>
  own.filter((p) => refKey(p.ref) === refKey(ref) && onSale.has(refKey(ref))),
);
