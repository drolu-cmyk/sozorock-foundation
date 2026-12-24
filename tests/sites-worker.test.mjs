import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import test from "node:test";
import worker, { APP_ROUTES, LEGACY_ROUTES } from "../worker/index.js";

test("redirects the apex domain to the canonical www host", async () => {
  const response = await worker.fetch(new Request("https://sozorockfoundation.org/publications?source=apex", {
    headers: { accept: "text/html" },
  }), { ASSETS: { fetch: async () => { throw new Error("assets should not be called"); } } });

  assert.equal(response.status, 308);
  assert.equal(response.headers.get("location"), "https://www.sozorockfoundation.org/publications?source=apex");
});

test("serves every permanent route from its prebuilt route-specific HTML", async () => {
  for (const pathname of APP_ROUTES) {
    const calls = [];
    const response = await worker.fetch(new Request(`https://example.test${pathname}`, {
      headers: { accept: "text/html" },
    }), {
      ASSETS: {
        fetch: async (request) => {
          const assetPath = new URL(request.url).pathname;
          calls.push(assetPath);
          const expected = pathname === "/" ? "/index.html" : `${pathname}.html`;
          return new Response(assetPath === expected ? "app" : "unexpected route", {
            status: assetPath === expected ? 200 : 404,
          });
        },
      },
    });

    assert.equal(response.status, 200, pathname);
    assert.deepEqual(calls, [pathname === "/" ? "/index.html" : `${pathname}.html`], pathname);
  }
});

test("each old sign-up page leads to its report", async () => {
  const response = await worker.fetch(new Request("https://example.test/publication/hsa-v1-2026/access", {
    headers: { accept: "text/html" },
  }), { ASSETS: { fetch: async () => { throw new Error("assets should not be called"); } } });
  assert.equal(response.status, 301);
  assert.equal(response.headers.get("location"), "/publication/hsa-v1-2026");
});

test("redirects legacy AWS clone routes to their canonical public routes", async () => {
  for (const [pathname, destination] of LEGACY_ROUTES) {
    const response = await worker.fetch(new Request(`https://example.test${pathname}?source=legacy`, {
      headers: { accept: "text/html" },
    }), { ASSETS: { fetch: async () => { throw new Error("assets should not be called"); } } });

    assert.equal(response.status, 301, pathname);
    const [path, section] = destination.split("#");
    const query = path.startsWith("https:") ? "" : "?source=legacy";
    assert.equal(response.headers.get("location"), `${path}${query}${section ? `#${section}` : ""}`, pathname);
  }
});

test("removes trailing slashes without losing query parameters", async () => {
  const response = await worker.fetch(new Request("https://example.test/publications/?ref=library", {
    headers: { accept: "text/html" },
  }), { ASSETS: { fetch: async () => { throw new Error("assets should not be called"); } } });

  assert.equal(response.status, 308);
  assert.equal(response.headers.get("location"), "/publications?ref=library");
});

test("serves existing static assets without a fallback", async () => {
  const calls = [];
  const response = await worker.fetch(new Request("https://example.test/assets/app.js"), {
    ASSETS: {
      fetch: async (request) => {
        calls.push(new URL(request.url).pathname);
        return new Response("asset", { status: 200 });
      },
    },
  });

  assert.equal(response.status, 200);
  assert.deepEqual(calls, ["/assets/app.js"]);
});

test("renders the prerendered error document with a true 404 for an unknown route", async () => {
  const calls = [];
  const response = await worker.fetch(
    new Request("https://example.test/flow/step-two?source=share", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async (request) => {
          const url = new URL(request.url);
          calls.push(url.pathname + url.search);
          return new Response(url.pathname === "/404.html" ? "error page" : "missing", {
            status: url.pathname === "/404.html" ? 200 : 404,
          });
        },
      },
    },
  );

  assert.equal(response.status, 404);
  assert.equal(response.headers.get("x-robots-tag"), "noindex, nofollow, noarchive");
  assert.deepEqual(calls, ["/flow/step-two?source=share", "/404.html"]);
  assert.equal(await response.text(), "error page");
});

test("does not turn missing API or write requests into the app shell", async () => {
  for (const request of [
    new Request("https://example.test/api/missing", { headers: { accept: "application/json" } }),
    new Request("https://example.test/flow", { method: "POST", headers: { accept: "text/html" } }),
  ]) {
    let calls = 0;
    const response = await worker.fetch(request, {
      ASSETS: {
        fetch: async () => {
          calls += 1;
          return new Response("missing", { status: 404 });
        },
      },
    });

    assert.equal(response.status, 404);
    assert.equal(calls, 1);
  }
});

const validAccessPayload = {
  firstName: "Amina",
  lastName: "Okafor",
  email: "amina@example.org",
  organization: "Example University",
  sector: "University or research",
  cityOrRegion: "Albany",
  state: "New York",
  country: "United States",
  reason: "Reviewing evidence methods for an academic health systems project.",
  website: "",
  deliveryConsent: true,
  updatesConsent: false,
};

test("forwards a valid access request to the established Health verification service", async () => {
  const upstreamCalls = [];
  const response = await worker.fetch(new Request("https://example.test/api/publications/access/hsa-v1-2026", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(validAccessPayload),
  }), {
    UPSTREAM_FETCH: async (url, options) => {
      upstreamCalls.push({ url, options, body: JSON.parse(options.body) });
      return Response.json({ accepted: true, verificationSent: true, message: "Your publication is ready to download." }, { status: 202 });
    },
  });

  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(upstreamCalls.length, 1);
  assert.equal(upstreamCalls[0].url, "https://health.sozorockfoundation.org/api/publications/access/health-systems-assurance-volume-1");
  assert.equal(upstreamCalls[0].options.headers.Origin, "https://health.sozorockfoundation.org");
  assert.equal(upstreamCalls[0].options.headers.Referer, "https://health.sozorockfoundation.org/publications/health-systems-assurance-volume-1/access");
  assert.equal(upstreamCalls[0].body.email, "amina@example.org");
  assert.equal(upstreamCalls[0].body.updatesConsent, false);
  assert.deepEqual(await response.json(), {
    accepted: true,
    verificationSent: true,
    message: "Check your email for a verification link. It expires in 30 minutes.",
  });
});

test("does not claim verification was sent when the delivery service reports otherwise", async () => {
  const response = await worker.fetch(new Request("https://example.test/api/publications/access/hsa-v1-2026", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(validAccessPayload),
  }), {
    UPSTREAM_FETCH: async () => Response.json({ accepted: true, verificationSent: false }, { status: 202 }),
  });
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { error: "Email verification is temporarily unavailable. Please try again later." });
});

test("rejects invalid access requests before contacting the verification service", async () => {
  let upstreamCalls = 0;
  const response = await worker.fetch(new Request("https://example.test/api/publications/access/hsa-v1-2026", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...validAccessPayload, email: "not-an-email", deliveryConsent: false }),
  }), {
    UPSTREAM_FETCH: async () => { upstreamCalls += 1; return Response.json({}); },
  });

  assert.equal(response.status, 400);
  assert.equal(upstreamCalls, 0);
});

test("quietly accepts honeypot submissions without sending email", async () => {
  let upstreamCalls = 0;
  const response = await worker.fetch(new Request("https://example.test/api/publications/access/hsa-v1-2026", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...validAccessPayload, website: "https://spam.example" }),
  }), {
    UPSTREAM_FETCH: async () => { upstreamCalls += 1; return Response.json({}); },
  });

  assert.equal(response.status, 200);
  assert.equal(upstreamCalls, 0);
  assert.deepEqual(await response.json(), {
    accepted: true,
    verificationSent: true,
    message: "Check your email for a verification link.",
  });
});

test("rejects repeated-character and placeholder form entries", async () => {
  let upstreamCalls = 0;
  const response = await worker.fetch(new Request("https://example.test/api/publications/access/hsa-v1-2026", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...validAccessPayload,
      firstName: "The",
      lastName: "Foundation",
      organization: "bbb",
      cityOrRegion: "hhh",
      state: "nnn",
      reason: "hbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
    }),
  }), {
    UPSTREAM_FETCH: async () => { upstreamCalls += 1; return Response.json({}); },
  });

  assert.equal(response.status, 400);
  assert.equal(upstreamCalls, 0);
});

const validContactPayload = {
  name: "Amina Okafor",
  email: "amina@example.org",
  organization: "Example University",
  inquiryType: "Partner with us",
  role: "University or researcher",
  stateOrCounty: "Albany, New York",
  message: "We would like to discuss a public-interest research briefing.",
  website: "",
  consent: true,
};

test("forwards valid Partner and Support inquiries to the established Health contact service", async () => {
  const upstreamCalls = [];
  const response = await worker.fetch(new Request("https://example.test/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(validContactPayload),
  }), {
    UPSTREAM_FETCH: async (url, options) => {
      upstreamCalls.push({ url, options, body: JSON.parse(options.body) });
      return Response.json({ message: "Thank you. Your inquiry has been received." });
    },
  });

  assert.equal(response.status, 200);
  assert.equal(upstreamCalls.length, 1);
  assert.equal(upstreamCalls[0].url, "https://health.sozorockfoundation.org/api/contact");
  assert.equal(upstreamCalls[0].options.headers.Origin, "https://health.sozorockfoundation.org");
  assert.equal(upstreamCalls[0].options.headers.Referer, "https://health.sozorockfoundation.org/contact");
  assert.equal(upstreamCalls[0].body.role, "University or researcher");
  assert.match(upstreamCalls[0].body.message, /Organization or affiliation: Example University/u);
});

test("rejects invalid contact submissions and quietly accepts the honeypot", async () => {
  let upstreamCalls = 0;
  const invalid = await worker.fetch(new Request("https://example.test/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...validContactPayload, name: "Test", consent: false }),
  }), { UPSTREAM_FETCH: async () => { upstreamCalls += 1; return Response.json({}); } });
  const honeypot = await worker.fetch(new Request("https://example.test/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...validContactPayload, website: "https://spam.example" }),
  }), { UPSTREAM_FETCH: async () => { upstreamCalls += 1; return Response.json({}); } });

  assert.equal(invalid.status, 400);
  assert.equal(honeypot.status, 200);
  assert.equal(upstreamCalls, 0);
});

test("the switched off website guide answers 410 and never calls the agent service", async () => {
  let calls = 0;
  for (const path of ["/api/navigator", "/api/navigator/private"]) {
    const response = await worker.fetch(new Request(`https://example.test${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: "Where are the publications?" }),
    }), { FOUNDATION_AGENT_PUBLIC_ORIGIN: "https://abc.execute-api.us-east-1.amazonaws.com/public/v1/navigate", AGENT_FETCH: async () => { calls += 1; return Response.json({}); } });
    assert.equal(response.status, 410);
  }
  assert.equal(calls, 0);
});

test("emits the files required by CloudFront plus the compatibility worker package", async () => {
  await access(new URL("../dist/client/index.html", import.meta.url));
  await access(new URL("../dist/server/index.js", import.meta.url));
  await access(new URL("../dist/.openai/hosting.json", import.meta.url));
  for (const pathname of APP_ROUTES) {
    if (pathname === "/") continue;
    await access(new URL(`../dist/client${pathname}.html`, import.meta.url));
  }
});
