/**
 * Runs in the browser on the Nezka page: reads what the app published (see live.ts) and, if it
 * changed after this page was built, hides products no longer on sale, shows photos that were
 * replaced in the app (the build only optimizes the photos it saw), updates prices and the
 * "updated on" note. If the request fails, the page stays as it was built.
 */
import { fetchShowcase, formatDate, formatPrice, refKey } from './live';

interface Labels {
  leadPrices: string;
  lead: string;
  updatedPrices: string;
  updatedList: string;
  price: string;
}

/**
 * A photo replaced in the app gets a new address (products/{id}/{uuid}.webp), so a card built
 * with the old one shows the new file straight from the app's storage until the next build.
 */
function swapPhoto(card: HTMLElement, photoUrl: string): void {
  const built = card.dataset.photo;
  if (!built || !photoUrl || built === photoUrl) return;
  const img = card.querySelector<HTMLImageElement>('img');
  if (!img) return;
  img.removeAttribute('srcset');
  img.src = photoUrl;
  card.dataset.photo = photoUrl;
}

export async function refresh(): Promise<void> {
  const list = document.getElementById('catalog');
  if (!list || list.dataset.kind !== 'nezka' || !list.dataset.labels) return;
  const live = await fetchShowcase();
  if (!live || live.publishedAt === list.dataset.published) return;

  const labels = JSON.parse(list.dataset.labels) as Labels;
  const lang = list.dataset.lang === 'en' ? 'en' : 'es';
  const byRef = new Map(live.items.map((i) => [refKey(i.ref), i]));

  for (const card of list.querySelectorAll<HTMLElement>('.product')) {
    const item = byRef.get(card.dataset.ref ?? '');
    if (!item) {
      card.remove();
      continue;
    }
    swapPhoto(card, item.photoUrl);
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
