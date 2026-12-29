/**
 * "Ver foto grande" on a product's own page (ProductPage.astro). Only photos whose longest side
 * is at least ZOOM_MIN px get it: the app stores photos at 600 px, and smaller ones would look
 * blurry when enlarged. The cards don't zoom: the whole card opens the product's page.
 */
export const ZOOM_MIN = 600;
