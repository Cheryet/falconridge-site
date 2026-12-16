// Social preview images (1200x630), one per page, in the site's Navy and Gold (desktop audit D-M5).
// Each card carries the page's own h1, read from the built HTML, so a shared link says which page it is.
// Run after a build, then build again so the pages pick the images up:
//   npm run build && node scripts/og.mjs && npm run build
// Writes public/og/<slug>.png (home is "home") and public/og/default.png (used by any page without its own).
import { chromium } from "playwright-core";
import { readFileSync, readdirSync, mkdirSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url);
const dist = fileURLToPath(new URL("dist/", root));
const tokens = readFileSync(new URL("src/styles/tokens.css", root), "utf8");
const logo = readFileSync(new URL("public/logo-white.svg", root), "utf8");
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
.wrap{position:absolute;inset:0;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between}
.logo svg{width:340px;height:auto}
h1{font-family:J;font-weight:800;font-size:${headline.length > 34 ? 64 : 76}px;line-height:1.04;letter-spacing:-.02em;max-width:15ch;text-wrap:balance}
p{font-size:26px;color:var(--deep-muted);margin-top:22px}
.rule{width:96px;height:6px;background:var(--highlight);border-radius:3px;margin-bottom:28px}
</style></head><body>
<svg class="route" viewBox="0 0 1200 630" preserveAspectRatio="none" aria-hidden="true"><path d="M620 660 C 760 600, 860 560, 960 470 S 1110 250, 1230 190"/></svg>
<div class="wrap"><div class="logo">${logo.replace(/width="[^"]*"/, "").replace(/height="[^"]*"/, "")}</div>
<div><div class="rule"></div><h1>${esc(headline)}</h1><p>${esc(sub)}</p></div></div>
</body></html>`;

mkdirSync(new URL("public/og/", root), { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const list = pages();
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
