// Turn insurer logos (dark logo on a white background: JPG or PNG) into the transparent single-colour
// masks the Trusted partners section draws with (public/images/partners/<name>.webp).
//
//   node scripts/partner-logos.mjs path/to/indusind.jpg path/to/icici-lombard.jpg       (main tiles)
//   node scripts/partner-logos.mjs --width=480 path/to/digit.png path/to/chola-ms.jpg    (logo row)
//
// --width is the largest file width in px (default 720: sharp on retina at the size of the main tiles;
// the logo row shows logos smaller, so 480 is plenty there). The output name is the input file name,
// lower-case with dashes. The script prints each logo's `ar` (width / height) for the `partners` list
// in lib/site.ts. Uses sharp, which Next.js already installs.
//
// How it works: the white margin is trimmed, then every pixel's opacity is how far it is from white,
// measured on its darkest channel. Coloured parts (Digit's yellow tick) count as solid ink and grey
// parts (IFFCO-TOKIO's right half) stay lighter. Only the shape is kept; CSS supplies the colour.
import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";

const OUT = "public/images/partners";
const CLEAR = 238; // channel value from which a pixel counts as background
const args = process.argv.slice(2);
const widthArg = args.find((a) => a.startsWith("--width="));
const MAX_W = widthArg ? Number(widthArg.slice(8)) : 720;
const files = args.filter((a) => !a.startsWith("--"));
if (!files.length) {
  console.log("Usage: node scripts/partner-logos.mjs [--width=720] <logo.jpg|png> [...]");
  process.exit(1);
}
fs.mkdirSync(OUT, { recursive: true });

for (const file of files) {
  const name = path.basename(file, path.extname(file)).toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const trimmed = await sharp(file).flatten({ background: "#ffffff" }).trim({ background: "#ffffff", threshold: 60 }).toBuffer();
  const { data, info } = await sharp(trimmed).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const n = info.width * info.height;
  const mins = new Uint8Array(n);
  for (let i = 0; i < n; i++) mins[i] = Math.min(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]);
  // the darkest 4% of the ink becomes fully solid, so pale grey logos come out as strong as black ones
  const ink = [...mins].filter((v) => v < 200).sort((a, b) => a - b);
  const dark = ink.length ? ink[Math.floor(ink.length * 0.04)] : 0;
  const rgba = Buffer.alloc(n * 4); // black, with the opacity in the alpha channel
  for (let i = 0; i < n; i++) rgba[i * 4 + 3] = Math.round(Math.max(0, Math.min(1, (CLEAR - mins[i]) / (CLEAR - dark))) * 255);

  let buf = await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
  const target = Math.round(MAX_W / 1.04);
  if (info.width > target) buf = await sharp(buf).resize({ width: target }).png().toBuffer();
  const m = await sharp(buf).metadata();
  const pad = Math.round(Math.max(m.width, m.height) * 0.02); // keeps anti-aliased edges off the border
  const out = path.join(OUT, `${name}.webp`);
  await sharp(buf)
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ lossless: true, effort: 6 }) // lossy saves under 20% here and softens the edges
    .toFile(out);
  const o = await sharp(out).metadata();
  console.log(`${out}  ${o.width}x${o.height}  ar: ${(o.width / o.height).toFixed(3)}  ${(fs.statSync(out).size / 1024).toFixed(1)} KB`);
}
