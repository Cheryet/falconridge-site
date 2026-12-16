// Generates public/og/default.png (1200x630) from the logo, tokens and ridge art.
// Run: node scripts/og.mjs   (re-run if the palette or logo changes)
import { chromium } from "playwright-core";
import { readFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = new URL("..", import.meta.url);
const tokens = readFileSync(new URL("src/styles/tokens.css", root), "utf8");
const logo = readFileSync(new URL("public/logo.svg", root), "utf8");
const font = (p) => readFileSync(new URL(`node_modules/@fontsource-variable/${p}`, root)).toString("base64");

const html = `<!doctype html><html><head><style>
${tokens}
@font-face{font-family:J;src:url(data:font/woff2;base64,${font("plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2")}) format("woff2");font-weight:200 800}
@font-face{font-family:I;src:url(data:font/woff2;base64,${font("inter/files/inter-latin-wght-normal.woff2")}) format("woff2");font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:var(--card);display:grid;grid-template-columns:600px 600px;font-family:I}
.l{padding:64px 56px;display:flex;flex-direction:column;justify-content:space-between}
.l svg{width:300px;height:auto;color:var(--foreground)}
h1{font-family:J;font-weight:800;font-size:56px;line-height:1.05;letter-spacing:-.02em;color:var(--foreground)}
p{font-size:24px;color:var(--muted-foreground);margin-top:18px}
.r{background:var(--sky);position:relative}.r svg{position:absolute;inset:0;width:100%;height:100%}
</style></head><body>
<div class="l">${logo.replace(/width="[^"]*"/, "").replace(/height="[^"]*"/, "")}<div><h1>Websites that bring local businesses more calls.</h1><p>Lethbridge and southern Alberta</p></div></div>
<div class="r"><svg viewBox="0 0 600 340" preserveAspectRatio="xMidYMax slice">
<circle cx="440" cy="92" r="34" fill="var(--card)" opacity=".85"/>
<path d="M0 210 C80 180 140 196 210 170 C290 140 340 168 420 150 C500 132 550 150 600 140 V340 H0Z" fill="var(--ridge-far)"/>
<path d="M0 250 C70 236 120 250 190 226 L240 210 C300 196 330 222 400 214 C470 206 520 226 600 212 V340 H0Z" fill="var(--ridge-mid)"/>
<path d="M0 290 C90 272 150 290 230 270 C320 248 380 280 470 266 C530 258 570 268 600 262 V340 H0Z" fill="var(--ridge-near)"/>
<g fill="var(--ridge-near)" transform="translate(150 96) rotate(-8)"><path d="M0 14 C14 4 28 2 40 10 C52 2 66 4 80 14 C66 10 52 12 40 20 C28 12 14 10 0 14Z"/></g>
<g fill="var(--ridge-near)" opacity=".7" transform="translate(300 70) scale(.55)"><path d="M0 14 C14 4 28 2 40 10 C52 2 66 4 80 14 C66 10 52 12 40 20 C28 12 14 10 0 14Z"/></g>
</svg></div></body></html>`;

mkdirSync(new URL("public/og/", root), { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: "load" });
await page.screenshot({ path: fileURLToPath(new URL("public/og/default.png", root)) });
await browser.close();
console.log("wrote public/og/default.png");
