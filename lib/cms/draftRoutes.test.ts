import assert from "node:assert/strict";
import test from "node:test";

import { NextRequest } from "next/server";

import { proxy } from "../../proxy";
import { draftOffPath, renderDesignedPage } from "./draftRoutes";

function request(path: string, cookie?: string) {
  const headers = cookie ? { cookie } : undefined;
  return new NextRequest(`https://example.test${path}`, { headers });
}

test("draft routing finds designed components for live paths only", () => {
  assert.ok(renderDesignedPage("/"));
  assert.ok(renderDesignedPage("/about"));
  assert.ok(renderDesignedPage("/blog"));
  assert.ok(renderDesignedPage("/blog/some-post"));
  assert.ok(renderDesignedPage("/areas-we-serve/saint-louis-park"));
  assert.ok(renderDesignedPage("/areas-we-serve/saint-louis-park/cryotherapy"));
  assert.equal(renderDesignedPage("/not-a-designed-page"), null);
  assert.equal(renderDesignedPage("/about/extra"), null);
});

test("draft-off redirect keeps the public path", () => {
  assert.equal(draftOffPath("/"), "/?cms_draft=off");
  assert.equal(draftOffPath("/about"), "/about?cms_draft=off");
});

test("proxy leaves public requests on the cached route without a draft cookie", () => {
  const response = proxy(request("/about"));
  assert.equal(response.headers.get("x-middleware-rewrite"), null);
  assert.equal(response.headers.get("location"), null);
});

test("proxy rewrites a draft-cookie request to the draft route", () => {
  const response = proxy(request("/about", "__prerender_bypass=abc"));
  assert.equal(
    response.headers.get("x-middleware-rewrite"),
    "https://example.test/next/draft/about",
  );
  const home = proxy(request("/", "__prerender_bypass=abc"));
  assert.equal(home.headers.get("x-middleware-rewrite"), "https://example.test/next/draft");
});

test("proxy skips the rewrite once the draft route has turned draft off", () => {
  const response = proxy(request("/about?cms_draft=off", "__prerender_bypass=abc"));
  assert.equal(response.headers.get("x-middleware-rewrite"), null);
});

test("proxy keeps area redirects ahead of the draft rewrite", () => {
  const response = proxy(request("/areas-we-serve/saint-louis-park/injuries", "__prerender_bypass=abc"));
  assert.equal(response.status, 301);
});
