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

test("the opening prioritizes the class photo and loads the roundtable on demand", () => {
  const home = readFileSync(root + "/index.html", "utf8");
  const poster = "/media/ai-lab/ai-lab-film-poster.webp";
  const preload = home.indexOf('<link rel="preload" as="image" fetchpriority="high" href="' + poster);
  assert.ok(preload >= 0 && preload < home.indexOf('as="font"'));
  assert.ok(home.includes('src="' + poster + '"'));
  assert.match(home, /<video[^>]+preload="none"[^>]+forum-0\.mp4/);
  for (const [name,limit] of [["forum.webp",150000],...Array.from({length:8},(_,i) => ["forum-" + i + ".mp4",350000])]) {
    const size = statSync(root + "/media/films/" + name).size;
    assert.ok(size > 0 && size < limit);
  }
  assert.equal((home.match(/<article hidden=""/g) || []).length,7);
});
