// Pre-builds smaller copies of every photo in public/images, so pages serve
// ready-made files from the CDN instead of waiting for on-demand optimisation.
// Run after adding or replacing a photo:  node scripts/image-sizes.mjs
import { readdir, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const dir = path.resolve("public/images");
const out = path.join(dir, "sized");
const widths = [640, 1080];

await mkdir(out, { recursive: true });
for (const file of await readdir(dir)) {
  if (!file.endsWith(".webp")) continue;
  const src = path.join(dir, file);
  const { width } = await sharp(src).metadata();
  for (const w of widths) {
    if (!width || width <= w) continue;
    const dest = path.join(out, file.replace(/\.webp$/, `-${w}.webp`));
    const fresh = await stat(dest).then(() => true).catch(() => false);
    if (fresh && (await stat(dest)).mtimeMs >= (await stat(src)).mtimeMs) continue;
    await sharp(src).resize({ width: w }).webp({ quality: 70 }).toFile(dest);
    console.log("wrote", path.relative(process.cwd(), dest));
  }
}
