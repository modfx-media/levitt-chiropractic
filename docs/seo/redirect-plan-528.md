# Levitt Chiropractic: plan to redirect 528 city-by-service pages

**For:** Jessie (review by Sunday, November 30, 2026)  
**From:** ModFX Media  
**Site:** https://www.levittchiropracticcenter.com/  
**Status:** Plan only. No code has been shipped. Implementation waits for Jessie’s OK and Muhammad’s OK to open a draft PR. No merge or production deploy is requested in this document.

Today is Thursday, November 27, 2026. A December 2026 Google core update has been preannounced. If that update has started by the time this is ready to deploy, hold the go-live until it finishes. Do not retire or redirect a large URL set during an active core update.

---

## Plain-English summary (for email)

We want to redirect 528 thin city-by-service pages (for example `/areas-we-serve/edina/cold-laser-therapy`) to the matching city hub (for example `/areas-we-serve/edina`). That is 48 cities we still serve, times 11 service types. Each redirect will be a 301, one hop, to a page that already returns 200. We will not bring back any of the far-city or injury pages the client asked us to retire.

Two companion changes have to ship in the same release, or we would create redirect chains:

1. The already-retired city-by-service URLs (374 of them) currently point at the kept city’s service page. After this plan, they must point straight at the kept city hub, still in one 301.
2. Three core injury URLs (`/services/injuries`, `/injuries`, `/personal-injury`) already go to `/services` in one hop, but the server currently answers 308. We will change those to 301. Two related injury URLs (`/auto-injury`, `/sports-injury`) have the same 308 issue and should be converted at the same time. The wildcard `/services/injuries/:slug*` should also become 301.

Google Search Console still shows a small amount of leftover traffic on a few retired and city-service URLs. That is expected until Google recrawls the 301s. Success for Levitt is still calls, bookings, and Maps visibility within 15 miles, not raw impressions. This plan does not restore the old far-city or injury inventory.

The Areas We Serve index and some city pages currently list those 528 service links. Those lists have to come off, or visitors would click through a redirect. That is a visible change on those pages and needs an explicit OK.

The full from/to list is in `redirect-plan-528.csv` in this same folder (907 rows: 528 + 374 + 3 + 2).

---

## Why this is being recommended

The city-by-service pages (`/areas-we-serve/{city}/{service}`) were generated at scale. They are not the unique, sourced city hubs we have been rewriting. Keeping 528 thin combinations in the sitemap and in Google’s index works against the recovery work: it spreads crawl budget, leaves doorway-like templates live, and competes with the hubs we want Google to recrawl.

The math is exact:

- 82 cities exist in the site data.
- 34 far cities were already retired in November 2026 (batches on November 6, 9, 12, and 15) and already 301 to a kept city.
- 48 cities remain in the 15-mile service area.
- 11 live service types remain (injury slugs were already removed from this set).
- 48 × 11 = **528** pages.

A live audit on November 27, 2026 confirmed that today’s retired-city redirects already resolve in one hop to a 200, with no chains and no 404s, except that the three core injury URLs (and a couple of related ones) use 308 instead of 301.

---

## The rule set (non-negotiable)

1. **301 only.** Do not use 308, 302, or a meta refresh. In Next.js, `permanent: true` sends 308. New and converted rules must set `statusCode: 301` (or `NextResponse.redirect(url, 301)` in `proxy.ts`).
2. **One hop to a 200.** The first response is 301. The next URL returns 200. No second redirect.
3. **No chains.** If a kept city-service URL becomes a 301 to the hub, any older URL that today points at that city-service URL must be retargeted to the hub in the same release.
4. **No 404s or 410s** for these paths. Everything in the CSV must land on a live 200.
5. **Never restore** retired far-city hubs, retired city-service pages, or injury pages (`injuries`, `personal-injury`, `/auto-injury`, `/sports-injury`, `/services/injuries`).
6. **Do not use the Indexing API** for these URLs. After launch, Muhammad can Request Indexing on the receiving hubs in the Search Console interface, using the ranked list already prepared.

---

## Where each URL should go

### A. The 528 kept city-by-service pages (the request)

From: `https://www.levittchiropracticcenter.com/areas-we-serve/{kept-city}/{service}`  
To: `https://www.levittchiropracticcenter.com/areas-we-serve/{kept-city}`  
Status: 301

Example: `/areas-we-serve/eden-prairie/cold-laser-therapy` → `/areas-we-serve/eden-prairie`.

The 11 service slugs are: adjustments-and-manipulation, cryotherapy, ice-pack-cryotherapy, cold-laser-therapy, custom-foot-orthotics, common-chiropractic-conditions, back-pain-treatments, degenerative-disc-disease, therapeutic-exercise, functional-medicine, alternative-medicine.

The 48 kept cities are listed in the CSV. They are the 15-mile set, including Saint Louis Park, Minneapolis, the already-rewritten hubs, and the remaining thin hubs (Chanhassen, Eden Prairie, Plymouth, and the smaller kept cities).

We are sending these to the **city hub**, not the main service page (`/cold-laser-therapy`). The hub is the page we have been making unique, and it is the right place for a “chiropractor in {city}” query. The main service pages stay live and are unchanged.

### B. Companion retarget: 374 retired city-by-service URLs

These URLs are already 301 today, usually to `/areas-we-serve/{kept-city}/{service}`. If we only ship group A, those become a two-hop chain (retired service page → kept service page → kept hub). That violates the one-hop rule.

From: `https://www.levittchiropracticcenter.com/areas-we-serve/{retired-city}/{service}`  
To: `https://www.levittchiropracticcenter.com/areas-we-serve/{kept-target}`  
Status: 301

Example: `/areas-we-serve/shakopee/custom-foot-orthotics`, which today goes to `/areas-we-serve/savage/custom-foot-orthotics`, must go **directly** to `/areas-we-serve/savage`.

Retired city **hubs** (no service slug) already go to the kept hub in one hop. Those stay as they are.

Injury slugs under a retired city already fold to the kept city hub. Those stay as they are.

### C. Convert injury 308s to 301 (same destination)

Already audited on November 27, 2026:

| From | To today | Today’s code | Change |
| --- | --- | --- | --- |
| `/services/injuries` | `/services` | 308 | 301 |
| `/injuries` | `/services` | 308 | 301 |
| `/personal-injury` | `/services` | 308 | 301 |
| `/auto-injury` | `/services` | 308 | 301 |
| `/sports-injury` | `/services` | 308 | 301 |
| `/services/injuries/:slug*` | `/services` | 308 | 301 |

Do not put these URLs back in the sitemap. Do not write new injury content.

---

## Implementation notes (for the draft PR, after OK)

Work stays on the box until a cloud agent applies a tested patch or opens a draft PR. No merge and no deploy without Muhammad’s OK.

1. **`proxy.ts`.** Today, a retired city plus a live service slug 301s to `/areas-we-serve/{target}/{service}`. Change that to `/areas-we-serve/{target}`. For a *kept* city plus a live service slug, add a 301 to `/areas-we-serve/{city}`. Injury slugs already go to the city hub; leave that behavior.
2. **`next.config.ts`.** Change the injury (and related) redirects from `permanent: true` to `statusCode: 301`.
3. **Sitemap.** Drop all 528 city-by-service URLs. Keep the 48 city hubs and the 11 main service pages. After launch, confirm the live sitemap no longer lists `/areas-we-serve/{city}/{service}`.
4. **Internal links.** Hub copy, the Areas We Serve index, thin city templates, and any “related service” cards that point at `/areas-we-serve/{city}/{service}` must be updated to the city hub or to the main service page (`/{service}`). Leaving those links in place would send people through a 301.
5. **On-page lists.** `AreasWeServeContent` and `AreaCityPageContent` currently show a city-by-service grid. Removing or replacing that grid is a **visible UI change** on those pages. It is required for a clean launch, and it needs an explicit OK. This is not a homepage redesign and it is not a change to the main service page layout, but it is visible on the areas templates.
6. **Title, meta, and canonical.** The 528 URLs leave the sitemap, so they are not in the usual “0 title/meta/canonical diff on every sitemap URL” set. The remaining sitemap URLs (hubs, main pages, blog) must still show a 0 diff on title, description, and canonical, except for lastmod on any hub whose copy actually changed in a separate batch.
7. **QA before any draft PR is opened.** Crawl every URL in the CSV (and the wildcard pattern for `/services/injuries/*`). Expect `301 → 200`, the exact `to_url` in the CSV, no second hop, no 404, no 308. Re-check a sample of already-retired city *hubs* so they still one-hop to the kept hub. Confirm the live sitemap count drops by 528 once deployed (today’s live sitemap is 638, of which 14 are CMS blog extras; the 528 are the city-service set).

---

## What we are not doing

- We are not putting Forest Lake, Stillwater, Shakopee, Medina, or any other retired city back in the sitemap.
- We are not restoring injury, auto-injury, or sports-injury landing pages.
- We are not redirecting the 48 city hubs themselves, the `/areas-we-serve` index, or the 11 main service pages.
- We are not using the Indexing API.
- We are not merging or deploying from this document.

---

## Timing and owners

| When | Who | What |
| --- | --- | --- |
| By Sunday, November 30, 2026 | Jessie | Review this plan and the CSV. Confirm the city-hub target (not the main service page) and the companion retarget of the 374 retired city-service URLs. |
| After Jessie’s OK | Muhammad | OK to have a cloud agent open a **draft** PR only. OK the visible removal of city-by-service link grids on the Areas We Serve index and thin city templates. |
| After both OKs | Agent, on the box, then a cloud agent | Implement, crawl-test, and open a draft PR. No merge, no deploy. |
| Launch day | Muhammad | Approve merge/deploy only if a December core update is not in progress. |
| After launch | Muhammad | Continue the already-prepared Search Console “Request Indexing” list for the receiving hubs, about 10 per day, in the Search Console UI. |

---

## Needs an explicit OK

1. Jessie: the plan itself, including the 374 companion retargets and the 308-to-301 conversions.
2. Muhammad: visible removal of city-by-service link lists on `/areas-we-serve` and on thin city pages.
3. Muhammad: later merge and production deploy, and only if no core update is running.
