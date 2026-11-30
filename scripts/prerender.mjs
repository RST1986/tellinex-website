#!/usr/bin/env node
/**
 * Build-time prerender: writes one static HTML file per public route into dist/.
 * Cloudflare Pages serves dist/<route>.html at /<route> and dist/404.html with a real 404 status,
 * so crawlers and AI agents get full content without running JavaScript.
 * Runs after `vite build` (client) and `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

const entry = fs.readdirSync(ssrDir).find((file) => /^entry-server\.(m?js)$/.test(file));
if (!entry) throw new Error("prerender: dist-ssr/entry-server.js missing — run the SSR build first");
const { render, ROUTES, NOT_FOUND_META, FAQ, SITE_ORIGIN } = await import(pathToFileURL(path.join(ssrDir, entry)).href);

const escapeAttr = (value) =>
  String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const HEAD_START = "<!--route-head:start-->";
const HEAD_END = "<!--route-head:end-->";
if (!template.includes(HEAD_START) || !template.includes(HEAD_END) || !template.includes("<!--app-html-->")) {
  throw new Error("prerender: index.html placeholders missing");
}

function headFor(meta) {
  const url = `${SITE_ORIGIN}${meta.path === "/" ? "/" : meta.path}`;
  return [
    `<title>${escapeAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="robots" content="${meta.noindex ? "noindex,follow" : "index,follow"}" />`,
    meta.noindex ? "" : `<link rel="canonical" href="${escapeAttr(url)}" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    meta.noindex ? "" : `<meta property="og:url" content="${escapeAttr(url)}" />`,
  ]
    .filter(Boolean)
    .join("\n    ");
}

function faqJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return `<script type="application/ld+json">${JSON.stringify(data).replaceAll("<", "\\u003c")}</script>`;
}

function page(url, meta) {
  const html = render(url);
  if (!html || html.length < 200) throw new Error(`prerender: empty render for ${url}`);
  const start = template.indexOf(HEAD_START);
  const end = template.indexOf(HEAD_END) + HEAD_END.length;
  return (template.slice(0, start) + headFor(meta) + template.slice(end))
    .replace("<!--route-jsonld-->", meta.path === "/" ? faqJsonLd() : "")
    .replace("<!--app-html-->", html);
}

const written = [];
for (const meta of ROUTES) {
  const file = meta.path === "/" ? "index.html" : `${meta.path.slice(1)}.html`;
  fs.writeFileSync(path.join(dist, file), page(meta.path, meta));
  written.push(`${meta.path} -> dist/${file}`);
}
fs.writeFileSync(path.join(dist, "404.html"), page("/__not-found__", NOT_FOUND_META));
written.push("404 -> dist/404.html");

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerender: ${written.length} pages`);
for (const line of written) console.log(`  ${line}`);
