// Viewport-only screenshots (first screen) at phone and desktop, for checking heroes.
// Usage: node scripts/hero-shot.mjs <url> <outPrefix>
import { chromium } from "playwright-core";
const [url, out] = process.argv.slice(2);
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
for (const [w, h] of [
  [390, 844],
  [1440, 900],
]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "astro-dev-toolbar{display:none!important}" });
  await page.screenshot({ path: `${out}-${w}.png` });
  await page.close();
}
await browser.close();
