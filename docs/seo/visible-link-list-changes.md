# Visible link-list changes — needs Muhammad’s OK

This consolidation does not change title, meta description, or canonical on any URL that stays 200. It does change visible links and a few labels so visitors are not sent through a 301. Do not merge until Muhammad OKs these changes and the December 2026 core update has finished.

1. **Areas We Serve index** (`/areas-we-serve`)
   - The “528+ Local Care Pages” stat is removed (the strip is now cities + services).
   - Directory title is “Communities we serve” instead of “Every city, every service.”
   - The expandable city list no longer lists all 11 city-by-service links. It keeps the city hub overview link, and under Minneapolis only it lists the five kept guides.
   - Intro note no longer promises a complete local service-page inventory.

2. **Thin city hubs** (the 13 cities that still use `AreaCityPageContent`, not a rewritten PSEO hub)
   - The 11 service cards now point at the main service page (`/{service}`) instead of `/areas-we-serve/{city}/{service}`, except any kept combo (none of these 13 currently have one).
   - Card CTA reads “About {service} →” instead of “{service} in {city} →” when the destination is the main service page.

3. **Kept Minneapolis city-service pages**
   - “Related care” links point at other kept Minneapolis guides where they exist, and at the main service pages otherwise, so they do not click through a 301.
   - Body copy and FAQs are unique to each kept combo. Title, description, and canonical are unchanged.

4. **Rewritten city hubs (batches 1–8)**
   - Inline and related hrefs that pointed at a non-kept city-by-service URL now point at the main service page (`/{service}`). Visible link text is unchanged.

5. **Sitemap and HTML site map**
   - `sitemap.xml` lists the five kept city-service URLs and no longer lists the other 523.
   - The user-facing `/site-map` page was already a curated list and did not enumerate all 528.
