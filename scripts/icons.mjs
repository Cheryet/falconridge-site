// Phone and app icons (Corbin, 2026-12-18): the falcon in white on the site's navy, for the iPhone Home Screen and
// iMessage (apple-touch-icon.png, 180px) and Android (icon-192.png, icon-512.png, listed in site.webmanifest).
// The falcon keeps a wide margin so Android's round mask (the "maskable" safe zone, the middle 80%) never cuts it.
// Run: node scripts/icons.mjs
import sharp from "sharp";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const navy = "#15284b"; // --deep, as it renders in the share images
const svg = readFileSync(new URL("../public/favicon.svg", import.meta.url), "utf8")
  .replace(/<style>[\s\S]*?<\/style>/, "")
  .replace("<g ", '<g fill="#ffffff" ');

for (const [file, size] of [
  ["apple-touch-icon.png", 180],
  ["icon-192.png", 192],
  ["icon-512.png", 512],
]) {
  const mark = Math.round(size * 0.6);
  const falcon = await sharp(Buffer.from(svg), { density: 600 })
    .resize(mark, mark, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: navy } })
    .composite([{ input: falcon, gravity: "center" }])
    .png()
    .toFile(fileURLToPath(new URL(`../public/${file}`, import.meta.url)));
}
console.log("wrote apple-touch-icon.png, icon-192.png, icon-512.png");
