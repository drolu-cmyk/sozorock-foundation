import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import test from "node:test";
import { films } from "../src/site/films.js";

const root = "dist/client";
for (const [key, film] of Object.entries(films)) {
  test("film, captions and public record stay together for " + key, () => {
    const html = readFileSync(root + (film.path === "/" ? "/index" : film.path) + ".html", "utf8");
    const prefix = "/media/films/" + key;
    const src = key === "foundation" ? "/media/foundation-film-1080.mp4" : prefix + ".mp4";
    for (const path of [src, prefix + ".webm", prefix + ".webp", prefix + ".vtt"]) {
      assert.ok(html.includes(path), path);
      const bytes = statSync(root + path).size;
      assert.ok(bytes > 0 && bytes < (path.endsWith(".webp") ? 150000 : 25000000), path);
    }
    const track = readFileSync(root + prefix + ".vtt", "utf8");
    const words = track.trim().split(/\r?\n/).filter(line => line && line !== "WEBVTT" && !line.includes("-->"));
    assert.equal(words.join(" "), film.script.join(" "));
    assert.ok(html.includes("Transcript"));
    assert.ok(html.includes("PT" + film.duration + "S"));
  });
}

test("each audible film carries its own audio stream and English cues", () => {
  for (const [key, film] of Object.entries(films)) {
    const stem = root + "/media/films/" + key;
    const mp4 = readFileSync(key === "foundation" ? root + "/media/foundation-film-1080.mp4" : stem + ".mp4");
    assert.ok(mp4.includes("mp4a"), key);
    assert.ok(readFileSync(stem + ".webm").includes("A_OPUS"), key);
    const caption = readFileSync(stem + ".vtt", "utf8");
    const cues = [...caption.matchAll(/^(\d+:\d\d:\d\d\.\d+) --> (\d+:\d\d:\d\d\.\d+)$/gm)];
    const seconds = (t) => t.split(":").reduce((n, v) => 60 * n + Number(v), 0);
    let last = 0;
    assert.ok(cues.length);
    for (const [, from, to] of cues) {
      assert.ok(seconds(from) >= last && seconds(to) > seconds(from), key);
      last = seconds(to);
    }
    assert.ok(last <= film.duration, key);
    if (["foundation", "society"].includes(key)) assert.match(caption, /artificial intelligence/);
  }
});

test("the Foundation opens with its mission and keeps the class film on its program page", () => {
  const home = readFileSync(root + "/index.html", "utf8");
  const lab = readFileSync(root + "/platforms/ai-lab.html", "utf8");
  const preload = home.indexOf('<link rel="preload" as="image" fetchpriority="high" href="/media/rrg-cover.webp"');
  assert.ok(preload >= 0 && preload < home.indexOf('as="font"'));
  assert.doesNotMatch(home, /ai-lab-film|films\/forum|Eric is 85/);
  assert.doesNotMatch(home.match(/<main[\s\S]*?<\/main>/)[0], /AI Lab|ai-lab/);
  assert.ok(lab.includes("ai-lab-film-1080.mp4"));
  const map = readFileSync(root + "/sitemap.xml","utf8");
  const record = map.match(/<url>[^\n]*<video:video>[^\n]*<\/url>/)[0];
  assert.ok(record.includes("/platforms/ai-lab</loc>"));
});
