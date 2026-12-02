import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { areaPathDestination } from "./cityServiceRedirect";
import {
  KEPT_CITY_SERVICES,
  isKeptCityService,
  keptCityServiceParams,
} from "./cityServiceRetention";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const csvPath = path.join(root, "docs/seo/redirect-plan-528.csv");

function parseCsv(text: string) {
  const lines = text.trim().split(/\r?\n/).filter((line) => line.length > 0);
  // group,from_url,to_url,status_code,notes  — notes may contain commas.
  return lines.slice(1).map((line) => {
    const parts = line.split(",");
    return {
      group: parts[0],
      from_url: parts[1],
      to_url: parts[2],
      status_code: parts[3],
      notes: parts.slice(4).join(","),
    };
  });
}

function pathOf(url: string) {
  return new URL(url).pathname.replace(/\/+$/, "") || "/";
}

const rows = parseCsv(readFileSync(csvPath, "utf8"));

const keptPaths = new Set(KEPT_CITY_SERVICES.map((e) => e.path));

test("kept combo list is the DataForSEO demand set only", () => {
  assert.equal(KEPT_CITY_SERVICES.length, 5);
  for (const entry of KEPT_CITY_SERVICES) {
    assert.equal(entry.citySlug, "minneapolis");
    assert.ok(entry.keywords.every((k) => k.search_volume > 0));
    assert.equal(entry.path, `/areas-we-serve/${entry.citySlug}/${entry.serviceSlug}`);
    assert.equal(isKeptCityService(entry.citySlug, entry.serviceSlug), true);
  }
  assert.equal(isKeptCityService("minneapolis", "ice-pack-cryotherapy"), false);
  assert.equal(isKeptCityService("edina", "back-pain-treatments"), false);
  assert.equal(isKeptCityService("bloomington", "functional-medicine"), false);
  assert.deepEqual(keptCityServiceParams().length, 5);
});

test("every plan row is a 301 to a 200 in one hop, except the five kept combos", () => {
  const redirecting = new Set<string>();
  let keptExceptions = 0;

  let injuryRows = 0;
  for (const row of rows) {
    assert.equal(row.status_code, "301");
    const from = pathOf(row.from_url);
    const plannedTo = pathOf(row.to_url);

    // Injury 308→301 conversions live in next.config.ts, not the area proxy.
    if (row.group.startsWith("injury-")) {
      injuryRows += 1;
      assert.equal(plannedTo, "/services");
      continue;
    }

    const dest = areaPathDestination(from);

    if (keptPaths.has(from)) {
      keptExceptions += 1;
      assert.equal(dest, null, `${from} should stay 200`);
      continue;
    }

    assert.ok(dest, `${from} should 301`);
    assert.equal(dest, plannedTo, `${from} should go to ${plannedTo}, got ${dest}`);
    redirecting.add(from);
  }

  assert.equal(keptExceptions, 5);
  assert.equal(injuryRows, 5);
  assert.equal(rows.length, 907);
  assert.equal(redirecting.size, 897);

  // No chains: a destination path must not itself be a redirecting from-path.
  for (const from of redirecting) {
    const dest = areaPathDestination(from);
    assert.ok(dest, `${from} should 301`);
    assert.equal(areaPathDestination(dest), null, `chain: ${from} -> ${dest}`);
    assert.equal(redirecting.has(dest), false, `destination ${dest} is also a from-url`);
  }
});

test("kept Minneapolis pages do not redirect", () => {
  for (const entry of KEPT_CITY_SERVICES) {
    assert.equal(areaPathDestination(entry.path), null);
    assert.equal(areaPathDestination(`${entry.path}/`), null);
  }
  assert.equal(areaPathDestination("/areas-we-serve/minneapolis"), null);
  assert.equal(areaPathDestination("/areas-we-serve/edina"), null);
});

test("retired city-service URLs skip the old kept-city service hop", () => {
  assert.equal(
    areaPathDestination("/areas-we-serve/shakopee/custom-foot-orthotics"),
    "/areas-we-serve/savage",
  );
  assert.equal(
    areaPathDestination("/areas-we-serve/forest-lake"),
    "/areas-we-serve/north-oaks",
  );
  // Even when the kept city has a retained service page, retired traffic
  // still lands on the hub, not the Minneapolis combo.
  assert.equal(
    areaPathDestination("/areas-we-serve/anoka/functional-medicine") ===
      "/areas-we-serve/minneapolis/functional-medicine",
    false,
  );
});

test("next.config injury rules use statusCode 301, not permanent: true", () => {
  const source = readFileSync(path.join(root, "next.config.ts"), "utf8");
  const injurySources = [
    "/services/injuries",
    "/services/injuries/:slug*",
    "/injuries",
    "/personal-injury",
    "/auto-injury",
    "/sports-injury",
  ];
  for (const src of injurySources) {
    const needle = `source: "${src}"`;
    const idx = source.indexOf(needle);
    assert.ok(idx >= 0, `missing redirect for ${src}`);
    const block = source.slice(idx, idx + 160);
    const end = block.indexOf("}");
    const rule = end >= 0 ? block.slice(0, end + 1) : block;
    assert.match(rule, /statusCode:\s*301/, rule);
    assert.doesNotMatch(rule, /permanent:\s*true/, rule);
  }
});

