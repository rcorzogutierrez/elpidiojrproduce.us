/**
 * "Ver foto grande" on the Nezka cards. Only photos whose longest side is at least ZOOM_MIN px
 * get it: the app stores photos at 600 px, and smaller ones would look blurry when enlarged.
 * The build marks the cards it can measure (ProductCard.astro); photos replaced or added in the
 * browser (live-catalog.ts) are measured here once their card image has loaded.
 */
export const ZOOM_MIN = 600;

const ZOOM_ICON =
  '<svg class="zoom-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>';

/** The box around a card's photo (first child of the card). */
const photoBox = (card: HTMLElement) => card.firstElementChild as HTMLElement | null;

/** Wraps the card photo in the zoom button, or unwraps it, so only sharp photos open big. */
export function setZoom(card: HTMLElement, src: string | null, label: string): void {
  const box = photoBox(card);
  if (!box) return;
  const button = box.querySelector<HTMLButtonElement>('.zoom-btn');
  if (!src) {
    if (button) {
      button.querySelector('.zoom-badge')?.remove();
      button.replaceWith(...button.childNodes);
    }
    return;
  }
  if (button) {
    button.dataset.zoom = src;
    return;
  }
  const img = box.querySelector('img');
  if (!img) return;
  const name = card.querySelector('h3')?.textContent?.trim() ?? '';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'zoom-btn';
  btn.dataset.zoom = src;
  btn.setAttribute('aria-haspopup', 'dialog');
  btn.setAttribute('aria-label', label.replace('{n}', name));
  img.replaceWith(btn);
  btn.append(img);
  btn.insertAdjacentHTML('beforeend', ZOOM_ICON);
}

/**
 * Measures a photo shown straight from the app's storage and offers zoom if it is big enough.
 * The size comes from a separate image: right after a card's src changes, some browsers (Safari)
 * still report the old photo's size and `complete`, which hid the zoom on replaced photos.
 */
export function checkZoom(card: HTMLElement, label: string): void {
  const src = card.dataset.photo;
  if (!photoBox(card)?.querySelector('img') || !src) return setZoom(card, null, label);
  const probe = new Image();
  probe.src = src;
  probe
    .decode()
    .then(() => {
      if (card.dataset.photo !== src) return;
      const big = Math.max(probe.naturalWidth, probe.naturalHeight) >= ZOOM_MIN;
      setZoom(card, big ? src : null, label);
    })
    .catch(() => setZoom(card, null, label));
}
