/**
 * Runs in the browser on the Nezka page: reads what the app published (see live.ts) and, if it
 * changed after this page was built, hides products no longer on sale, adds the new ones (in the
 * app's order, under "Other" until the site gets their category), shows photos that were
 * replaced in the app (the build only optimizes the photos it saw), updates prices, boxes per
 * pallet and the
 * "updated on" note. The next site build then draws them with optimized photos, for Google too.
 * If the request fails, the page stays as it was built.
 */
import { checkZoom } from './photo-zoom';
import { fetchShowcase, formatDate, formatPrice, refKey, type LiveItem } from './live';

interface Labels {
  leadPrices: string;
  lead: string;
  updatedPrices: string;
  updatedList: string;
  price: string;
  pack: string;
  /** "Pallet: {p} cajas", for a number of boxes. */
  palletCount: string;
  /** "Pallet: {p}", for anything else Rafa typed. */
  palletText: string;
  ref: string;
  other: string;
  /** "Ver foto grande: {n}", for the zoom button. */
  zoom: string;
}

const searchText = (...parts: string[]) =>
  parts.join(' ').toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');

/** Shows the boxes per pallet the app published on a card, or hides the line when there are none. */
function setPallet(card: HTMLElement, pallet: string, labels: Labels): void {
  const line = card.querySelector<HTMLElement>('.pallet');
  const text = line?.querySelector('span');
  if (!line || !text) return;
  line.hidden = !pallet;
  // The quote offers "Pallets" only when the boxes per pallet are a whole number.
  if (/^[1-9]\d*$/.test(pallet)) card.dataset.pallet = pallet;
  else delete card.dataset.pallet;
  text.textContent = pallet
    ? (/^\d+$/.test(pallet) ? labels.palletCount : labels.palletText).replace('{p}', pallet)
    : '';
}

/** A card for a product the page doesn't have yet, from the template in Catalog.astro. */
function newCard(template: HTMLTemplateElement, item: LiveItem, labels: Labels): HTMLElement {
  const card = (template.content.firstElementChild as HTMLElement).cloneNode(true) as HTMLElement;
  const set = (selector: string, text: string) => {
    const el = card.querySelector<HTMLElement>(selector);
    if (el) el.textContent = text;
  };
  card.dataset.ref = refKey(item.ref);
  card.dataset.refLabel = item.ref;
  card.dataset.name = [item.description, item.size].filter(Boolean).join(' ');
  card.dataset.search = searchText(item.description, item.size, item.ref);
  set('.name', item.description);
  card.querySelector('.name')?.setAttribute('title', item.description);
  set('.meta', [item.size, item.pack && labels.pack.replace('{p}', item.pack)].filter(Boolean).join(' · '));
  setPallet(card, item.pallet, labels);
  set('.category', labels.other);
  set('.ref', `${labels.ref} ${item.ref}`);
  const photo = card.querySelector<HTMLImageElement>('.photo');
  if (photo && item.photoUrl) {
    photo.src = item.photoUrl;
    photo.alt = card.dataset.name ?? '';
    card.dataset.photo = item.photoUrl;
    card.querySelector('.no-photo')?.remove();
  } else {
    photo?.remove();
  }
  return card;
}

/**
 * A photo replaced in the app gets a new address (products/{id}/{uuid}.webp), so a card built
 * with the old one shows the new file straight from the app's storage until the next build.
 */
function swapPhoto(card: HTMLElement, photoUrl: string, labels: Labels): void {
  const built = card.dataset.photo;
  if (!built || !photoUrl || built === photoUrl) return;
  const img = card.querySelector<HTMLImageElement>('img');
  if (!img) return;
  img.removeAttribute('srcset');
  img.src = photoUrl;
  card.dataset.photo = photoUrl;
  // The new photo may be sharper or softer than the one the build measured.
  checkZoom(card, labels.zoom);
}

export async function refresh(): Promise<void> {
  const list = document.getElementById('catalog');
  if (!list || list.dataset.kind !== 'nezka' || !list.dataset.labels) return;
  const live = await fetchShowcase();
  if (!live || live.publishedAt === list.dataset.published) return;

  const labels = JSON.parse(list.dataset.labels) as Labels;
  const lang = list.dataset.lang === 'en' ? 'en' : 'es';
  const byRef = new Map(live.items.map((i) => [refKey(i.ref), i]));

  // New products go right after the one the app lists before them.
  const template = document.getElementById('catalog-card');
  if (template instanceof HTMLTemplateElement) {
    const cards = new Map(
      [...list.querySelectorAll<HTMLElement>('.product')].map((c) => [c.dataset.ref ?? '', c]),
    );
    let previous: HTMLElement | undefined;
    for (const item of live.items) {
      const key = refKey(item.ref);
      let card = cards.get(key);
      if (!card) {
        card = newCard(template, item, labels);
        checkZoom(card, labels.zoom);
        cards.set(key, card);
        if (previous) previous.after(card);
        else list.prepend(card);
      }
      previous = card;
    }
  }

  for (const card of list.querySelectorAll<HTMLElement>('.product')) {
    const item = byRef.get(card.dataset.ref ?? '');
    if (!item) {
      card.remove();
      continue;
    }
    swapPhoto(card, item.photoUrl, labels);
    setPallet(card, item.pallet, labels);
    if (item.price === undefined) delete card.dataset.price;
    else card.dataset.price = String(item.price);
    const price = card.querySelector<HTMLElement>('.price');
    if (!price) continue;
    price.hidden = item.price === undefined;
    price.textContent =
      item.price === undefined ? '' : labels.price.replace('{p}', formatPrice(item.price));
  }

  // Category counts.
  const cards = [...list.querySelectorAll<HTMLElement>('.product')];
  for (const chip of document.querySelectorAll<HTMLElement>('[data-chip]')) {
    const id = chip.dataset.chip ?? '';
    const n = id ? cards.filter((c) => c.dataset.category === id).length : cards.length;
    const count = chip.querySelector('.count');
    if (count) count.textContent = String(n);
    if (id) chip.hidden = n === 0;
  }

  const lead = document.getElementById('catalog-lead');
  if (lead) lead.textContent = live.showPrices ? labels.leadPrices : labels.lead;
  let note = document.getElementById('catalog-updated');
  if (!note && lead) {
    note = document.createElement('p');
    note.id = 'catalog-updated';
    note.className = 'mt-1.5 text-sm text-ink';
    lead.after(note);
  }
  if (note) {
    const date = formatDate(live.publishedAt, lang);
    note.textContent = (live.showPrices ? labels.updatedPrices : labels.updatedList).replace('{d}', date);
  }
  const fob = document.getElementById('catalog-fob');
  if (fob) fob.hidden = !live.showPrices;
  list.dataset.published = live.publishedAt;
  document.dispatchEvent(new Event('catalog:changed'));
}
