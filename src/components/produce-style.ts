import { Carrot, Citrus, LeafyGreen, Salad, Sprout } from '@lucide/astro';
import type { ProduceCategory } from '../i18n';

/** Icon and tile colors of each produce category (decorative; text never sits on the tint). */
export const produceStyle: Record<ProduceCategory, { icon: typeof Carrot; tile: string; fg: string }> = {
  greens: { icon: LeafyGreen, tile: '#e3f3e8', fg: '#166b3a' },
  herbs: { icon: Sprout, tile: '#edf5dc', fg: '#3f6b12' },
  vegetables: { icon: Salad, tile: '#fde8e6', fg: '#b01418' },
  roots: { icon: Carrot, tile: '#f6ecdf', fg: '#8a4b14' },
  fruits: { icon: Citrus, tile: '#fff3cf', fg: '#8a5a00' },
};
