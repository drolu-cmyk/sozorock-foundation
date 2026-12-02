import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync, existsSync } from "node:fs";
import { economicOutlooks } from "../src/outlooks.js";
import { getSeoForPath } from "../src/seoRuntime.js";
import worker from "../worker/index.js";

const outlook = economicOutlooks[0];
const tableCount = o => o.article.sections.reduce((sum, s) => {
  const data = o.exhibits[s.exhibit].data;
  return sum + (Array.isArray(data) ? 1 : Object.values(data).filter(Array.isArray).length);
}, 0);

test("the newest outlook leads and every edition keeps its own page", () => {
  assert.equal(outlook.slug, "economic-outlook-december-2026");
  assert.deepEqual(economicOutlooks.map(o => o.slug), ["economic-outlook-december-2026", "economic-outlook-october-2026"]);
  for (const o of economicOutlooks) {
    assert.ok(existsSync(`dist/client${o.path}.html`), o.path);
    for (const n of Object.keys(o.exhibits)) assert.ok(existsSync(`public${o.assetBase}/exhibit-${n}.svg`), `${o.slug} exhibit ${n}`);
  }
  const october = readFileSync(`dist/client${economicOutlooks[1].path}.html`, "utf8");
  assert.ok(october.includes("Download the nine-page report"));
  assert.ok(october.includes("The outlook through October 2027"));
});

test("outlook article is crawlable, citable, and readable before verified download", () => {
  const html = readFileSync(`dist/client${outlook.path}.html`, "utf8");
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
  assert.ok(html.includes(outlook.abstract));
  for (const route of [outlook.path, outlook.accessPath, "/publications", "/index"]) {
    const page = readFileSync(`dist/client${route}.html`, "utf8");
    assert.ok(!page.includes(`href="${outlook.accessPath}"`), route);
  }
  for (const section of outlook.article.sections) assert.ok(html.includes(section.heading));
  assert.equal((html.match(/<table>/g) || []).length, tableCount(outlook));
  assert.doesNotMatch(html, /Download the 18-page report|Free PDF with email verification/);
  assert.ok(html.includes(outlook.article.outlook_heading));
  assert.doesNotMatch(html, /nine-page|Nine pages|October 2027/);
  assert.match(html, new RegExp(`property="og:title" content="${outlook.shareTitle}"`));
  assert.match(html, /citation_author" content="Adeyemo, Oluwabiyi"/);
  assert.match(html, /0009-0008-5215-5609/);
  // External sources may be PDFs; the report itself must never be linked before verification.
  assert.doesNotMatch(html, /citation_doi|citation_pdf_url|href="(?:\/|https?:\/\/[^"\/]*sozorock)[^"<>]*\.pdf(?:["?])/i);
  assert.ok(html.includes(outlook.socialImage));
  assert.ok(existsSync(`public${outlook.socialImage}`));
  assert.ok(readFileSync("public/sitemap.xml", "utf8").includes(outlook.canonicalUrl));
  const seo = getSeoForPath(outlook.path);
  assert.equal(seo.ogType, "article");
  assert.equal(seo.imageAlt, outlook.imageAlt);
  const access = getSeoForPath(outlook.accessPath);
  assert.match(access.robots, /noindex/);
});

test("outlook access validates the request and uses the matching verified delivery record", async () => {
  const october = economicOutlooks[1];
  let forwarded;
  const response = await worker.fetch(new Request(`https://www.sozorockfoundation.org/api/publications/access/${october.slug}`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({firstName:"Amina",lastName:"Okafor",email:"amina@example.org",organization:"Not provided by reader",sector:"Other",cityOrRegion:"Not provided by reader",state:"Not provided by reader",country:"Not provided by reader",reason:"Publication access requested without optional readership details.",deliveryConsent:true,updatesConsent:false,website:""}),
  }), { UPSTREAM_FETCH: async (url, init) => { forwarded={url, body:JSON.parse(init.body)};return Response.json({accepted:true,verificationSent:true}); } });
  assert.equal(response.status, 200);
  assert.equal(forwarded.url, "https://health.sozorockfoundation.org/api/publications/access/economic-outlook-october-2026");
  assert.equal(forwarded.body.updatesConsent, false);
  assert.equal((await response.json()).verificationSent, true);
});
