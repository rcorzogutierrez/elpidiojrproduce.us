import { getCollection, type CollectionEntry } from "astro:content";
import type { ImageMetadata } from "astro";
import type { Category } from "./i18n";
import { fetchShowcase, refKey, type LiveItem, type Showcase } from "./live";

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
  /** Address of the product's own page, without the language prefix: "wafer-strawberry-80g". */
  slug: string;
  /** What the product's page shows besides the card, as the app publishes it. */
  page: Pick<
    LiveItem,
    "descriptionEs" | "descriptionEn" | "ingredients" | "allergens" | "photoBackUrl" | "photoCaseUrl"
  >;
}

/** "Nezka Strawberry Wafer", "80 g" → "nezka-strawberry-wafer-80g"; accents and symbols dropped. */
export function slugOf(name: string, size: string): string {
  const clean = (s: string) =>
    s
      .toLowerCase()
      .replace(/×/g, "x")
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .replace(/[^a-z0-9.]+/g, "-");
  // Only the first measure of the size ("3.52 oz (100 g)" → "3.52oz"), written together.
  const measure = clean(size.split("(")[0]).replace(/-/g, "").replace(/\./g, "-");
  return [clean(name).replace(/\./g, "-"), measure]
    .join("-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Address of a product's page: /nezka/<slug> or /en/nezka/<slug>. */
export function pagePath(slug: string, lang: "es" | "en"): string {
  return `${lang === "en" ? "/en" : ""}/nezka/${slug}`;
}

/** One slug per product; a repeated one gets the Ref. at the end. */
function withSlugs(list: Omit<Product, "slug">[]): Product[] {
  const seen = new Set<string>();
  return list.map((p) => {
    let slug = slugOf([p.brand, p.name.en].filter(Boolean).join(" "), p.size) || `ref-${refKey(p.ref)}`;
    if (seen.has(slug)) slug = `${slug}-${refKey(p.ref)}`;
    seen.add(slug);
    return { ...p, slug };
  });
}

function pageOf(item: LiveItem): Product["page"] {
  const { descriptionEs, descriptionEn, ingredients, allergens, photoBackUrl, photoCaseUrl } = item;
  return { descriptionEs, descriptionEn, ingredients, allergens, photoBackUrl, photoCaseUrl };
}

/** The site's own Nezka list (src/data/products.json), in catalog (Ref.) order. */
const own: (Omit<Product, "slug"> & { image: ImageMetadata })[] = (
  await getCollection("nezka")
)
  .map((e) => ({ ...e.data, ref: e.id, pallet: "", page: {} }))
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
function isOtherProduct(mine: { size: string }, item: { size: string }): boolean {
  const a = sizeNumbers(mine.size);
  const b = sizeNumbers(item.size);
  return a.length > 0 && b.length > 0 && !a.some((n) => b.includes(n));
}

function merge(list: Omit<Product, "slug">[], live: Showcase | null): Omit<Product, "slug">[] {
  if (!live) return list;
  const byRef = new Map(list.map((p) => [refKey(p.ref), p]));
  // The app decides what is for sale, in which order, and with which photo; the site adds its
  // names in both languages, and its own photo when the app has none.
  return live.items.map((item) => {
    const mine = byRef.get(refKey(item.ref));
    if (mine && !isOtherProduct(mine, item))
      return {
        ...mine,
        image: item.photoUrl || mine.image,
        price: item.price,
        pallet: item.pallet,
        page: pageOf(item),
      };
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
      page: pageOf(item),
    };
  });
}

/** The Nezka products on sale now. */
export const products: Product[] = withSlugs(merge(own, showcase));

/** Products shown on the home page (those still on sale). */
export const featuredRefs = ["02", "26", "70", "11"];
const onSale = new Set(products.map((p) => refKey(p.ref)));
// These keep the site's own cut-out photos, which sit on the gold panel without a white box.
export const featured = featuredRefs.flatMap((ref) =>
  own.filter((p) => refKey(p.ref) === refKey(ref) && onSale.has(refKey(ref))),
);
