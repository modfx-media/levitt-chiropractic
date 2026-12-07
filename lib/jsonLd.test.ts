import assert from "node:assert/strict";
import test from "node:test";

import {
  breadcrumbJsonLd,
  doctorProfilePageJsonLd,
  localBusinessJsonLd,
  pageTypeJsonLd,
  physicianJsonLd,
} from "./jsonLd";

function walk(node: unknown, acc: Record<string, unknown>[] = []) {
  if (node && typeof node === "object") {
    if (Array.isArray(node)) {
      for (const item of node) walk(item, acc);
    } else {
      const rec = node as Record<string, unknown>;
      acc.push(rec);
      for (const value of Object.values(rec)) walk(value, acc);
    }
  }
  return acc;
}

test("localBusinessJsonLd does not emit Review or AggregateRating markup", () => {
  const json = localBusinessJsonLd({
    reviews: [
      {
        author: "Example",
        text: "Example quote that must not become schema.",
        rating: 5,
        date: "2026-01-01",
      } as never,
    ],
    meta: { rating: 5, count: 29 } as never,
  });
  const nodes = walk(json);
  for (const node of nodes) {
    const type = node["@type"];
    assert.notEqual(type, "Review");
    assert.notEqual(type, "AggregateRating");
  }
  assert.equal("review" in json, false);
  assert.equal("aggregateRating" in json, false);
});

test("physicianJsonLd uses only published Meet the Doctor credentials", () => {
  const physician = physicianJsonLd();
  assert.equal(physician.name, "Dr. Alan G. Levitt, DC");
  assert.equal(physician.honorificSuffix, "DC");
  assert.equal(
    (physician.alumniOf as Array<{ name: string }>)[0].name,
    "Northwestern College of Chiropractic",
  );
  assert.match(physician.description as string, /December 1986/);
  assert.match(physician.description as string, /1987/);
  assert.match(physician.description as string, /1999/);
  assert.equal((physician.birthPlace as { name: string }).name, "Saint Louis Park");
  const asJson = JSON.stringify(physician);
  assert.equal(asJson.includes("licenseNumber"), false);
  assert.equal(asJson.includes("AggregateRating"), false);
});

test("breadcrumbJsonLd never emits an empty or unnamed item", () => {
  const data = breadcrumbJsonLd({
    items: [
      { name: "Home", url: "/" },
      { name: "  ", url: "/services" },
      { name: "", url: "/areas-we-serve" },
    ],
  });
  assert.ok(data.itemListElement.length >= 2);
  for (const item of data.itemListElement) {
    assert.ok(typeof item.name === "string" && item.name.trim().length > 0);
    assert.notEqual(item.name, "Unnamed item");
  }
  assert.equal(data.itemListElement[1].name, "Services");
  assert.equal(data.itemListElement[2].name, "Areas We Serve");
});

test("doctorProfilePageJsonLd is a ProfilePage about the real physician only", () => {
  const page = doctorProfilePageJsonLd("Test description.");
  assert.equal(page["@type"], "ProfilePage");
  assert.equal(page.url, "https://www.levittchiropracticcenter.com/meet-the-doctor");
  const entity = page.mainEntity as Record<string, unknown>;
  assert.equal(entity["@type"], "Physician");
  assert.equal(entity["@id"], physicianJsonLd()["@id"]);
  assert.equal(entity.name, "Dr. Alan G. Levitt, DC");
  assert.deepEqual(entity.identifier, {
    "@type": "PropertyValue",
    propertyID: "NPI",
    value: "1174615256",
  });
  assert.ok((entity.knowsAbout as string[]).includes("Applied Kinesiology"));
  const asJson = JSON.stringify(page);
  for (const banned of ["AggregateRating", "Review", "licenseNumber", "memberOf"]) {
    assert.equal(asJson.includes(banned), false, banned);
  }
});

test("physician sameAs lists only real, https profile URLs", () => {
  const sameAs = physicianJsonLd().sameAs as string[];
  assert.deepEqual(sameAs, [
    "https://www.healthgrades.com/providers/alan-levitt-yqlvk",
    "https://npiregistry.cms.hhs.gov/provider-view/1174615256",
    "https://doctor.webmd.com/doctor/alan-levitt-bf5a88de-f111-492c-a53c-752aff2e1f34-overview",
  ]);
  for (const url of sameAs) assert.match(url, /^https:\/\//);
});

test("pageTypeJsonLd emits About and Contact pages that point at the business", () => {
  for (const [type, path] of [
    ["AboutPage", "/about"],
    ["ContactPage", "/contact"],
  ] as const) {
    const page = pageTypeJsonLd({ type, path, name: "Name", description: "Desc." });
    assert.equal(page["@context"], "https://schema.org");
    assert.equal(page["@type"], type);
    assert.equal(page.url, `https://www.levittchiropracticcenter.com${path}`);
    assert.deepEqual(page.about, { "@id": "https://www.levittchiropracticcenter.com/#chiropractor" });
    assert.equal("aggregateRating" in page, false);
  }
});
