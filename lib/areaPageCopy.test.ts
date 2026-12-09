import assert from "node:assert/strict";
import test from "node:test";

import { getServedCities } from "./areasData";
import { META_DESCRIPTION_MAX, cityMetaDescription } from "./areaPageCopy";

test("every city hub meta description fits a search snippet and ends cleanly", () => {
  const cities = getServedCities();
  assert.ok(cities.length > 30);
  const seen = new Set<string>();
  for (const city of cities) {
    const description = cityMetaDescription(city);
    assert.ok(
      description.length <= META_DESCRIPTION_MAX,
      `${city.slug}: ${description.length} chars`,
    );
    assert.equal(description.includes("…"), false, `${city.slug} has an ellipsis`);
    assert.ok(description.includes("952-920-7535"), `${city.slug} lacks the phone`);
    assert.ok(description.includes("6200 Excelsior Blvd, Suite 201"), `${city.slug} lacks the address`);
    assert.ok(description.endsWith("."), `${city.slug} does not end in a period`);
    assert.ok(description.includes(city.name), `${city.slug} lacks the city name`);
    assert.equal(seen.has(description), false, `${city.slug} duplicates another description`);
    seen.add(description);
  }
});
