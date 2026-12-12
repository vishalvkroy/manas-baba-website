// Pre-sizes every bundled photo into WebP files next to the original, one per width that
// next/image can ask for (see images.deviceSizes/imageSizes in next.config.ts). The custom loader
// (src/lib/image-loader.ts) points at these files, so photos are plain static assets: they never
// wake the Worker and don't count against the Images free tier (5,000 transformations a month).
import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { IMAGE_WIDTHS, IMAGE_QUALITY } from "../src/lib/image-sizes.mjs";

const dir = ".open-next/assets/_next/static/media";
const files = (await readdir(dir)).filter((f) => /\.(jpe?g|png)$/i.test(f));
let made = 0;
await Promise.all(
  files.map(async (f) => {
    const src = join(dir, f);
    const base = src.replace(/\.(jpe?g|png)$/i, "");
    for (const w of IMAGE_WIDTHS) {
      const out = `${base}.${w}.webp`;
      if (await stat(out).then(() => true, () => false)) continue;
      await sharp(src).resize({ width: w, withoutEnlargement: true }).webp({ quality: IMAGE_QUALITY }).toFile(out);
      made++;
    }
  }),
);
console.log(`resize-images: ${files.length} photos, ${made} sized files written`);
