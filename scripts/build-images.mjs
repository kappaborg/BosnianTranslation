// Turns the original photos in assets/places into small AVIF files (with WebP
// for older browsers) that the site serves directly, plus a manifest the pages
// read sizes and placeholders from.
//
//   npm run images
//
// Run it after adding or replacing a photo, and commit what it writes. Folders
// whose name starts with "_" are skipped. File names carry a hash of their
// contents, so the browser can cache them for a year and still pick up a change.
import { createHash } from "node:crypto";
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SOURCE = path.join(ROOT, "assets/places");
const OUTPUT = path.join(ROOT, "public/images/places");
const MANIFEST = path.join(ROOT, "src/content/place-photos.json");
const WIDTHS = [480, 800, 1200, 1600];
// AVIF comes out about 40% smaller than WebP at the same look; WebP is the fallback.
const FORMATS = {
  avif: (image) => image.avif({ quality: 50, effort: 6 }),
  webp: (image) => image.webp({ quality: 70, effort: 6 }),
};

await rm(OUTPUT, { recursive: true, force: true });
const manifest = {};
let total = 0;

for (const place of (await readdir(SOURCE, { withFileTypes: true })).filter((entry) => entry.isDirectory() && !entry.name.startsWith("_")).map((entry) => entry.name).sort()) {
  await mkdir(path.join(OUTPUT, place), { recursive: true });
  for (const file of (await readdir(path.join(SOURCE, place))).filter((name) => /\.(jpe?g|png|webp)$/i.test(name)).sort()) {
    const name = path.parse(file).name;
    const original = sharp(path.join(SOURCE, place, file)).rotate();
    const { width, height } = await original.metadata();
    // Never enlarge: a 735px original gets 480 and 735.
    const widths = [...new Set(WIDTHS.map((w) => Math.min(w, width)))];
    const files = {};
    for (const [format, encode] of Object.entries(FORMATS)) {
      files[format] = [];
      for (const w of widths) {
        const data = await encode(original.clone().resize({ width: w })).toBuffer();
        const hash = createHash("sha256").update(data).digest("hex").slice(0, 8);
        const out = `${name}-${w}.${hash}.${format}`;
        await writeFile(path.join(OUTPUT, place, out), data);
        files[format].push({ w, src: `/images/places/${place}/${out}` });
        total += data.length;
      }
    }
    // A 20px-wide preview, inlined, shown blurred while the real photo arrives.
    const preview = await original.clone().resize({ width: 20 }).webp({ quality: 40 }).toBuffer();
    manifest[`${place}/${name}`] = {
      width,
      height,
      files,
      preview: `data:image/webp;base64,${preview.toString("base64")}`,
    };
  }
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`${Object.keys(manifest).length} photos, ${Object.values(manifest).reduce((n, photo) => n + photo.files.avif.length + photo.files.webp.length, 0)} files, ${(total / 1024 / 1024).toFixed(1)} MB in ${path.relative(ROOT, OUTPUT)}`);
