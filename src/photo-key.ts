import { createHash } from 'node:crypto';

/** File name (without extension) of a trimmed app photo in src/assets/live/. */
export const photoKey = (url: string) => createHash('sha1').update(url).digest('hex').slice(0, 16);
