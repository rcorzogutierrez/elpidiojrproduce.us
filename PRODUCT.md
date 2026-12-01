# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Owners and buyers at bodegas, markets, fruit stands and restaurants across Miami-Dade (the business delivers to all of Miami-Dade, in business since 2003, confirmed by Rafa) who restock fresh produce by the case. Most read Spanish first; some English. They look the business up on a phone, then call or message. _Inferred, not yet confirmed by Rafa: exact customer mix and how they place orders._

## Product Purpose

The public website of Elpidio Jr. Produce Co., a wholesale distributor in Miami. It must make the business easy to find on Google, show what produce it carries, and get a buyer to call, message or visit. Success: a buyer finds the phone number or WhatsApp within seconds and asks for a quote.

## Positioning

A family wholesale produce business with its own grocery brand (Nezka), serving in Spanish and English from its warehouse on NW 32nd Court. _Rafa has not yet named differentiators (hours, same-day delivery, years in business); do not claim any._

## Operating Context

Orders and quotes happen by phone, cell and (pending confirmation) WhatsApp. Prices change with the season and are never shown on the site. The internal Nezka web app (nezka-web.web.app) is separate.

## Capabilities and Constraints

- Static Astro site, ES default + EN, Firebase Hosting (`web-elpidiojrproduce`), domain elpidiojrproduce.us.
- Produce list in `src/data/produce.json` is a starter list written by Claude, pending Rafa's real list.
- Pending: WhatsApp on the cell number, business hours, real produce photos.

## Brand Commitments

From the business card (Dec 2026): name "Elpidio Jr. Produce Co." with cobalt script "Elpidio Jr." and red "Produce Co.", tagline "Wholesale Fruits, Vegetables & Groceries", fruit-and-vegetable mascots (pineapple, leek, yuca/sweet potato, apple), warm gold background with swirls and a red wave. Contact person: Elpidio Rodríguez.

## Evidence on Hand

- Business card photo (contact data and look).
- Logo and mascot art: `src/assets/brand/` (mascots only 360 px wide).
- Nezka product photos: `src/assets/products/`.
- No photos of the warehouse, trucks or real produce; no testimonials. Do not fabricate them.

## Product Principles

1. Calling or messaging is always one tap away.
2. Produce first; Nezka groceries second.
3. Only true facts; mark what is pending instead of inventing it.
4. Spanish first, English equal.

## Accessibility & Inclusion

WCAG 2.1 AA, axe-clean, works on low-end phones, respects reduced motion.
