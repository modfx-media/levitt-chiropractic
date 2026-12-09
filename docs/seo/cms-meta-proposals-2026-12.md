# Metadata that lives in the CMS (proposal, not applied by this PR)

Search Console window: 2026-11-08 to 2026-12-05 (28 days), property https://www.levittchiropracticcenter.com/. GSC column is page-level clicks / impressions / average position; "-" means the page had no rows in the window.

33 live URLs (30 core pages plus 3 blog posts) carry a title and description set in Payload. `mergeCmsMetadata` lets those fields beat the code defaults, so a code change cannot move them. Clearing or editing the fields in Payload admin is what changes the live tags. Nothing below was changed in code or in the CMS.

Rules used: title at most 60 characters, brand suffix kept, description at most 160, only facts already on the site (name, address, phone, years, services). The current CMS descriptions lean on claims such as "trusted" and "natural relief" that the site does not back up.

## Core pages: replace the CMS fields with these

| Path | GSC | Live title | Proposed title | Proposed description |
|---|---|---|---|---|
| `/` | 7/175/25.9 | Holistic Chiropractor Saint Louis Park \| Natural Relief | Chiropractor in Saint Louis Park, MN \| Levitt Chiropractic (58) | Chiropractor Dr. Alan Levitt, 6200 Excelsior Blvd, Suite 201, Saint Louis Park. Adjustments, cold laser, and orthotics. Call 952-920-7535. (138) |
| `/about` | 0/17/26.4 | About Our Chiropractic Clinic \| Compassionate Wellness Care | About Levitt Chiropractic Center \| Saint Louis Park, MN (55) | Dr. Alan Levitt has practiced chiropractic in the Saint Louis Park area since 1987. Read our appointment, payment, and cancellation policies. (141) |
| `/meet-the-doctor` | -/-/- | Meet the Doctor \| Dedicated Chiropractic Care & Training | Dr. Alan G. Levitt, DC \| Levitt Chiropractic (44) | Dr. Alan G. Levitt, DC: Saint Louis Park native, Northwestern College of Chiropractic graduate (1986), in private practice since 1987. (134) |
| `/services` | 1/12/22.1 | Chiropractic Services \| Pain Relief & Whole-Body Care | Chiropractic Services in Saint Louis Park \| Levitt (50) | Spinal adjustments, cold laser, cryotherapy, therapeutic exercise, and custom orthotics with Dr. Alan Levitt in Saint Louis Park. Call 952-920-7535. (148) |
| `/contact` | 0/12/4.3 | Contact Our Chiropractic Clinic \| Location & Support | Contact Levitt Chiropractic \| Saint Louis Park, MN (50) | Call 952-920-7535 or request a visit. 6200 Excelsior Blvd, Suite 201, Saint Louis Park, MN 55416. Office hours and directions. (126) |

## City hubs: clear the CMS title and description so the code default applies

The code default title is `Chiropractor in <City>, MN | Levitt Chiropractic` (Saint Louis Park uses `Saint Louis Park Chiropractor | Levitt Chiropractic`). The code default description is the one this PR rewrote.

| Path | GSC | Live CMS title | Code default title | Code default description |
|---|---|---|---|---|
| `/areas-we-serve/saint-louis-park` | 0/32/11.1 | Saint Louis Park, MN Chiropractic \| Local Spine Care | Saint Louis Park Chiropractor \| Levitt Chiropractic | Chiropractor in Saint Louis Park, MN: Dr. Alan Levitt at 6200 Excelsior Blvd, Suite 201. Adjustments, cold laser, and orthotics. Call 952-920-7535. |
| `/areas-we-serve/minneapolis` | 0/11/4.3 | Holistic Chiropractor Minneapolis \| Whole-Body Care | Chiropractor in Minneapolis, MN \| Levitt Chiropractic | Minneapolis chiropractic care at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, about 11 min away. Call 952-920-7535. |
| `/areas-we-serve/golden-valley` | 1/17/11.4 | Chiropractor Golden Valley MN \| Pain & Wellness Care | Chiropractor in Golden Valley, MN \| Levitt Chiropractic | Golden Valley chiropractic care at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, about 10 min away. Call 952-920-7535. |
| `/areas-we-serve/edina` | 0/1/6 | Back Pain Chiropractor Edina \| Gentle Natural Relief | Chiropractor in Edina, MN \| Levitt Chiropractic | Edina chiropractic care at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, about 10 min away. Call 952-920-7535. |
| `/areas-we-serve/hopkins` | 0/2/8.5 | Chiropractor Hopkins MN \| Trusted Pain & Spine Care | Chiropractor in Hopkins, MN \| Levitt Chiropractic | Hopkins chiropractic care at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, about 10 min away. Call 952-920-7535. |
| `/areas-we-serve/minnetonka` | -/-/- | Neck Pain Treatment Minnetonka \| Gentle Chiropractic | Chiropractor in Minnetonka, MN \| Levitt Chiropractic | Minnetonka chiropractic care at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, about 15 min away. Call 952-920-7535. |

## Not proposed

The other 19 CMS-managed core pages (service pages, resources, new patient center, blog index) have too little Search Console demand to justify a change this cycle, and the 3 CMS blog posts are left alone.

