/**
 * The Nezka showcase that the NezkaWeb app publishes (document `public/nezka` in the app's
 * Firestore, project nezka-web). It holds only the active products, and their price per box
 * when Rafa chooses to show prices. Anyone can read it, with no key, through the Firestore
 * REST API, so the site uses the same code at build time (for Google) and in the browser
 * (to be current to the minute). If it can't be read, the site keeps its own fixed list.
 */
export const SHOWCASE_URL =
  'https://firestore.googleapis.com/v1/projects/nezka-web/databases/(default)/documents/public/nezka';

export interface LiveItem {
  ref: string;
  description: string;
  size: string;
  pack: string;
  /** Boxes per pallet, as typed in the app (empty when not known). */
  pallet: string;
  photoUrl: string;
  /** Price per box, only when prices are shown. */
  price?: number;
  /** For the product's own page (each one only when the app has it). */
  descriptionEs?: string;
  descriptionEn?: string;
  /** Exactly as printed on the pack. */
  ingredients?: string;
  allergens?: Allergen[];
  /** Extra photos: the back of the pack and the case. */
  photoBackUrl?: string;
  photoCaseUrl?: string;
}

/** Allergen codes the app uses (US labels + sesame), in the order they are listed. */
export const ALLERGENS = ['milk', 'egg', 'wheat', 'soy', 'peanut', 'treeNut', 'sesame', 'fish', 'shellfish'] as const;
export type Allergen = (typeof ALLERGENS)[number];

export interface Showcase {
  items: LiveItem[];
  showPrices: boolean;
  /** ISO date-time of the last publication. */
  publishedAt: string;
}

type Value = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  booleanValue?: boolean;
  timestampValue?: string;
  arrayValue?: { values?: Value[] };
  mapValue?: { fields?: Record<string, Value> };
};

const text = (v: Value | undefined) => v?.stringValue ?? '';
const num = (v: Value | undefined) =>
  v?.doubleValue ?? (v?.integerValue !== undefined ? Number(v.integerValue) : undefined);

/** Turns the REST answer into a showcase; null when it is not one. */
export function parseShowcase(doc: unknown): Showcase | null {
  const fields = (doc as { fields?: Record<string, Value> } | null)?.fields;
  if (!fields?.publishedAt?.timestampValue) return null;
  const showPrices = fields.showPrices?.booleanValue === true;
  const items: LiveItem[] = [];
  for (const entry of fields.items?.arrayValue?.values ?? []) {
    const f = entry.mapValue?.fields;
    const ref = text(f?.ref).trim();
    if (!f || !ref) continue;
    const item: LiveItem = {
      ref,
      description: text(f.description),
      size: text(f.size),
      pack: text(f.pack),
      pallet: text(f.pallet).trim(),
      photoUrl: text(f.photoUrl),
    };
    for (const key of ['descriptionEs', 'descriptionEn', 'ingredients'] as const) {
      const value = text(f[key]).trim();
      if (value) item[key] = value;
    }
    const codes = new Set((f.allergens?.arrayValue?.values ?? []).map((v) => v.stringValue));
    const allergens = ALLERGENS.filter((a) => codes.has(a));
    if (allergens.length) item.allergens = allergens;
    for (const key of ['photoBackUrl', 'photoCaseUrl'] as const) {
      const value = text(f[key]);
      if (value.startsWith('https://')) item[key] = value;
    }
    const price = num(f.price);
    if (showPrices && price !== undefined && Number.isFinite(price) && price > 0) item.price = price;
    items.push(item);
  }
  return { items, showPrices, publishedAt: fields.publishedAt.timestampValue };
}

/** Reads the showcase; null when it can't (not published yet, offline, slow). */
export async function fetchShowcase(timeoutMs = 8000): Promise<Showcase | null> {
  try {
    const res = await fetch(SHOWCASE_URL, { signal: AbortSignal.timeout(timeoutMs) });
    if (!res.ok) return null;
    return parseShowcase(await res.json());
  } catch {
    return null;
  }
}

/** Refs compare like the app does: "07" is the same product as "7". */
export function refKey(ref: string): string {
  const r = ref.trim().toLowerCase();
  return /^\d+$/.test(r) ? String(Number(r)) : r;
}

/** "7 dic 2026" / "Dec 7, 2026", in Miami time. */
export function formatDate(iso: string, lang: 'es' | 'en'): string {
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-US' : 'en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'America/New_York',
  }).format(new Date(iso));
}

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
export function formatPrice(value: number): string {
  return usd.format(value);
}
