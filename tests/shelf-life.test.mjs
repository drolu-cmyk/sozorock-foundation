import { existsSync } from "node:fs";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";
import worker, { APP_ROUTES, LEGACY_ROUTES } from "../worker/index.js";
import { getSeoForPath } from "../src/seoRuntime.js";
import { AUDIENCES, shelfLife } from "../src/site/shelfLifeModel.js";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const visible = (html) => html.replace(/<script[\s\S]*?<\/script>/gu, "").replace(/<[^>]+>/gu, " ").replace(/\s+/gu, " ");

test("the Shelf-Life Test is a permanent route with a permanent redirect from /shelf-life-test", async () => {
  assert.ok(APP_ROUTES.has("/shelf-life"));
  assert.equal(LEGACY_ROUTES.get("/shelf-life-test"), "/shelf-life");

  const redirect = await worker.fetch(new Request("https://example.test/shelf-life-test?from=share", { headers: { accept: "text/html" } }), {
    ASSETS: { fetch: async () => { throw new Error("assets should not be called"); } },
  });
  assert.equal(redirect.status, 301);
  assert.equal(redirect.headers.get("location"), "/shelf-life?from=share");

  const build = await read("../scripts/prepare-sites-build.mjs");
  assert.match(build, /"\/shelf-life",/u);
  const app = await read("../src/App.jsx");
  assert.match(await read("../src/screens.jsx"), /key === "\/shelf-life"/u);
  assert.match(app, /"\/shelf-life-test": "\/shelf-life"/u);
});

test("CloudFront rewrites /shelf-life and redirects /shelf-life-test", async () => {
  const template = (await read("../infra/cloudformation/parent-cloudfront.yml")).replaceAll("\r\n", "\n");
  const marker = "      FunctionCode: |\n";
  const remaining = template.slice(template.indexOf(marker) + marker.length);
  const end = remaining.search(/^\s{2}\S/mu);
  const source = (end === -1 ? remaining : remaining.slice(0, end)).split("\n").map((line) => (line.startsWith("        ") ? line.slice(8) : line)).join("\n");
  const context = vm.createContext({ encodeURIComponent, Object });
  vm.runInContext(source, context);
  const request = (uri) => context.handler({ request: { uri, headers: { host: { value: "www.sozorockfoundation.org" } }, querystring: {} } });
  assert.equal(request("/shelf-life").uri, "/shelf-life.html");
  const legacy = request("/shelf-life-test");
  assert.equal(legacy.statusCode, 301);
  assert.equal(legacy.headers.location.value, "/shelf-life");
});

test("the sitemap lists the canonical Shelf-Life Test and never the redirect", async () => {
  for (const file of ["../public/sitemap.xml", "../dist/client/sitemap.xml"]) {
    const sitemap = await read(file);
    assert.match(sitemap, /<loc>https:\/\/www\.sozorockfoundation\.org\/shelf-life<\/loc>/u, file);
    assert.doesNotMatch(sitemap, /shelf-life-test/u, file);
  }
});

test("SEO carries the approved title, keywords and full social description", () => {
  const seo = getSeoForPath("/shelf-life");
  assert.equal(seo.title, "Shelf-Life Test: Is your data already exposed? | The SozoRock Foundation");
  assert.equal(seo.canonicalUrl, "https://www.sozorockfoundation.org/shelf-life");
  assert.ok(seo.description.length <= 160);
  assert.match(seo.socialDescription, /data held by people, businesses and government/u);
  for (const keyword of ["post-quantum cryptography", "harvest now decrypt later", "Q-Day", "ML-KEM", "quantum readiness", "Shelf-Life Test"]) assert.ok(seo.keywords.includes(keyword), keyword);
});

test("Mosca's inequality drives the verdict", () => {
  assert.equal(shelfLife({ secret: 50, switchYears: 3, qDay: 8 }).verdict, "exposed");
  assert.equal(shelfLife({ secret: 50, switchYears: 3, qDay: 8 }).value, 45);
  assert.equal(shelfLife({ secret: 3, switchYears: 2, qDay: 5 }).verdict, "exposed");
  assert.equal(shelfLife({ secret: 3, switchYears: 2, qDay: 5 }).unit, "years of margin");
  assert.equal(shelfLife({ secret: 2, switchYears: 2, qDay: 5 }).title, "Cutting it close");
  assert.equal(shelfLife({ secret: 1, switchYears: 1, qDay: 5 }).verdict, "close");
  assert.equal(shelfLife({ secret: 1, switchYears: 1, qDay: 6 }).title, "Inside your margin");
  assert.equal(shelfLife({ secret: 3, switchYears: 2, qDay: 5 }).title, "No margin");
  const bar = shelfLife({ secret: 20, switchYears: 5, qDay: 8 }).bar;
  assert.equal(bar.protectedPct + bar.exposedPct, 100);
  assert.deepEqual([AUDIENCES.you.secret, AUDIENCES.you.switchYears, AUDIENCES.business.secret, AUDIENCES.business.switchYears, AUDIENCES.government.secret, AUDIENCES.government.switchYears], [50, 3, 20, 5, 25, 7]);
});

test("the prebuilt page is user controlled, private and follows the copy rules", async () => {
  const html = await read("../dist/client/shelf-life.html");
  assert.equal((html.match(/<h1[ >]/gu) || []).length, 1);
  assert.doesNotMatch(html, /shelf-life-4x5\.mp4/u);
  assert.match(html, /href="#shelf-life-test"/u);
  assert.equal((html.match(/aria-pressed="/gu) || []).length, 3);
  assert.equal((html.match(/type="range"/gu) || []).length, 3);
  const testSection = html.slice(html.indexOf('id="shelf-life-test"'), html.indexOf('id="shelf-life-why-title"'));
  assert.ok(testSection.length > 0);
  assert.doesNotMatch(testSection, /<form|fetch\(|localStorage/u);
  const text = visible(html);
  for (const phrase of ["How long must your data stay private?", "Your answers never leave your browser.", "Time shortfall", "Based on Mosca’s inequality", "Dr. Oluwabiyi Adeyemo", "Director of Strategic Initiatives", "Get the Briefing"]) assert.ok(text.includes(phrase), phrase);
  assert.doesNotMatch(text, /—|–|\bnote\b|Proposed/iu);
  for (const [, attributes] of html.matchAll(/<a([^>]*href="https?:[^"]*"[^>]*)>/gu)) assert.match(attributes, /rel="noopener"/u);
});

test("the poster ships without tool metadata", async () => {
  const bytes = await readFile(new URL("../public/media/shelf-life/shelf-life-poster.webp", import.meta.url));
  assert.equal(bytes.subarray(0, 4).toString("latin1"), "RIFF");
  // Only the approved artist and rights owner may be in the EXIF directory.
  const pos = bytes.indexOf("EXIF");
  assert.ok(pos > 0);
  const tiff = bytes.subarray(pos + 8, pos + 8 + bytes.readUInt32LE(pos + 4));
  assert.equal(tiff.readUInt32BE(0), 0x4d4d002a);
  const offset = tiff.readUInt32BE(4);
  assert.equal(tiff.readUInt16BE(offset), 2);
  const credits = new Map();
  for (let i = 0; i < 2; i++) {
    const field = offset + 2 + i * 12;
    assert.equal(tiff.readUInt16BE(field + 2), 2);
    const beg = tiff.readUInt32BE(field + 8);
    const end = beg + tiff.readUInt32BE(field + 4) - 1;
    credits.set(tiff.readUInt16BE(field), tiff.toString("ascii", beg, end));
  }
  assert.equal(tiff.readUInt32BE(offset + 26), 0);
  assert.equal(credits.get(315), "Dr. Olu Adeyemo");
  assert.equal(credits.get(33432), "The SozoRock Foundation");
  const body = bytes.toString("latin1").toLowerCase();
  for (const marker of ["python", "pil", "claude", "anthropic", "ffmpeg", "xmp", "lavf", "lavc", "blender", "remotion", "codex"]) assert.ok(!body.includes(marker), marker);
});

test("the Research page links quietly to the Shelf-Life Test", async () => {
  const html = await read("../dist/client/publications.html");
  assert.match(html, /href="\/shelf-life"/u);
});
