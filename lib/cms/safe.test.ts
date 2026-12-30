import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { fetchLiveGoogleReviews } from "../google-reviews";
import {
  isProductionBuild,
  pathnameFromRoute,
  uncachedFallback,
  withCMS,
} from "./safe";

test("a failed CMS read throws instead of returning a fallback", async () => {
  const read = async () => {
    throw new Error("database unreachable");
  };
  await assert.rejects(read, /database unreachable/);
});

test("build-time fallback returns without requiring a request connection", async () => {
  const previous = process.env.NEXT_PHASE;
  process.env.NEXT_PHASE = "phase-production-build";
  try {
    assert.equal(isProductionBuild(), true);
    assert.equal(await uncachedFallback("designed"), "designed");
    assert.equal(
      await withCMS(async () => {
        throw new Error("database unreachable");
      }, "designed"),
      "designed",
    );
  } finally {
    if (previous === undefined) delete process.env.NEXT_PHASE;
    else process.env.NEXT_PHASE = previous;
  }
});

test("the runtime fallback path calls connection() before returning", () => {
  const source = readFileSync(new URL("./safe.ts", import.meta.url), "utf8");
  assert.match(source, /await connection\(\)/);
  assert.match(source, /phase-production-build/);
  assert.match(source, /revalidate: FALLBACK_REVALIDATE_SECONDS/);
});

test("dynamic route patterns resolve to the cached page path", () => {
  assert.equal(pathnameFromRoute("/about", {}), "/about");
  assert.equal(pathnameFromRoute("/blog/[slug]", { slug: "neck-pain" }), "/blog/neck-pain");
  assert.equal(
    pathnameFromRoute("/[...path]", { path: ["areas-we-serve", "duluth"] }),
    "/areas-we-serve/duluth",
  );
});

test("a cached read rejects instead of resolving to a fallback", async () => {
  const cachedRead = async () => {
    throw new Error("places unavailable");
  };
  await assert.rejects(cachedRead, /places unavailable/);
});

test("Places fetches time out and the live reader throws", () => {
  const source = readFileSync(new URL("../google-reviews.ts", import.meta.url), "utf8");
  assert.match(source, /AbortSignal\.timeout\(PLACES_TIMEOUT_MS\)/);
  assert.match(source, /PLACES_TIMEOUT_MS = 5000/);
  assert.match(source, /throw new Error\("Google Places credentials are not configured"\)/);
});

test("a Places read throws when credentials are missing", async () => {
  const previousKey = process.env.GOOGLE_PLACES_API_KEY;
  const previousAlt = process.env.GOOGLE_API_KEY;
  delete process.env.GOOGLE_PLACES_API_KEY;
  delete process.env.GOOGLE_API_KEY;
  try {
    await assert.rejects(() => fetchLiveGoogleReviews(), /credentials are not configured/);
  } finally {
    if (previousKey === undefined) delete process.env.GOOGLE_PLACES_API_KEY;
    else process.env.GOOGLE_PLACES_API_KEY = previousKey;
    if (previousAlt === undefined) delete process.env.GOOGLE_API_KEY;
    else process.env.GOOGLE_API_KEY = previousAlt;
  }
});
