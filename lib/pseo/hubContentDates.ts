/** Content-change dates for rewritten PSEO city hubs.
 *  Sitemap lastmod for these paths uses this map first, ahead of a CMS
 *  `updatedAt` and ahead of the request timestamp, so a rewrite reports
 *  the day the hub copy actually changed.
 *
 *  Batch 1 (PR #11), batch 2 (PR #12), batch 3 (PR #14), and batch 4
 *  (PR #15) were written on 2026-11-25; batch 5 on 2026-11-26; batch 6 on 2026-11-27; batch 7 and batch 8 on 2026-11-30.
 */
export const PSEO_HUB_CONTENT_LASTMOD: Record<string, string> = {
  // Batch 1 — copy rewritten 2026-11-25
  "/areas-we-serve/edina": "2026-11-25",
  "/areas-we-serve/hopkins": "2026-11-25",
  "/areas-we-serve/golden-valley": "2026-11-25",
  "/areas-we-serve/minneapolis": "2026-11-25",
  "/areas-we-serve/richfield": "2026-11-25",
  "/areas-we-serve/minnetonka": "2026-11-25",
  "/areas-we-serve/robbinsdale": "2026-11-25",
  // Batch 2 — copy rewritten 2026-11-25
  "/areas-we-serve/saint-louis-park": "2026-11-25",
  "/areas-we-serve/bloomington": "2026-11-25",
  "/areas-we-serve/saint-paul": "2026-11-25",
  "/areas-we-serve/roseville": "2026-11-25",
  "/areas-we-serve/fridley": "2026-11-25",
  "/areas-we-serve/maple-grove": "2026-11-25",
  "/areas-we-serve/spring-lake-park": "2026-11-25",
  "/areas-we-serve/wayzata": "2026-11-25",
  "/areas-we-serve/maplewood": "2026-11-25",
  "/areas-we-serve/falcon-heights": "2026-11-25",
  // Batch 3 — copy rewritten 2026-11-25
  "/areas-we-serve/eagan": "2026-11-27",
  "/areas-we-serve/orono": "2026-11-27",
  "/areas-we-serve/burnsville": "2026-11-25",
  // Batch 11 — copy written 2026-12-02
  "/areas-we-serve/excelsior": "2026-12-02",
  "/areas-we-serve/tonka-bay": "2026-12-02",
  "/areas-we-serve/long-lake": "2026-12-02",
  // Batch 4 — copy written 2026-11-25
  "/areas-we-serve/lauderdale": "2026-11-30",
  "/areas-we-serve/columbia-heights": "2026-11-25",
  "/areas-we-serve/arden-hills": "2026-11-25",
  // Batch 12 — copy written 2026-12-02
  "/areas-we-serve/mendota-heights": "2026-12-02",
  "/areas-we-serve/minnetonka-beach": "2026-12-02",
  "/areas-we-serve/north-oaks": "2026-12-02",
  "/areas-we-serve/osseo": "2026-12-02",
  // Batch 5 — copy written 2026-11-26
  "/areas-we-serve/shoreview": "2026-11-26",
  "/areas-we-serve/savage": "2026-11-26",
  "/areas-we-serve/brooklyn-park": "2026-11-26",
  // Batch 6 — copy written 2026-11-27
  "/areas-we-serve/chanhassen": "2026-11-30",
  "/areas-we-serve/eden-prairie": "2026-11-27",
  "/areas-we-serve/plymouth": "2026-11-30",
  // Batch 7 — copy written 2026-11-30
  "/areas-we-serve/brooklyn-center": "2026-11-30",
  "/areas-we-serve/crystal": "2026-11-30",
  "/areas-we-serve/new-hope": "2026-11-30",
  // Batch 8 — copy written 2026-11-30
  "/areas-we-serve/saint-anthony": "2026-11-30",
  "/areas-we-serve/new-brighton": "2026-11-30",
  "/areas-we-serve/west-saint-paul": "2026-11-30",
  // Batch 9 — copy written 2026-12-02
  "/areas-we-serve/deephaven": "2026-12-02",
  "/areas-we-serve/mounds-view": "2026-12-02",
  "/areas-we-serve/shorewood": "2026-12-02",
  // Batch 10 — copy written 2026-12-02
  "/areas-we-serve/south-saint-paul": "2026-12-02",
  "/areas-we-serve/vadnais-heights": "2026-12-02",
  "/areas-we-serve/north-saint-paul": "2026-12-02",
};
