// Social preview images (1200x630), one per page, in the site's Navy and Gold (desktop audit D-M5).
// Each card carries the page's own h1, read from the built HTML, so a shared link says which page it is.
// Layout (Corbin, 2026-12-18): everything sits in the middle 600px. Compact previews (WhatsApp, Messenger, Telegram)
// crop the centre 630x630 square, so the stacked logo and the heading are never cut off. The gold routes stay in
// the side bands. Also writes src/content/og-alt.json (slug -> heading) for the og:image:alt text.
// Run after a build, then build again so the pages pick the images up:
//   npm run build && node scripts/og.mjs && npm run build
// Writes public/og/<slug>.png (home is "home") and public/og/default.png (used by any page without its own).
import { chromium } from "playwright-core";
import { readFileSync, readdirSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url);
const dist = fileURLToPath(new URL("dist/", root));
const tokens = readFileSync(new URL("src/styles/tokens.css", root), "utf8");
const logo = readFileSync(new URL("public/logo-square-white.svg", root), "utf8");
const font = (p) => readFileSync(new URL(`node_modules/@fontsource-variable/${p}`, root)).toString("base64");

/** Every built page except the 404, as [slug, h1]. The slug matches BaseLayout's ogSlug(). */
function pages() {
  const out = [];
  const walk = (dir) => {
    for (const f of readdirSync(dir)) {
      const p = join(dir, f);
      if (statSync(p).isDirectory()) walk(p);
      else if (f.endsWith(".html") && f !== "404.html") {
        const rel = relative(dist, p).replace(/\.html$/, "");
        const slug = rel === "index" ? "home" : rel.replace(/\//g, "-");
        const h1 = readFileSync(p, "utf8").match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1];
        if (!h1) throw new Error(`no h1 in ${rel}`);
        out.push([
          slug,
          decode(
            h1
              .replace(/<[^>]+>/g, "")
              .replace(/\s+/g, " ")
              .trim(),
          ),
        ]);
      }
    }
  };
  walk(dist);
  return out;
}
const decode = (s) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const card = (headline, sub) => `<!doctype html><html><head><style>
${tokens}
@font-face{font-family:J;src:url(data:font/woff2;base64,${font("plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2")}) format("woff2");font-weight:200 800}
@font-face{font-family:I;src:url(data:font/woff2;base64,${font("inter/files/inter-latin-wght-normal.woff2")}) format("woff2");font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:var(--deep);color:var(--deep-foreground);font-family:I;position:relative;overflow:hidden}
.route{position:absolute;inset:0;width:100%;height:100%}
.route path{fill:none;stroke:var(--highlight);stroke-width:4;stroke-dasharray:2 16;stroke-linecap:round}
.wrap{position:absolute;top:0;bottom:0;left:300px;width:600px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.logo svg{display:block;width:210px;height:auto}
.rule{width:72px;height:5px;background:var(--highlight);border-radius:3px;margin:34px 0 24px}
h1{font-family:J;font-weight:800;font-size:${headline.length > 34 ? 46 : 54}px;line-height:1.08;letter-spacing:-.02em;max-width:560px;text-wrap:balance}
p{font-size:22px;color:var(--deep-muted);margin-top:16px}
</style></head><body>
<svg class="route" viewBox="0 0 1200 630" aria-hidden="true"><path d="M-20 520 C 60 470, 140 460, 200 380 S 250 200, 230 -20"/><path d="M1220 110 C 1140 160, 1060 170, 1000 250 S 950 430, 970 650"/></svg>
<div class="wrap"><div class="logo">${logo.replace(/width="[^"]*"/, "").replace(/height="[^"]*"/, "")}</div>
<div class="rule"></div><h1>${esc(headline)}</h1><p>${esc(sub)}</p></div>
</body></html>`;

mkdirSync(new URL("public/og/", root), { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const list = pages();
writeFileSync(
  new URL("src/content/og-alt.json", root),
  JSON.stringify(Object.fromEntries([...list, ["default", list.find(([s]) => s === "home")[1]]]), null, 2) + "\n",
);
for (const [slug, h1] of [...list, ["default", list.find(([s]) => s === "home")[1]]]) {
  // A case study card names the client, so it says plainly that this is our work for them.
  const sub = slug.startsWith("work-")
    ? "Case study: a website by Falcon Ridge Media"
    : "Lethbridge and southern Alberta";
  await page.setContent(card(h1, sub), { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: fileURLToPath(new URL(`public/og/${slug}.png`, root)) });
}
await browser.close();
console.log(`wrote ${list.length + 1} images to public/og/`);
