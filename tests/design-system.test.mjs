import { readFile, stat } from "node:fs/promises";
import assert from "node:assert/strict";
import test from "node:test";
import { APP_ROUTES } from "../worker/index.js";

const built = (path) => new URL("../dist/client/" + path, import.meta.url);
const html = await readFile(built("design.html"), "utf8");
const plain = (s) => s.replace(/<[^>]+>/gu, " ").replaceAll("&#x27;", "'").replace(/\s+/gu, " ").trim();

test("the design guide is a separate, prerendered, unindexed page", async () => {
  const sitemap = await readFile(built("sitemap.xml"), "utf8");
  assert.ok(!sitemap.includes("/design"));
  assert.ok(html.includes('rel="canonical" href="https://www.sozorockfoundation.org/design"'));
  assert.match(html, /<meta name="robots" content="noindex/u);
  assert.match(html, /<title>Design system \| The SozoRock Foundation<\/title>/u);
  assert.match(html, /src="\/assets\/design-[^"]+\.js"/u);
  assert.equal(plain(html.match(/<h1[^>]*>(.*?)<\/h1>/u)[1]), "Healthier communities. Stronger systems. A say in what's next.");
  assert.equal(html.match(/<fieldset disabled=""/gu)?.length, 2, "forms are inert without hydration");
  assert.doesNotMatch(await readFile(built("index.html"), "utf8"), /\/assets\/design-|id="foundations"/u);
});

test("all six approved stills stay within the poster budget", async () => {
  for (const art of ["counties", "crossing", "edition"]) {
    for (const size of ["", "-small"]) {
      const image = await stat(built("design-media/" + art + size + ".webp"));
      assert.ok(image.size > 0 && image.size < 150000, art + size);
    }
  }
  const path = html.match(/href="\/(assets\/design-[^"]+\.css)"/u)[1];
  const css = await readFile(built(path), "utf8");
  assert.doesNotMatch(css, /gradient\(|https?:\/\//iu);
  assert.match(css, /prefers-reduced-motion/u);
});

test("both rows of the exhibit have matching accessible bars and data", () => {
  const table = plain(html.match(/<table>(.*?)<\/table>/u)[1]);
  for (const value of ["11.7", "42.6"]) {
    assert.ok(html.includes(value + " percent.</title>"));
    assert.ok(html.includes('width="' + value + '%"'));
    assert.ok(table.includes(value + " %") || table.includes(value + "%"));
  }
  assert.match(html, /US Bureau of Labor Statistics, November 6, 2026/u);
});

test("the AI Lab example preserves the class account and caption text", async () => {
  const home = plain((await readFile(built("index.html"), "utf8")).replaceAll("↗", ""));
  const section = html.match(/<section id="film".*?<\/section>/u)[0];
  const story = plain(section.split('<div class="feature-media">')[0]);
  assert.ok(story.startsWith("SozoRock AI Lab Eric is 85."));
  assert.ok(!home.includes(story));
  const lab = plain((await readFile(built("platforms/ai-lab.html"), "utf8")).replaceAll("↗", ""));
  assert.ok(lab.includes(story));
  for (const ext of ["-720.mp4", "-1080.mp4", "-poster.webp", ".vtt"]) {
    assert.ok(section.includes("/media/ai-lab/ai-lab-film" + ext));
  }
  const captions = await readFile(built("media/ai-lab/ai-lab-film.vtt"), "utf8");
  const text = captions.trim().split(/\r?\n\r?\n/u).slice(1).map(cue => cue.split(/\r?\n/u).slice(2).join(" ")).join(" ");
  assert.equal(plain(section.split("Transcript</summary>")[1]), text);
});

test("no byline or schema links to ORCID and both primary care exhibits identify the source", async () => {
  for (const route of APP_ROUTES) {
    const page = await readFile(built((route.slice(1) || "index") + ".html"), "utf8");
    assert.doesNotMatch(page, /orcid\.org/iu, route);
    if (["/platforms/health", "/events"].includes(route)) {
      assert.match(page, /Orleans County, New York State.*13,400/u);
      assert.match(page, /Genesee County, New York State.*3,210/u);
      assert.match(page, /2025-2030-gow-cha_chip_csp_fullnarrative-updated#page=98/u);
      assert.match(page, /2025-2030-gow-cha_chip_csp_fullnarrative-updated#page=41/u);
      assert.doesNotMatch(page, /12,000|independently verified the ratio/u);
    }
  }
});
