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
test("both opening crops have lightweight posters and video fallbacks", () => {
  for (const layout of ["desktop", "mobile"]) {
    for (const ext of ["mp4", "webm", "webp"]) {
      const file = root + "/media/films/home-" + layout + "." + ext;
      const bytes = statSync(file).size;
      assert.ok(bytes > 0 && bytes < (ext === "webp" ? 150000 : layout === "mobile" ? 3000000 : 25000000));
    }
  }
});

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

test("only the homepage asks for the matching loop poster ahead of the fonts", () => {
  const home = readFileSync(root + "/index.html", "utf8");
  const tags = home.match(/<link rel="preload" as="image"[^>]*home-(?:mobile|desktop)\.webp[^>]*>/g);
  assert.equal(tags?.length, 2);
  const breakpoint = home.match(/<source media="([^"]+)"[^>]*home-mobile\.webp/)[1];
  for (const [layout, media] of [["mobile", breakpoint], ["desktop", "not all and " + breakpoint]]) {
    const tag = tags.find(s => s.includes("home-" + layout + ".webp"));
    assert.ok(tag?.includes('media="' + media + '"'));
    assert.ok(home.indexOf(tag) < home.indexOf('as="font"'));
  }
  for (const { path } of Object.values(films)) {
    if (path !== "/") assert.doesNotMatch(readFileSync(root + path + ".html", "utf8"), /home-(mobile|desktop)\.webp/);
  }
});
