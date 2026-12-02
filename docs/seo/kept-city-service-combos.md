# Kept city-by-service combos (DataForSEO demand)

Source: `/workspace/four-client-audit/vol.json` and `dfs/vol_levitt.txt`, queried as US (location_code 2840) on the Dec 2, 2026 audit. Keep rule: a non-null `search_volume` for a city + service query that maps to a live service slug. City-only terms such as “chiropractor minneapolis” (volume 1000) belong on the city hub. Generic “near me” terms were not used. Leftover GSC impressions on thin templates (for example Bloomington / functional-medicine, 72 impressions and 0 clicks in the last 28 days) were not used as a keep rule.

All five kept URLs are Minneapolis service pages. They stay 200, keep their existing title, meta description, and canonical, and have unique body copy in `lib/pseo/keptCityServices/copy.ts`.

| Path | Keyword(s) | Search volume | CPC | Competition |
| --- | --- | ---: | ---: | --- |
| `/areas-we-serve/minneapolis/functional-medicine` | functional medicine minneapolis | 210 | 5.65 | MEDIUM |
| `/areas-we-serve/minneapolis/cryotherapy` | cryotherapy minneapolis | 40 | 1.86 | LOW |
| `/areas-we-serve/minneapolis/cold-laser-therapy` | cold laser therapy minneapolis | 10 | — | LOW |
| `/areas-we-serve/minneapolis/custom-foot-orthotics` | custom orthotics minneapolis | 10 | 13.42 | HIGH |
| `/areas-we-serve/minneapolis/back-pain-treatments` | sciatica treatment minneapolis | 10 | — | LOW |
| | herniated disc treatment minneapolis | 10 | — | — |

Related DataForSEO rows that were **not** kept as city-by-service pages:

- “spinal decompression minneapolis” (volume 10) has no live service slug.
- “back pain treatment minneapolis”, “sciatica treatment edina”, “spinal decompression edina”, “back pain treatment edina”, and “degenerative disc disease treatment minneapolis” returned no volume.
- “ice-pack-cryotherapy” has no city + service volume; the Minneapolis cryotherapy page is the kept cold-care guide.
