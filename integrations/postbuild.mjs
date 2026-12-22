/**
 * Runs after `astro build`:
 * 1. Strips HTML comments from every page (they are notes for us, not for visitors). Conditional comments, and
 *    anything inside <script>, <style>, <pre> or <textarea>, are left alone.
 * 2. Fails the build if any delivered image is over the budget (200 KB), unless it is listed in `allow` by file name
 *    with a reason. Images are what a phone downloads most; one oversized file can undo the page-weight target.
 */
import { readdir, readFile, writeFile, stat } from "node:fs/promises";
import { join, extname, basename } from "node:path";
import { fileURLToPath } from "node:url";

const IMAGE = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif", ".svg"]);

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

/** Removes <!-- … --> outside raw-text elements. */
export function stripComments(html) {
  const keep = /<(script|style|pre|textarea)\b[\s\S]*?<\/\1>/gi;
  const parts = [];
  let last = 0;
  for (const m of html.matchAll(keep)) {
    parts.push([html.slice(last, m.index), true], [m[0], false]);
    last = m.index + m[0].length;
  }
  parts.push([html.slice(last), true]);
  return parts.map(([text, strip]) => (strip ? text.replace(/<!--(?!\[if)[\s\S]*?-->/g, "") : text)).join("");
}

/** @param {{ maxImageBytes?: number, allow?: Record<string, string> }} options  allow: file-name prefix -> reason */
export default function postbuild({ maxImageBytes = 200 * 1024, allow = {} } = {}) {
  return {
    name: "falconridge-postbuild",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        let pages = 0;
        const over = [];
        for await (const file of walk(root)) {
          const ext = extname(file).toLowerCase();
          if (ext === ".html") {
            const html = await readFile(file, "utf8");
            const out = stripComments(html);
            if (out !== html) await writeFile(file, out);
            pages++;
          } else if (IMAGE.has(ext)) {
            const { size } = await stat(file);
            const name = basename(file);
            const allowed = Object.keys(allow).find((prefix) => name.startsWith(prefix));
            if (size > maxImageBytes && !allowed)
              over.push(`${file.slice(root.length)} (${Math.round(size / 1024)} KB)`);
          }
        }
        logger.info(`stripped comments from ${pages} pages`);
        if (over.length) {
          throw new Error(
            `Image budget: ${over.length} delivered image(s) over ${Math.round(maxImageBytes / 1024)} KB:\n  ${over.join("\n  ")}\n` +
              "Make it smaller (fewer or narrower widths, more compression) or allow it by name in astro.config.mjs.",
          );
        }
        logger.info(`image budget: every delivered image is under ${Math.round(maxImageBytes / 1024)} KB`);
      },
    },
  };
}
