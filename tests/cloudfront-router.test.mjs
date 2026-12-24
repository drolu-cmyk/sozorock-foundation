import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";
import { APP_ROUTES, LEGACY_ROUTES } from "../worker/index.js";

const template = (await readFile(new URL("../infra/cloudformation/parent-cloudfront.yml", import.meta.url), "utf8")).replaceAll("\r\n", "\n");
const marker = "      FunctionCode: |\n";
const start = template.indexOf(marker);
assert.notEqual(start, -1);
const remaining = template.slice(start + marker.length);
const end = remaining.search(/^\s{2}\S/mu);
const source = (end === -1 ? remaining : remaining.slice(0, end))
  .split("\n")
  .map((line) => line.startsWith("        ") ? line.slice(8) : line)
  .join("\n");
const context = vm.createContext({ encodeURIComponent, Object });
vm.runInContext(source, context);

function request(uri, { host = "www.sozorockfoundation.org", querystring = {} } = {}) {
  return context.handler({ request: { uri, headers: { host: { value: host } }, querystring } });
}

test("CloudFront permanently canonicalizes the apex and preserves path/query", () => {
  const result = request("/platforms", {
    host: "sozorockfoundation.org",
    querystring: { source: { value: "apex" } },
  });
  assert.equal(result.statusCode, 308);
  assert.equal(result.headers.location.value, "https://www.sozorockfoundation.org/platforms?source=apex");
});

test("CloudFront serves every page the build makes, and nothing it does not", async () => {
  const built = (await readdir(new URL("../dist/client/", import.meta.url), { recursive: true }))
    .filter((file) => file.endsWith(".html") && !/^(404|_not-found)\.html$/u.test(file))
    .map((file) => file === "index.html" ? "/" : `/${file.replaceAll("\\", "/").replace(/\.html$/u, "")}`);
  assert.deepEqual(built.sort(), [...APP_ROUTES].sort());
  for (const route of built) assert.equal(request(route).uri, route === "/" ? "/index.html" : `${route}.html`);
});

test("CloudFront preserves unknown paths for a true S3/CloudFront 404", () => {
  assert.equal(request("/not-a-route").uri, "/not-a-route");
});

test("CloudFront sends every earlier address to its page and keeps the query", () => {
  for (const [from, to] of LEGACY_ROUTES) {
    const moved = request(from, { querystring: { ref: { value: "old" } } });
    const [path, section] = to.split("#");
    assert.equal(moved.statusCode, 301, from);
    assert.equal(moved.headers.location.value, `${path}?ref=old${section ? `#${section}` : ""}`, from);
  }
  // Reports open directly, so each old sign-up page leads to its report.
  for (const slug of ["hsa-v1-2026", "rrg-v1-2025", "rebs-v1-2025", "economic-outlook-october-2026", "economic-outlook-december-2026"]) {
    const moved = request(`/publication/${slug}/access`);
    assert.equal(moved.statusCode, 301);
    assert.equal(moved.headers.location.value, `/publication/${slug}`);
  }
});

test("a trailing slash can never send a visitor to another website", () => {
  assert.equal(request("//example.org/").headers.location.value, "/example.org");
  assert.equal(request("/events/").headers.location.value, "/events");
});

test("the retired report sign-up stops at the edge and the contact form still passes", () => {
  assert.equal(request("/api/publications/access/hsa-v1-2026").statusCode, 410);
  assert.equal(request("/api/publications/verify").uri, "/api/publications/verify");
  assert.equal(request("/api/contact").uri, "/api/contact");
});

test("CloudFront answers the switched off website guide at the edge", () => {
  for (const path of ["/api/navigator", "/api/navigator/private"]) {
    const response = request(path);
    assert.equal(response.statusCode, 410);
  }
  assert.doesNotMatch(template, /PathPattern: \/api\/navigator/u);
  assert.match(template, /Aliases: !If[\s\S]*\[!Ref CanonicalDomain\]/u);
});
