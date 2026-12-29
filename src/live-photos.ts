/**
 * The app's photos cut to the product by the build (trim-photos.ts), looked up by address.
 * Missing (the build couldn't read it, or it was published after the build): undefined, and the
 * card shows the photo as the app stores it.
 */
import type { ImageMetadata } from 'astro';
import { photoKey } from './photo-key';

const files = import.meta.glob<{ default: ImageMetadata }>('./assets/live/*.png', { eager: true });

export function trimmedPhoto(url: string): ImageMetadata | undefined {
  return files[`./assets/live/${photoKey(url)}.png`]?.default;
}
