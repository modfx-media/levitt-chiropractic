import type { PseoHub } from "../types";
import { SRC } from "../sources";

export const crystal: PseoHub = {
  slug: "crystal",
  heroSubtitle:
    "Crystal is a first-tier suburb just west of Minneapolis, with civic life centered on Douglas Drive: City Hall at 4141 and the Community Center at 4800. Crystal Airport sits inside the city as well. From mid-town it is about eight miles to 6200 Excelsior Blvd, Suite 201, Saint Louis Park. We treat that as a planned visit, not a stop between a Douglas Drive errand and a later appointment.",
  keyFacts: [
    { label: "Trip from mid-town", value: "About 8 miles, usually toward Excelsior Boulevard", sourceId: "crystal-about" },
    { label: "2020 census", value: "23,330 residents, 9,552 households", sourceId: "crystal-about" },
    { label: "City Hall", value: "4141 Douglas Dr. N., open weekdays 8 a.m.–4:30 p.m.", sourceId: "crystal-about" },
    { label: "Community Center", value: "4800 Douglas Dr. N.", sourceId: "crystal-cc" },
  ],
  intro: {
    eyebrow: "Crystal, on Douglas Drive",
    title: "A first-tier city whose civic week lives on Douglas Drive, and whose airfield sits inside the city limits",
    paragraphs: [
      "The City of Crystal’s about page calls it a fully developed, first-tier suburban community just west of Minneapolis in Hennepin County, and a Home Rule Charter City as of 1960, with more than 23,000 residents[^crystal-about]. The same page reports the 2020 census in exact terms: 23,330 residents, 9,552 households, and 9,804 housing units, of which 252 (2.57%) were vacant[^crystal-about]. The trip here is about eight miles and ends at 6200 Excelsior Blvd, Suite 201, Saint Louis Park.",
      "City Hall is at 4141 Douglas Dr. N., Crystal, MN 55422, telephone 763-531-1000, with regular hours Monday through Friday, 8 a.m. to 4:30 p.m.[^crystal-about]. The Crystal Community Center is a different building, at 4800 Douglas Dr. N., Crystal, MN 55429, where the Recreation Department, the Minnesota Room (55+), and Park & Recreation Commission meetings are listed[^crystal-cc]. A week that includes a stop at 4141 is not automatically a week that includes a stop at 4800. Tell us which door you actually use.",
      "Crystal Airport (MIC) is located within the City of Crystal and adjacent to Brooklyn Park and Brooklyn Center[^crystal-airport]. The Metropolitan Airports Commission says the airfield is approximately 436 acres, with three runways, including the only turf runway in the MAC reliever system, and that the turf runway is closed November through April[^crystal-airport]. If you work on the field, live under a pattern, or you simply time your day around the tower hours, that belongs in the first history.",
      "The city’s official newspaper for legal notices is the Crystal-Robbinsdale SunPost, published each Thursday[^crystal-about]. Amenities listed on the about page include the Crystal Cove Aquatic Center, the Community Center, parks and trails, well-groomed sports fields, and the redeveloped Crystal Shopping Center[^crystal-about]. The Rockford Road Library is at 6401 42nd Ave. N., telephone 952-847-5875[^crystal-about]. A library sit, a field sit, or a shopping-center lot walk should be named separately.",
    ],
  },
  atAGlance: {
    title: "Crystal places that change the first visit",
    items: [
      { label: "City Hall", value: "4141 Douglas Dr. N.; weekday hours 8 a.m.–4:30 p.m.", sourceId: "crystal-about" },
      { label: "Community Center", value: "4800 Douglas Dr. N.; Recreation Department and the Minnesota Room (55+)", sourceId: "crystal-cc" },
      { label: "Crystal Airport (MIC)", value: "436-acre airfield inside the city, with three runways including a seasonal turf strip", sourceId: "crystal-airport" },
    ],
  },
  figure: {
    src: "/images/pain-relief.jpg",
    alt: "Hands-on chiropractic care on a treatment table",
    caption: "A Crystal week may be a sit in City Hall at 4141 Douglas Drive, a morning at the Community Center at 4800, or a day timed around Crystal Airport. The short list at the end of the visit is written for the one that is actually louder.",
    width: 768,
    height: 512,
  },
  localFacts: {
    title: "Crystal details we want in the history",
    cards: [
      {
        title: "The present City Hall at 4141 Douglas Drive was dedicated on December 12, 1965",
        body: "City history says the first City Hall was built in 1891 at about 54th and West Broadway, served as a city hall until 1951 and as a council meeting place until 1958, and was razed in 1962[^crystal-history]. Offices later used the Northside Fire Station (1951–1959) and leased quarters at 6424 54th Ave. N. until 1965, when the present hall at 4141 Douglas Dr. N. was dedicated on December 12, 1965[^crystal-history]. If you work in or visit that building, name 4141, not only “Crystal City Hall.”",
        sourceId: "crystal-history",
      },
      {
        title: "The village dates to January 11, 1887",
        body: "Crystal Village was incorporated January 11, 1887, consisting of about 18 sections of land, 10,320 acres, including Twin Lakes, Crystal Lake, Crystal Prairie, and wooded land east of the lakes[^crystal-history]. The first election was March 8, 1887, and the population was about 587[^crystal-history]. The city’s about page, summarizing the same year, says the village population was 557 and that the first city hall was built in 1891[^crystal-about]. The charter now in force was adopted August 23, 1960, when the village became a City of the Second Class and a Home Rule Charter City[^crystal-about].",
        sourceId: "crystal-history",
      },
      {
        title: "The Community Center at 4800 Douglas Drive is not City Hall",
        body: "The Crystal Community Center page lists the address as 4800 Douglas Dr. N., Crystal, MN 55429, office hours Monday through Friday 8:00 a.m. to 4:30 p.m., with weekend and evening hours varying[^crystal-cc]. City business conducted there includes the Recreation Department, the Minnesota Room (55+), and Park & Recreation Commission meetings[^crystal-cc]. A morning in the Minnesota Room is a different sit than a weekday errand at 4141, even though both doors are on Douglas Drive.",
        sourceId: "crystal-cc",
      },
      {
        title: "Crystal Airport has three runways, and the turf strip closes for winter",
        body: "The Metropolitan Airports Commission locates Crystal Airport (MIC) about ten miles northwest of downtown Minneapolis, inside Crystal and next to Brooklyn Park and Brooklyn Center, on approximately 436 acres[^crystal-airport]. There is one paved northwest–southeast runway and two southwest–northeast runways, one paved and one turf: Runway 14/32 is 3,751 feet by 75 feet, Runway 6L/24R is 2,500 feet by 75 feet, and the turf runway (6R/24L) is 2,122 feet and is closed November through April[^crystal-airport]. MAC purchased the airport in 1948. In 2020 one runway was extended, another was converted into a lighted taxiway, and the turf runway was shortened[^crystal-airport].",
        sourceId: "crystal-airport",
      },
      {
        title: "The FAA tower keeps seasonal hours, and the field is noise-sensitive",
        body: "The FAA-operated air traffic control tower operates daily in winter from 7 a.m. to 9 p.m. and in summer from 7 a.m. to 10 p.m.[^crystal-airport]. MAC notes that Crystal Airport is noise-sensitive and publishes voluntary noise-abatement practices for pilots[^crystal-airport]. If your day is shaped by those tower hours, or by a pattern that crosses your block, say so. It is a Crystal-specific fact, not a generic “airport nearby” label.",
        sourceId: "crystal-airport",
      },
      {
        title: "Rockford Road Library is at 6401 42nd Avenue North",
        body: "The city’s about page places the Rockford Road Library at 6401 42nd Ave. N. and lists the library telephone as 952-847-5875[^crystal-about]. A long sit at a reading table, or a walk from a 42nd Avenue lot, should be named separately from a Douglas Drive civic stop.",
        sourceId: "crystal-about",
      },
      {
        title: "The 1911 reorganization and the 1936 New Hope split still show on the map",
        body: "After annexations in the late 1800s, the Village of Crystal became disorganized and was reorganized in 1911 to prevent being annexed by Minneapolis[^crystal-history]. In 1936, the Township of New Hope was formed, taking the western portion of the Village of Crystal[^crystal-history]. We mention that split only so a Crystal starting map is not confused with a New Hope one. The exam still ends in the same Saint Louis Park suite.",
        sourceId: "crystal-history",
      },
      {
        title: "A shingle mill in 1852 and a flour mill in 1859 sat at Shingle Creek before the village vote",
        body: "The city’s history page records a shingle mill at the mouth of Shingle Creek in 1852, a flour mill in 1859, and brickyards in 1876, years before the January 11, 1887 village vote[^crystal-history]. Those industrial dates belong to the creek corridor; they are not a reason to treat every Crystal week as a mill story, and they do not move the exam out of Saint Louis Park.",
        sourceId: "crystal-history",
      },
      {
        title: "Robbinsdale’s 1893 incorporation took about three sections, including Crystal Lake",
        body: "The same official history records that Robbinsdale incorporated on April 14, 1893, taking about three sections of land that included Crystal Lake, lower Twin Lake, and most of the then business area[^crystal-history]. That is a boundary change in 1893, not a claim that a Crystal appointment should be booked as a Robbinsdale trip. Name the lake or the street you actually used.",
        sourceId: "crystal-history",
      },
      {
        title: "Crystal reorganized in 1911, and became a City of the Second Class in 1960",
        body: "The official history records that after late-nineteenth-century annexations the village became disorganized, then reorganized in 1911 to prevent being annexed by Minneapolis, and that the Village of Crystal became a City of the Second Class in 1960[^crystal-history]. The Home Rule charter date on the about page remains August 23, 1960. Those civic dates belong in a Crystal history; they do not change the exam address.",
        sourceId: "crystal-history",
      },
      {
        title: "The official newspaper is the Crystal-Robbinsdale SunPost, published each Thursday",
        body: "The city’s about page names the Crystal-Robbinsdale SunPost as the official newspaper for legal notices, published each Thursday, and it lists the Rockford Road Library at 6401 42nd Ave. N., telephone 952-847-5875[^crystal-about]. A Thursday legal-notice morning, or a library stop at that address, is a different Crystal start than a desk day at 4141 Douglas Drive. Name the one you actually used.",
        sourceId: "crystal-about",
      },
      {
        title: "Crystal Cove Aquatic Center is listed as a city amenity, separate from the Community Center",
        body: "The about page names the Crystal Cove Aquatic Center among the city’s amenities, alongside the Community Center, parks and trails, and the redeveloped Crystal Shopping Center[^crystal-about]. Crystal Cove is not 4800 Douglas Drive, and it is not City Hall at 4141 Douglas Drive. If a swim morning there shaped the week, name Crystal Cove, not a generic “rec day.”",
        sourceId: "crystal-about",
      },
      {
        title: "John Ware Dow arrived on March 26, 1852, and Crystal Lake Township was organized as 24 sections in 1860",
        body: "The official history names John Ware Dow as the first settler of Crystal Lake Township, arriving on March 26, 1852, followed the next day by John C. Bohanon, and later that year by Mrs. Rhoda Bean and family, Joel and Eben Howe, John M. Snow, Hiram Armstrong, David Smith, John Wesley Dow, George Camp, and L.P. Warren[^crystal-history]. A caucus to nominate officers for the new town was held at the house of J.D. Malbon on March 24, 1860, and the first election was held at the same place[^crystal-history]. In 1860, Hennepin County authorized the organization of Crystal Lake Township, consisting of 24 sections of land, bounded on the west by the Town of Plymouth, the north by Brooklyn, the east by the Mississippi River, and the south by the Town of Minneapolis[^crystal-history]. Those 1852–1860 names and the 24-section township outline belong in a Crystal history. They do not change the exam address at Suite 201.",
        sourceId: "crystal-history",
      },
    ],
  },
  diagram: {
    title: "From Douglas Drive into the suite",
    caption: "A sketch. Many people leave from 4141 or 4800 Douglas Drive and head toward Excelsior Boulevard. About eight miles, with more minutes when a late afternoon stacks up.",
    stops: [
      { label: "City Hall at 4141, the Community Center at 4800, or a mid-town Crystal start", note: "The two civic doors are not the same building" },
      { label: "Toward Highway 100 or 169, then south", note: "The usual way toward Saint Louis Park" },
      { label: "Excelsior Boulevard" },
      { label: "Suite 201 on the second floor", note: "Last turn off the boulevard" },
    ],
    legs: ["Off Douglas Drive", "South toward the boulevard", "The last turn into the lot"],
  },
  sections: [
    {
      eyebrow: "4141, 4800, or the airfield",
      title: "Let the heavier Crystal door set what we practice",
      paragraphs: [
        "A Crystal weekday often arrives as stiffness after time at City Hall, 4141 Douglas Dr. N., or after a program morning at the Community Center, 4800 Douglas Dr. N. A week timed around Crystal Airport is a different pattern: hours that follow the FAA tower, or time on a 436-acre field. We pick the home work for the door or the field that actually dominated the month, not for an average of all three.",
        "If a walk from the Community Center lot, the library at 6401 42nd Ave. N., or the shopping-center lot is clearly a foot issue, {custom foot orthotics|/custom-foot-orthotics} can come into the conversation. If it is not, we leave it off the table. {Therapeutic exercise|/therapeutic-exercise} is there if you want the longer background; the pair you leave with is still the pair just rehearsed here.",
      ],
    },
    {
      eyebrow: "Reusable work for a Douglas Drive lot",
      title: "Something you can do at 4141, or before you walk back into 4800",
      paragraphs: [
        "When 4141 has been the heavier door, we often choose a small seated nod in the City Hall lot and a standing mid-back opener. When 4800 has been heavier, the pair is usually a hip fold you can repeat in the Community Center lot before a class or a Minnesota Room visit. You will already have done both in the exam room. If a return is justified, we look for a morning that still sits inside the weekday civic window on Douglas Drive.",
      ],
    },
  ],
  process: {
    title: "A Crystal appointment that still clears the 100 / 394 merge",
    steps: [
      { title: "Pick a clock that is not still sitting in Douglas Drive traffic", body: "The clinic’s weekday mornings are 8:30–11:30 a.m., except Wednesday, which is 10:00 a.m. to 12:00 p.m. Monday and Thursday also keep a 2:30–5:30 p.m. window. If you are starting from 4141 or 4800 Douglas Drive, say so; Saturday is reserved for weeks when none of those weekday windows will work." },
      { title: "Name 4141 Douglas, 4800 Douglas, or the airport grounds on the call", body: "City Hall, the Community Center, or a Crystal Airport morning is more useful than the city name alone. Paperwork can be emailed ahead so the desk is not the first delay after you park." },
      { title: "The exam starts with the motion you named, then a plain explanation", body: "Hands-on work, when it belongs, follows that explanation. We do not send you out with a new drill you have not already practiced in the suite." },
      { title: "You should leave knowing whether a second trip from Crystal is warranted", body: "The two movements for a later Douglas Drive desk day, or for a morning near the airport, are the two already practiced here. You will get a yes or a no on a return before you head back toward Highway 100." },
    ],
  },
  comparison: {
    title: "When a first exam from Crystal is a fair use of the drive",
    columns: ["What the week actually looked like", "Whether this suite is the right first stop"],
    rows: [
      ["Stiffness after a desk day at 4141 Douglas Drive N., a program at 4800 Douglas Drive N., or time near Crystal Airport", "Yes — this is a fair first exam"],
      ["An existing bone-density work-up, or a fall already under another clinician’s care", "Stay with that work-up first"],
      ["Sudden weakness, or chest pressure with breathing that feels wrong", "Emergency care first. Do not use the drive from Crystal as the opening move."],
    ],
    note: "If your week is not in those rows, call 952-920-7535 from Crystal before you leave Douglas Drive.",
  },
  whoFor: {
    title: "Crystal weeks this suite is already set up to hear",
    fitsTitle: "Worth booking the eight miles",
    notFitsTitle: "Do not start with the Crystal drive",
    fits: [
      "Neck or mid-back stiffness after a weekday at City Hall, 4141 Douglas Dr. N.",
      "A stiff morning after a program or a Minnesota Room visit at 4800 Douglas Dr. N.",
      "Days shaped by Crystal Airport tower hours, or by work on the airfield itself",
      "Someone willing to treat the eight miles as a booked visit, not a hop between two Douglas Drive doors",
    ],
    notFits: [
      "Loss of control of bowel or bladder that just started",
      "Back stiffness plus a fever without a known cause",
      "Clothes fitting looser week after week, with no diet change you can point to",
    ],
  },
  provider: {
    title: "One physician after the drive in from Douglas Drive",
    body: "Dr. Levitt is the only physician here. The eight-mile trip from Crystal is not passed to someone else if you return.",
  },
  faqs: {
    title: "Crystal questions that come up before the first visit",
    items: [
      { q: "How far is the clinic from Crystal?", a: "About nine miles. The office is at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, on the second floor. Highway 100 to 394 is the usual route; some people come down Highway 100 and then follow Excelsior Boulevard." },
      { q: "Where is City Hall, and when is it open?", a: "The city lists City Hall at 4141 Douglas Drive N., Crystal, MN 55422, 763-531-1000, staffed from eight in the morning until half past four, weekdays only. The building was dedicated December 12, 1965. If a weekday errand there shapes your morning, mention it when you book." },
      { q: "Where is the Community Center?", a: "4800 Douglas Drive N., Crystal, MN 55429. The Recreation Department sits there, and the Minnesota Room hosts programs for residents 55 and older. It is a different address from City Hall; name the one you actually used." },
      { q: "What should I know about Crystal Airport if that is my week?", a: "The airport covers 436 acres, with three runways. The Metropolitan Airports Commission lists runway 14/32 at 3,751 by 75 feet, 6L/24R at 2,500 by 75 feet, and turf runway 6R/24L at 2,122 feet, closed November through April — the only turf runway in the MAC reliever system. The tower is staffed 7 a.m. to 9 p.m. in winter and 7 a.m. to 10 p.m. in summer." },
      { q: "Which clinic hours should I request from Crystal?", a: "Aim for a morning: 8:30–11:30 a.m., or Wednesday 10:00 a.m. to 12:00 p.m. If those are gone, Monday and Thursday afternoons are 2:30–5:30 p.m." },
      { q: "Do I need another doctor’s note before I can book from Crystal?", a: "No. Call 952-920-7535, say Crystal, and tell us whether 4141 Douglas, 4800 Douglas, or the airport filled the week." },
      { q: "Would a second visit be with a different doctor?", a: "No. If a return is warranted, it is with Dr. Levitt in this same suite." },
    ],
  },
  related: {
    title: "Pages Crystal readers often want next",
    links: [
      { href: "/custom-foot-orthotics", label: "Custom foot orthotics", note: "When a Community Center, library, or shopping-center lot week is clearly a foot issue" },
      { href: "/back-pain-treatments", label: "Back-pain care", note: "A longer page if a civic or desk sit dominated the month" },
      { href: "/therapeutic-exercise", label: "Therapeutic exercise", note: "Background on choosing work you can reuse in a 4141 or 4800 lot" },
      { href: "/new-patient-center", label: "New patient center", note: "Arriving from Douglas Drive" },
      { href: "/areas-we-serve/new-hope", label: "New Hope", note: "Just west, the 1936 split off the old village" },
      { href: "/areas-we-serve/robbinsdale", label: "Robbinsdale", note: "Just east, toward Highway 100" },
    ],
  },
  sources: [SRC.crystalAbout, SRC.crystalHistory, SRC.crystalCommunityCenter, SRC.crystalAirport],
  cta: {
    title: "Schedule the Crystal drive as a planned morning",
    body: "To book from Crystal, call 952-920-7535. Say whether 4141 Douglas Drive, 4800 Douglas Drive, or Crystal Airport shaped the week, and we will look for a morning that still clears the 100 / 394 merge.",
  },
};
