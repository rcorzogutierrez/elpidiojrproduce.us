/**
 * Build step for the Nezka cards: the clean photos from the app are square, with the product at
 * about 84 % and a white margin, while older photos are cut tight to the product. In the card's
 * 4:3 box a wide pack (My Bit wafers) then looked half the size of its neighbours. Before Astro
 * builds, this downloads every photo the app publishes, cuts the white border off and leaves the
 * same small margin on all of them, so every product fills its box the same way. The files go to
 * src/assets/live/ (not in git) and ProductCard.astro picks them up through live-photos.ts.
 * A photo that can't be read or trimmed keeps its original address, as before.
 */
import type { AstroIntegration } from 'astro';
import { mkdir, readdir, rm, writeFile, access } from 'node:fs/promises';
import sharp from 'sharp';
import { fetchShowcase } from './live';
import { photoKey } from './photo-key';

/** White margin left around the product, as a share of its longest side. */
export const MARGIN = 0.03;

/** The photo cut to the product plus MARGIN on every side, on white, as PNG. */
export async function trimPhoto(input: Buffer): Promise<Buffer> {
  const flat = await sharp(input).flatten({ background: '#ffffff' }).toBuffer();
  const { data, info } = await sharp(flat)
    .trim({ background: '#ffffff', threshold: 10 })
    .toBuffer({ resolveWithObject: true });
  const pad = Math.round(Math.max(info.width, info.height) * MARGIN);
  return sharp(data)
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: '#ffffff' })
    .png()
    .toBuffer();
}

async function exists(path: URL): Promise<boolean> {
  return access(path).then(
    () => true,
    () => false,
  );
}

async function prepare(dir: URL, log: (msg: string) => void): Promise<void> {
  const showcase = await fetchShowcase();
  if (!showcase) return log('showcase not available, photos keep their margin');
  await mkdir(dir, { recursive: true });
  const urls = [...new Set(showcase.items.map((i) => i.photoUrl).filter(Boolean))];
  const wanted = new Set(urls.map((u) => `${photoKey(u)}.png`));
  // Photos the app no longer publishes are dropped, so the folder doesn't grow between builds.
  for (const name of await readdir(dir)) if (!wanted.has(name)) await rm(new URL(name, dir));
  let done = 0;
  const queue = [...urls];
  async function worker() {
    for (let url = queue.shift(); url; url = queue.shift()) {
      const file = new URL(`${photoKey(url)}.png`, dir);
      // A photo replaced in the app gets a new address, so a file already here is still right.
      if (await exists(file)) {
        done++;
        continue;
      }
      try {
        const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        await writeFile(file, await trimPhoto(Buffer.from(await res.arrayBuffer())));
        done++;
      } catch (e) {
        log(`kept the original photo (${(e as Error).message}): ${url}`);
      }
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker));
  log(`${done} of ${urls.length} photos trimmed`);
}

export default function trimPhotos(): AstroIntegration {
  return {
    name: 'trim-photos',
    hooks: {
      'astro:config:setup': async ({ config, command, logger }) => {
        if (command === 'preview') return;
        await prepare(new URL('src/assets/live/', config.root), (m) => logger.info(m));
      },
    },
  };
}
