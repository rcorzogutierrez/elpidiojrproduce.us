/**
 * The Nezka quote: what a visitor picked on /nezka (cases per product) and the text that goes to
 * the CRM. It travels through the same `contacto` function as the contact form, so the CRM needs
 * no change: the quote is the lead's message, one line per product. Always in Spanish, because
 * the CRM is in Spanish whatever the page language.
 */

export interface QuoteLine {
  ref: string;
  /** Spanish name with size, as Rafa reads it in the CRM. */
  name: string;
  boxes: number;
  /** Whole pallets, when the visitor bought this product by the pallet (boxes = pallets × per pallet). */
  pallets?: number;
  /** Price per box when the site shows prices. */
  price?: number;
}

/** The CRM keeps up to 2000 characters in the message (crm-lead intake). */
export const MESSAGE_LIMIT = 2000;
export const MAX_BOXES = 9999;

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const money = (n: number) => usd.format(n);
const cajas = (n: number) => (n === 1 ? '1 caja' : `${n} cajas`);

export function totals(lines: QuoteLine[]): { products: number; boxes: number; total: number; priced: boolean } {
  let boxes = 0;
  let total = 0;
  let priced = lines.length > 0;
  for (const l of lines) {
    boxes += l.boxes;
    if (l.price === undefined) priced = false;
    else total += l.price * l.boxes;
  }
  return { products: lines.length, boxes, total: Math.round(total * 100) / 100, priced };
}

function lineText(l: QuoteLine): string {
  const unit = l.pallets ? `${cajas(l.boxes)} (${l.pallets === 1 ? '1 pallet' : `${l.pallets} pallets`})` : cajas(l.boxes);
  const head = `${unit} · Ref. ${l.ref} ${l.name}`;
  return l.price === undefined ? head : `${head} · ${money(l.price)} = ${money(l.price * l.boxes)}`;
}

/** Text for the CRM. `prices` says whether the visitor saw prices. Never longer than MESSAGE_LIMIT. */
export function quoteMessage(lines: QuoteLine[], prices: boolean, note: string): string {
  const t = totals(lines);
  const anyPrice = prices && lines.some((l) => l.price !== undefined);
  const head = anyPrice ? 'COTIZACIÓN WEB (aproximada)' : 'PEDIDO DE PRECIOS (web)';
  const missing = anyPrice && !t.priced ? ' (sin los productos sin precio)' : '';
  const tail = [
    anyPrice ? `Total: ${cajas(t.boxes)} · ${money(t.total)}${missing}` : `Total: ${cajas(t.boxes)}`,
    anyPrice ? 'Precios FOB Miami, FL. Delivery no incluido.' : 'Delivery no incluido.',
  ];
  const cleanNote = note.trim();
  if (cleanNote) tail.push('', `Nota: ${cleanNote}`);

  const body = lines.map(lineText);
  const build = (shown: string[], hidden: number) =>
    [head, ...shown, ...(hidden ? [`… y ${hidden} productos más (incluidos en el total)`] : []), ...tail].join('\n');

  let text = build(body, 0);
  // Very long quotes: keep as many lines as fit; the total still counts all of them.
  let shown = body.length;
  while (text.length > MESSAGE_LIMIT && shown > 0) {
    shown--;
    text = build(body.slice(0, shown), body.length - shown);
  }
  return text.slice(0, MESSAGE_LIMIT);
}

/** A number of boxes typed by hand: whole, 0 to MAX_BOXES. */
export function parseBoxes(value: string): number {
  const n = Math.floor(Number(value.replace(/[^\d]/g, '')));
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(n, MAX_BOXES);
}
