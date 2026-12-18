# Design

## World: the business card, alive

The site is Elpidio Jr.'s business card turned into a place: a warm **gold field** with faint baroque swirls, the **cobalt script** name, the **red ribbon wave** that sweeps across the bottom, and the cartoon produce mascots. Bold, friendly, Miami-market loud, never corporate.

## Tokens (`src/styles/global.css`)

| Token | Value | Use |
| --- | --- | --- |
| `gold-400` | `#f2c14e` | Hero and card fields |
| `gold-200` | `#fbe7a1` | Soft gold surfaces |
| `paper` | `#fff8e6` | Page background |
| `cobalt` (`brand-600`) | `#1e3f9e` | Display type, links, primary actions (5.5:1 on gold) |
| `night` | `#0e1f52` | Footer |
| `red` (`accent-600`) | `#d7191f` | The wave, contact band |
| `red-deep` / `wine` | `#9e0f14` / `#5c080b` | Wave depth |
| `fresh-600` | `#1c8046` | WhatsApp only |
| `ink` | `#1b2133` | Body text |

## Type

- **Display:** Figtree 800, upright, tight tracking (-0.035em). Rafa found condensed italics and several heading colors "90s" (1 Dec 2026), so headings use one color (cobalt on light, white on red) and the mascots and logo carry the personality. Keep text short: one headline, one support line, two buttons.
- **Body:** Figtree. Both self-hosted through Astro's fonts API.
- No eyebrows above headings.

## Signature elements

- **Red wave** (`Wave.astro`): three layered ribbons (wine, deep red, red) with a thin gold highlight, like the card. In the hero it carries the phone numbers and address in white.
- **The card** (`BusinessCard.astro`): the real business card rebuilt in HTML with tappable numbers; tilts toward the pointer.
- **Produce board**: categories as bold rows (the label links to the filtered catalog) with item chips, like a market stand board.

## Motion

- Focal moment: on load the hero wave sweeps in from the left (clip-path) while the mascots rise; while scrolling, the wave's ribbons drift at different speeds (`animation-timeline: scroll()`).
- Supporting: board rows enter as one staggered list (`animation-timeline: view()`); the header gains a shadow after scrolling; card tilt; buttons press 1px; native cross-document view transitions with the logo persisting.
- All gated by `prefers-reduced-motion: no-preference` and `@supports`; content is visible by default.

## Nezka catalog density (18 Dec 2026)

- Rafa found the Nezka cards wasted space. Cards are compact: 5 per row on desktop (catalog section up to `max-w-7xl`), 2 on phone, photo 4:3 capped at 9rem (6.5rem on phone), price right under size/pallet, only the quote controls pinned to the bottom. Quote controls are 32 px with a mouse and 44 px on phones and touch screens.
- Visitors can switch **Tarjetas | Lista** above the grid; the choice is remembered in the browser (`localStorage` `nezka-view`). Cards are the default. List view reuses the same card markup with a grid layout (`#catalog[data-view='list']` in `views/Catalog.astro`).
