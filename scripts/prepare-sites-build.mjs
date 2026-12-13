#!/usr/bin/env node
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { build, createServer } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { fileURLToPath } from "node:url";
import { getSeoForPath } from "../src/seoRuntime.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const index = path.join(dist, "client", "index.html");
const worker = path.join(root, "worker", "index.js");
const hosting = path.join(root, ".openai", "hosting.json");
const permanentRoutes = [
  "/ai-society",
  "/contact",
  "/platforms",
  "/platforms/health",
  "/platforms/ai-lab",
  "/workforce",
  "/publications",
  "/events",
  "/about",
  "/leadership",
  "/partner",
  "/support",
  "/standards",
  "/privacy",
  "/accessibility",
  "/nondiscrimination",
  "/terms",
  "/shelf-life",
  "/publication/security-review-no-1",
  "/publication/economic-outlook-december-2026",
  "/publication/economic-outlook-december-2026/access",
  "/publication/economic-outlook-october-2026",
  "/publication/economic-outlook-october-2026/access",
  "/publication/hsa-v1-2026",
  "/publication/hsa-v1-2026/access",
  "/publication/rrg-v1-2025",
  "/publication/rrg-v1-2025/access",
  "/publication/rebs-v1-2025",
  "/publication/rebs-v1-2025/access",
];

for (const file of [index, worker, hosting]) {
  if (!existsSync(file)) throw new Error("Missing production build input: " + file);
}

mkdirSync(path.join(dist, "server"), { recursive: true });
mkdirSync(path.join(dist, ".openai"), { recursive: true });
copyFileSync(worker, path.join(dist, "server", "index.js"));
copyFileSync(hosting, path.join(dist, ".openai", "hosting.json"));

// Compile the guide separately so a design change cannot split or invalidate
// the existing application bundle. Public assets were copied by the site build.
await build({
  build: {
    emptyOutDir: false,
    copyPublicDir: false,
    rolldownOptions: { input: "design.html" },
  },
});

const baseHtml = readFileSync(index, "utf8");
const renderServer = await createServer({ server: { middlewareMode: true, warmup: { clientFiles: [] }, watch: null }, optimizeDeps: { noDiscovery: true, include: [] }, appType: "custom" });
const { screen } = await renderServer.ssrLoadModule("/src/screens.jsx");
const { DesignPage } = await renderServer.ssrLoadModule("/src/design/DesignPage.jsx");
const designHtml = readFileSync(path.join(dist, "client", "design.html"), "utf8");

function escapeAttribute(value) {
  return String(value)
    .replace(/&/gu, "&amp;")
    .replace(/"/gu, "&quot;")
    .replace(/</gu, "&lt;")
    .replace(/>/gu, "&gt;");
}

function replaceTitle(html, value) {
  return html.replace(/<title>[\s\S]*?<\/title>/u, `<title>${escapeAttribute(value)}</title>`);
}

function upsertMeta(html, attribute, name, content) {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");
  const pattern = new RegExp(`<meta\\s+${attribute}="${escapedName}"[^>]*>`, "u");
  const tag = `<meta ${attribute}="${escapeAttribute(name)}" content="${escapeAttribute(content)}" />`;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace("</head>", `    ${tag}\n  </head>`);
}

function upsertCanonical(html, href) {
  const tag = `<link rel="canonical" href="${escapeAttribute(href)}" />`;
  return /<link\s+rel="canonical"[^>]*>/u.test(html)
    ? html.replace(/<link\s+rel="canonical"[^>]*>/u, tag)
    : html.replace("</head>", `    ${tag}\n  </head>`);
}

async function routeHtml(route) {
  const seo = getSeoForPath(route);
  const design = route === "/design";
  const page = design ? createElement(DesignPage) : await screen(route);
  let html = replaceTitle(design ? designHtml : baseHtml, seo.title);
  html = html.replace('<div id="root"></div>', () => `<div id="root">${renderToString(page)}</div>`);
  if (route === "/") {
    // Request just the matching first frame before fonts and below the fold posters.
    const frames = [
      '<link rel="preload" as="image" fetchpriority="high" href="/media/films/home-mobile.webp" media="(max-width: 55rem)" />',
      '<link rel="preload" as="image" fetchpriority="high" href="/media/films/home-desktop.webp" media="not all and (max-width: 55rem)" />',
    ].join("\n    ");
    html = html.replace(/<meta name="viewport"[^>]*>/u, tag => tag + "\n    " + frames);
  }
  html = upsertCanonical(html, seo.canonicalUrl);
  html = upsertMeta(html, "name", "description", seo.description);
  html = upsertMeta(html, "name", "keywords", seo.keywords);
  html = upsertMeta(html, "name", "robots", seo.robots);
  html = upsertMeta(html, "property", "og:site_name", "The SozoRock Foundation");
  html = upsertMeta(html, "property", "og:locale", "en_US");
  html = upsertMeta(html, "property", "og:title", seo.socialTitle || seo.title);
  html = upsertMeta(html, "property", "og:description", seo.socialDescription || seo.description);
  html = upsertMeta(html, "property", "og:url", seo.canonicalUrl);
  html = upsertMeta(html, "property", "og:type", seo.ogType);
  html = upsertMeta(html, "property", "og:image", seo.image);
  html = upsertMeta(html, "property", "og:image:secure_url", seo.image);
  html = upsertMeta(html, "property", "og:image:type", "image/png");
  html = upsertMeta(html, "property", "og:image:width", String(seo.imageWidth));
  html = upsertMeta(html, "property", "og:image:height", String(seo.imageHeight));
  html = upsertMeta(html, "property", "og:image:alt", seo.imageAlt);
  html = upsertMeta(html, "name", "twitter:card", "summary_large_image");
  html = upsertMeta(html, "name", "twitter:domain", "sozorockfoundation.org");
  html = upsertMeta(html, "name", "twitter:site", "@srockfoundation");
  html = upsertMeta(html, "name", "twitter:creator", "@srockfoundation");
  html = upsertMeta(html, "name", "twitter:title", seo.socialTitle || seo.title);
  html = upsertMeta(html, "name", "twitter:description", seo.socialDescription || seo.description);
  html = upsertMeta(html, "name", "twitter:image", seo.image);
  html = upsertMeta(html, "name", "twitter:image:alt", seo.imageAlt);
  if (seo.publication) {
    html = upsertMeta(html, "property", "article:published_time", seo.publication.dateMachine || seo.publication.date);
    html = upsertMeta(html, "property", "article:section", seo.publication.theme);
    if (seo.publication.dateModified) html = upsertMeta(html, "property", "article:modified_time", seo.publication.dateModified);
    if (/Adeyemo/u.test(seo.publication.author || "")) html = upsertMeta(html, "property", "article:author", "https://www.sozorockfoundation.org/leadership");
    const citation = {
      citation_title: seo.publication.bibliographicTitle || `${seo.publication.title}, ${seo.publication.volume}: ${seo.publication.subtitle || seo.publication.tagline}`,
      citation_author: seo.publication.citationAuthor || "Adeyemo, Oluwabiyi",
      citation_publication_date: String(seo.publication.dateMachine || seo.publication.date).replace(/-/gu, "/"),
      citation_technical_report_institution: seo.publication.publisher || "The SozoRock Foundation, Inc.",
      citation_technical_report_number: seo.publication.reportNumber,
      citation_abstract_html_url: seo.canonicalUrl,
      citation_publisher: seo.publication.publisher || "The SozoRock Foundation, Inc.",
      citation_isbn: seo.publication.isbn,
      citation_language: seo.publication.languageCode || "en-US",
      citation_abstract: seo.publication.minimalMetadata ? null : seo.publication.abstract || seo.publication.description,
      citation_doi: seo.publication.doi,
    };
    Object.entries(citation).forEach(([name, content]) => {
      if (content) html = upsertMeta(html, "name", name, content);
    });
  }
  const schema = JSON.stringify(seo.schema).replace(/</gu, "\\u003c");
  html = html.replace(/\s*<script id="site-schema"[\s\S]*?<\/script>/u, "");
  return html.replace("</head>", `    <script id="site-schema" type="application/ld+json">${schema}</script>\n  </head>`);
}

writeFileSync(index, await routeHtml("/"));
// The guide is a standalone preview entry, outside the permanent production routes.
writeFileSync(path.join(dist, "client", "design.html"), await routeHtml("/design"));
// Keep the series available for page review. Only routed pages enter the sitemap.
writeFileSync(path.join(dist, "client", "security-review.html"), await routeHtml("/security-review"));

let notFoundHtml = await routeHtml("/__not-found");
notFoundHtml = upsertMeta(notFoundHtml, "name", "robots", "noindex, follow, noarchive");
notFoundHtml = notFoundHtml.replace(/<link\s+rel="canonical"[^>]*>\s*/u, "");
writeFileSync(path.join(dist, "client", "404.html"), notFoundHtml);

for (const route of permanentRoutes) {
  const routeFile = path.join(dist, "client", `${route.slice(1)}.html`);
  mkdirSync(path.dirname(routeFile), { recursive: true });
  writeFileSync(routeFile, await routeHtml(route));
}

// Preserve reviewed video data and publication dates. The route list and the
// robots directives determine which records belong in the generated sitemap.
const originalMap = readFileSync(path.join(root, "public", "sitemap.xml"), "utf8");
const records = new Map([...originalMap.matchAll(/<url><loc>([^<]+)<\/loc>[\s\S]*?<\/url>/gu)].map(([xml, loc]) => [loc, xml]));
const urls = ["/", ...permanentRoutes].map(getSeoForPath).filter(seo => !seo.robots.includes("noindex")).map(seo => {
  const loc = seo.canonicalUrl + (seo.canonicalUrl === "https://www.sozorockfoundation.org" ? "/" : "");
  return records.get(loc) || `<url><loc>${loc}</loc></url>`;
});
const rootTag = originalMap.match(/<urlset[^>]*>/u)[0];
writeFileSync(path.join(dist, "client", "sitemap.xml"), [
  '<?xml version="1.0" encoding="UTF-8"?>', rootTag, ...urls.map(url => "  " + url), "</urlset>", "",
].join("\n"));

console.log(`Prepared CloudFront build with ${permanentRoutes.length} crawler-ready route entries and the dynamic React runtime.`);

await renderServer.close();
