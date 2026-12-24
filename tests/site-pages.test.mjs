import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { APP_ROUTES } from "../worker/index.js";

const read = (path) => readFileSync(new URL(`../dist/client/${path}`, import.meta.url), "utf8");
const page = (route) => read(route === "/" ? "index.html" : `${route.slice(1)}.html`);
const origin = "https://www.sozorockfoundation.org";

test("every page has one heading, its own title, a short description, cards and valid schema", () => {
  const titles = new Set(), descriptions = new Set();
  for (const route of APP_ROUTES) {
    const html = page(route);
    const title = html.match(/<title>([^<]+)<\/title>/u)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/u)?.[1];
    assert.equal((html.match(/<h1[ >]/gu) || []).length, 1, `${route} heading`);
    assert.ok(title && !titles.has(title), `${route} title`); titles.add(title);
    assert.ok(description && description.length <= 160 && !descriptions.has(description), `${route} description`); descriptions.add(description);
    assert.ok(html.includes(`<link rel="canonical" href="${origin}${route === "/" ? "" : route}"`), `${route} canonical`);
    assert.match(html, /<meta name="robots" content="index, follow/u, `${route} indexable`);
    assert.match(html, /<meta property="og:title"/u);
    assert.match(html, /<meta name="twitter:card" content="summary_large_image"/u);
    const card = html.match(/<meta property="og:image" content="https:\/\/www\.sozorockfoundation\.org([^"]+)"/u)?.[1];
    assert.ok(card && existsSync(new URL(`../dist/client${card}`, import.meta.url)), `${route} card picture`);
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/u)[1]);
    assert.ok(schema["@graph"].some((item) => item["@type"] === "WebSite"), `${route} schema`);
  }
});

test("a missing page says so and stays out of search", () => {
  const html = read("404.html");
  assert.match(html, /<title>Page not found \| The SozoRock Foundation<\/title>/u);
  assert.match(html, /<meta name="robots" content="noindex/u);
  assert.doesNotMatch(html, /<link rel="canonical"/u);
});

test("search engines get every page once, and training crawlers stay out", () => {
  const sitemap = read("sitemap.xml"), robots = read("robots.txt");
  const listed = [...sitemap.matchAll(/<loc>https:\/\/www\.sozorockfoundation\.org([^<]*)<\/loc>/gu)].map((m) => m[1] || "/");
  assert.deepEqual(listed.sort(), [...APP_ROUTES].sort());
  assert.match(robots, /Sitemap: https:\/\/www\.sozorockfoundation\.org\/sitemap\.xml/u);
  assert.match(robots, /User-Agent: GPTBot\s+Disallow: \//iu);
  for (const file of ["llms.txt", "favicon.ico", "favicon.svg", "apple-touch-icon.png", "manifest.webmanifest", ".well-known/security.txt"]) assert.ok(read(file).length > 50, file);
});

test("no page carries a script of its own, so the site can refuse any script it did not ship", () => {
  const policy = readFileSync(new URL("../infra/cloudformation/parent-cloudfront.yml", import.meta.url), "utf8");
  assert.match(policy, /script-src 'self';/u);
  for (const route of APP_ROUTES) for (const [, attributes, code] of page(route).matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gu)) {
    if (/ld\+json/u.test(attributes)) continue;
    assert.match(attributes, /src="\/_next\/static\//u, route);
    assert.equal(code, "", route);
  }
});

test("every report opens with one click and no form, and keeps its citation record", () => {
  for (const [slug, doi] of [["hsa-v1-2026"], ["rrg-v1-2025", "10.65473/rrg-v1-2025"], ["rebs-v1-2025", "10.65473/rebs-v1-2025"], ["economic-outlook-october-2026"], ["economic-outlook-december-2026"]]) {
    const html = page(`/publication/${slug}`);
    assert.ok(html.includes(`href="/publication/${slug}.pdf"`), slug);
    assert.equal(readFileSync(new URL(`../dist/client/publication/${slug}.pdf`, import.meta.url)).subarray(0, 5).toString(), "%PDF-", slug);
    if (doi) assert.ok(html.includes(`https://doi.org/${doi}`), slug);
  }
});

test("every film has a poster and both film files", () => {
  let films = 0;
  for (const route of APP_ROUTES) for (const [film, poster, body] of page(route).matchAll(/<video[^>]*poster="([^"]+)"[^>]*>([\s\S]*?)<\/video>/gu)) {
    films += 1;
    assert.match(film, /aria-describedby/, 'each film says what it shows');
    for (const file of [poster, ...[...body.matchAll(/src="([^"]+)"/gu)].map((m) => m[1])]) assert.ok(existsSync(new URL(`../dist/client${file}`, import.meta.url)), `${route} ${file}`);
  }
  assert.equal(films, 7);
});

test("forms send to the Foundation's own service with consent, and say so", () => {
  const code = readFileSync(new URL("../src/behaviors/forms.js", import.meta.url), "utf8");
  assert.match(code, /fetch\('\/api\/contact'/u);
  assert.match(code, /consent: true/u);
  for (const route of ["/contact", "/support", "/events", "/ai-society"]) assert.match(page(route), /By sending this, you agree that we may use these details to reply\./u, route);
});
