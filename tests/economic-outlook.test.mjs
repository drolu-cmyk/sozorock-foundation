import { webEdition } from "../src/site/briefs.js";
import assert from "node:assert/strict";
import test from "node:test";
import { createHash } from "node:crypto";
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
  assert.ok(october.includes("Request the report"));
  assert.ok(october.includes(`href="${economicOutlooks[1].accessPath}"`));
  assert.ok(october.includes("Free PDF with email verification."));
  assert.ok(!october.includes(outlook.publicPdf));
  assert.ok(october.includes("The outlook through October 2027"));
});

test("December article is crawlable, citable, and opens the approved full report", () => {
  const html = readFileSync(`dist/client${outlook.path}.html`, "utf8");
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
  const edition = webEdition(outlook);
  assert.ok(html.includes(edition.summary));
  assert.ok(html.includes(outlook.bibliographicTitle));
  const pdfPath = "/media/outlooks/december-2026/sozorock-outlook-december-2026.pdf";
  assert.equal(outlook.publicPdf, pdfPath);
  const pdf = readFileSync(`dist/client${pdfPath}`);
  assert.equal(createHash("sha256").update(pdf).digest("hex"), "7bda5bac9c71ccb2eda62d5c0334bdbb8818f20bf3bc536100d11ef1623691ba");
  for (const route of [outlook.path, outlook.accessPath, "/publications", "/index"]) {
    const page = readFileSync(`dist/client${route}.html`, "utf8");
    assert.ok(!page.includes(`href="${outlook.accessPath}"`), route);
    const pdfLinks = [...page.matchAll(/<a\b[^>]*>/g)].map(([tag]) => ({
      tag, href: tag.match(/\bhref="([^"]+)"/)?.[1],
    })).filter(({ href }) => href?.startsWith("/") && /\.pdf(?:$|[?#])/i.test(href));
    assert.deepEqual([...new Set(pdfLinks.map(link => link.href))], [pdfPath], route);
    assert.ok(pdfLinks.some(({ tag }) => /\sdownload(?:[=>\s])/.test(tag)), route);
    if (route === outlook.path || route === outlook.accessPath) {
      assert.ok(pdfLinks.some(({ tag }) => !/\sdownload(?:[=>\s])/.test(tag)), route);
      assert.doesNotMatch(page, /name="deliveryConsent"|Free PDF with email verification/);
    }
  }
  for (const record of economicOutlooks) {
    const summary = webEdition(record);
    const page = readFileSync("dist/client" + record.path + ".html", "utf8");
    assert.deepEqual(summary.sections.map(s => s.exhibit), record.article.sections.map(s => s.exhibit));
    assert.equal((page.match(/<table>/gu) || []).length, tableCount(record));
    for (const section of summary.sections) {
      for (const title of [section.heading, section.finding]) {
        assert.ok(page.includes(title), title);
        assert.ok(title.split(/\s+/u).length <= 8, title);
      }
      for (const paragraph of section.paragraphs) assert.ok(paragraph.split(/\s+/u).length <= 45, paragraph);
    }
  }
  assert.equal((html.match(/<table>/g) || []).length, tableCount(outlook));
  assert.ok(html.includes("Open the report"));
  assert.ok(html.includes(edition.outlook_heading));
  assert.doesNotMatch(html, /nine-page|Nine pages|October 2027/);
  assert.match(html, new RegExp(`property="og:title" content="${outlook.shareTitle}"`));
  assert.match(html, /citation_author" content="Adeyemo, Oluwabiyi"/);
  assert.doesNotMatch(html, /orcid|0009-0008-5215-5609/i);
  assert.doesNotMatch(html, /citation_doi|citation_pdf_url/);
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
