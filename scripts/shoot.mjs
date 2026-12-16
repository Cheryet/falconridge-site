// Screenshot pages at phone (360) and desktop (1440) widths and report horizontal overflow.
// Usage: node scripts/shoot.mjs <baseUrl> <outDir> <path> [<path>...]
// Example: node scripts/shoot.mjs http://localhost:4400 .shots / /pricing
// Uses the local Google Chrome install (set CHROME_PATH to override).
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

const [base, out, ...paths] = process.argv.slice(2);
if (!base || !out || paths.length === 0) {
  console.error("Usage: node scripts/shoot.mjs <baseUrl> <outDir> <path> [<path>...]");
  process.exit(1);
}
mkdirSync(out, { recursive: true });
const executablePath = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const browser = await chromium.launch({ executablePath });
for (const w of [360, 1440]) {
  const page = await browser.newPage({ viewport: { width: w, height: 800 } });
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: "networkidle" });
    const info = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      h1: document.querySelectorAll("h1").length,
      tbd: document.querySelectorAll("[data-tbd]").length,
    }));
    const name = (p === "/" ? "home" : p.replace(/^\//, "").replace(/\//g, "_")) + `-${w}.png`;
    await page.screenshot({ path: `${out}/${name}`, fullPage: true });
    console.log(`${p} @${w}: overflow=${info.overflow}px h1=${info.h1} tbd=${info.tbd} -> ${out}/${name}`);
  }
  await page.close();
}
await browser.close();
