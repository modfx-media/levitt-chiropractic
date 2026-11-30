import type { PseoHub } from "../types";
import { SRC } from "../sources";

export const newBrighton: PseoHub = {
  slug: "new-brighton",
  heroSubtitle:
    "New Brighton sits at Interstate 35W and Interstate 694 in Ramsey County, with Rice Creek running through the north of the city and Long Lake Regional Park on Old Highway 8. From mid-town it is about eleven miles to 6200 Excelsior Blvd, Suite 201, Saint Louis Park. The eleven miles need their own morning on the calendar, not a gap between a Long Lake swim and a late 694 run.",
  keyFacts: [
    { label: "Trip from mid-town", value: "About 11 miles, usually on I-35W or I-694", sourceId: "nb-wiki" },
    { label: "2020 census", value: "23,454 people", sourceId: "nb-wiki" },
    { label: "Long Lake Regional Park", value: "1500 Old Highway 8; open 5 a.m. to 11 p.m.", sourceId: "long-lake" },
    { label: "Usual roads", value: "I-35W, I-694, Old Highway 8, Rice Creek corridor", sourceId: "nb-wiki" },
  ],
  intro: {
    eyebrow: "New Brighton, at 35W and 694",
    title: "A Ramsey County suburb whose days often begin at the 35W–694 interchange, or at Long Lake",
    paragraphs: [
      "The 2020 census counted 23,454 people in New Brighton[^nb-wiki]. A later 2022 figure on that Wikipedia page is 22,413[^nb-wiki]. The Census area cited there is 7.08 square miles altogether, of which 6.49 is land and 0.59 is water[^nb-wiki]. From mid-town the trip to this suite is about eleven miles, most often on I-35W or I-694, and it arrives at 6200 Excelsior Blvd, Suite 201, Saint Louis Park.",
      "Wikipedia places the city at the intersection of Interstate Highways 35W and 694, and notes that a piece of New Brighton sits on the east side of I-35W, isolated from the rest of the city[^nb-wiki]. Rice Creek flows through the northern part of the city[^nb-wiki]. Starting on the east-side fragment of 35W is a different commute from a day spent on Old Highway 8, and we want that difference on the opening chart.",
      "Long Lake Regional Park is at 1500 Old Highway 8, New Brighton, MN 55112[^long-lake]. Ramsey County lists the park as open 5:00 a.m. to 11:00 p.m., with a public beach plus a concession stand, two playgrounds, two volleyball courts, a boat launch, a fishing pier, and more than three miles of paved trails[^long-lake]. If a swim or a trail loop there occupied the calendar, mention 1500 Old Highway 8. It belongs on the opening chart.",
      "The city was incorporated on January 20, 1891, and was named after Brighton, Massachusetts[^nb-wiki]. The motto recorded on the same page is “building tomorrow today”[^nb-wiki]. Nearby places listed there include Arden Hills, Shoreview, Roseville, Saint Anthony Village, Columbia Heights, Fridley, Mounds View, and Minneapolis[^nb-wiki]. Those names are neighbors on the map, not additional offices of this practice.",
    ],
  },
  atAGlance: {
    title: "New Brighton landmarks that belong on the first chart",
    items: [
      { label: "Long Lake Regional Park", value: "1500 Old Highway 8; beach, boat launch, and more than three miles of paved trails", sourceId: "long-lake" },
      { label: "I-35W and I-694", value: "The interchange that structures the city’s main through routes", sourceId: "nb-wiki" },
      { label: "Rice Creek", value: "Flows through the northern part of the city", sourceId: "nb-wiki" },
    ],
  },
  figure: {
    src: "/images/adjustment-1.jpg",
    alt: "Hands-on adjustment in the treatment room",
    caption: "The pair that leaves with you is chosen for the New Brighton day that actually ran the month — the 35W–694 interchange, the beach at 1500 Old Highway 8, or Rice Creek — not for a blend of those days.",
    width: 768,
    height: 512,
  },
  localFacts: {
    title: "Official New Brighton facts we will keep straight",
    cards: [
      {
        title: "The village was incorporated on January 20, 1891, and named for Brighton, Massachusetts",
        body: "Wikipedia records that New Brighton was incorporated on January 20, 1891, and was given the name New Brighton after Brighton, Massachusetts[^nb-wiki]. The same page traces a mid-18th-century Mdewakanton Dakota presence near the marshy lakes, including a village near Long Lake at Rice Creek[^nb-wiki]. The 1891 date orients the civic story. It does not create a second exam room.",
        sourceId: "nb-wiki",
      },
      {
        title: "Minneapolis millers organized a stockyards company here in 1888",
        body: "As railroads reached the area, millers in Minneapolis formed the Minneapolis Stockyards and Packing Company in 1888[^nb-wiki]. The venture included names the same page lists as Thomas Lowry, John Sargent Pillsbury, Senator William D. Washburn, ex-Minneapolis Mayor W.H. Eustis, and W.H. Dunwoody[^nb-wiki]. Each August, a city festival, Stockyard Days, still marks that heritage at Long Lake Park[^nb-wiki]. If the festival week, rather than an ordinary beach hour, is what left you stiff, say Stockyard Days when you book.",
        sourceId: "nb-wiki",
      },
      {
        title: "Long Lake Regional Park is at 1500 Old Highway 8, open 5 a.m. to 11 p.m.",
        body: "Ramsey County’s park page lists the address as 1500 Old Highway 8, New Brighton, MN 55112, and the hours as 5:00 a.m. to 11:00 p.m.[^long-lake]. The published amenities include pavilion parking for 100 cars, beach parking for 150 cars, 15 boat-trailer slots, a public beach with a concession stand, a sand play area for toddlers, two playgrounds, two volleyball courts, a play field with a backstop, a boat launch, a fishing pier, more than three miles of paved trails, and 32 picnic tables[^long-lake]. A beach day with 150 cars in the lot is not a light midweek drive on 35W.",
        sourceId: "long-lake",
      },
      {
        title: "The park’s picnic shelters include a Lions Park shelter and a main pavilion",
        body: "The same Ramsey County page names three picnic facilities: the Pavilion, Shelter 1, and Shelter 2 — Lions Park[^long-lake]. Parks and Recreation can be reached at 651-266-0300[^long-lake]. If you reserved a shelter, or you spent the afternoon at Lions Park rather than at the beach, name the shelter. It is a clearer history than “we were at Long Lake.”",
        sourceId: "long-lake",
      },
      {
        title: "Ramsey County has been monitoring possible blue-green algae in Long Lake",
        body: "The official park page notes that Ramsey County is monitoring possible blue-green algae in Long Lake in New Brighton, and that testing at the public beach had not shown a cause for concern at the time the page was fetched, though conditions can change quickly[^long-lake]. We mention that only so a beach week is described accurately. It is not a clinic finding, and it does not change the exam.",
        sourceId: "long-lake",
      },
      {
        title: "A piece of the city sits alone on the east side of I-35W",
        body: "Wikipedia describes New Brighton as geographically uneven from north to south, and even from east to west in only a few places, with a piece of the city sitting on the east side of Interstate 35W, isolated from the rest of the city[^nb-wiki]. If your usual streets are in that east-of-35W fragment, say so. It is not the same starting point as a mid-town address west of the interstate.",
        sourceId: "nb-wiki",
      },
      {
        title: "Rice Creek runs through the north of the city, toward Long Lake",
        body: "The same geography notes that Rice Creek flows through the northern part of the city, and that the earlier Dakota village near Long Lake stood at the creek[^nb-wiki]. A walking week along that corridor is not an interchange day, and those two days should not be treated as one load. Name the creek or the park rather than only the city.",
        sourceId: "nb-wiki",
      },
      {
        title: "The 2020 count of 23,454 sits above a 2022 estimate of 22,413",
        body: "Wikipedia’s census table lists 21,456 people in 2010, 23,454 in 2020, and a 2022 estimate of 22,413, with a 2020 land density of 3,611.3 people per square mile[^nb-wiki]. Those figures are census marks, not a story about growth we would invent. If a conversation still uses a round 23,000, the 2020 figure and the later estimate are the two numbers we will keep straight.",
        sourceId: "nb-wiki",
      },
      {
        title: "Land covers 6.49 square miles inside a 7.08-square-mile total",
        body: "According to the Census figures cited on the same page, the city covers 7.08 square miles, of which 6.49 square miles is land and 0.59 square miles is water[^nb-wiki]. Elevation is listed at 866 feet[^nb-wiki]. The water share is small, but Long Lake and the creek still organize a lot of the outdoor week. That is why we ask which shore or path you were actually on.",
        sourceId: "nb-wiki",
      },
      {
        title: "An annual Polka Dance Party, begun in 1892, is still noted alongside Saint Anthony Village",
        body: "Wikipedia records that, as the streetcar system expanded in the early 20th century, immigrant and first-generation groups from Eastern Europe and Germany moved outward from Northeast Minneapolis, and that New Brighton and St. Anthony residents continue to celebrate that heritage with an annual Polka Dance Party which began in 1892[^nb-wiki]. If that gathering, rather than a freeway week, is what left you stiff, name the dance. It is a specific date on the calendar, not a generic “festival.”",
        sourceId: "nb-wiki",
      },
      {
        title: "The motto on the city page is “building tomorrow today”",
        body: "The motto recorded for New Brighton is “building tomorrow today”[^nb-wiki]. We mention it only as a civic line, not as a treatment promise. The exam itself is still in the Saint Louis Park suite, after an eleven-mile trip.",
        sourceId: "nb-wiki",
      },
      {
        title: "ISD 282’s listed office sits in the Village, not inside New Brighton",
        body: "New Brighton families in the shared district often cross into Saint Anthony Village for school business. The ISD 282 homepage places that office on 33rd Avenue NE at number 3303, in St. Anthony, Minnesota 55418, phone 612-706-1000, and the desk schedule is 7:30 a.m.–4:00 p.m.[^isd282]. The campus names on the same homepage are Wilshire Park Elementary, St. Anthony Middle School, and St. Anthony Village High School[^isd282]. If a drop-off or a game in the Village is part of your New Brighton week, say the 33rd Avenue crossing, not only “the district.”",
        sourceId: "isd282",
      },
      {
        title: "ZIP 55112 and area code 651 are the published postal marks",
        body: "Wikipedia lists ZIP code 55112 and area code 651 for the city, with coordinates 45°03′57″N 93°12′22″W[^nb-wiki]. Those are catalog facts. They do not change the drive, and they are not a reason to omit whether you used I-35W, I-694, or Old Highway 8.",
        sourceId: "nb-wiki",
      },
      {
        title: "The 2010 count was 21,456, ahead of the later 2020 figure of 23,454",
        body: "The same Wikipedia census table lists 21,456 residents in 2010, ahead of the later 23,454 figure for 2020 and the 2022 estimate of 22,413[^nb-wiki]. If someone still quotes only the 2010 mark, we will put 23,454 and the later 22,413 estimate next to it. Density on the 2020 land record is 3,611.3 people per square mile.",
        sourceId: "nb-wiki",
      },
      {
        title: "An 1858 settlement already had a store, a school, and a mission church",
        body: "Wikipedia records that immigrants from Britain and France settled a small village in 1858 that included a general store, a school, and a mission church, well before the 1891 incorporation[^nb-wiki]. That 1858 cluster is an earlier layer than the 1888 stockyards company and the 1891 village name. If a conversation moves from Dakota villages at Rice Creek straight to Stockyard Days, the 1858 settlement is the missing middle mark.",
        sourceId: "nb-wiki",
      },
      {
        title: "A smaller Dakota encampment sat just east of Silver Lake Road on 3rd Street NW",
        body: "Wikipedia’s history of New Brighton records that, besides the village near Long Lake at Rice Creek, Mdewakanton Dakota people also settled a smaller encampment just east of Silver Lake Road on 3rd Street NW[^nb-wiki]. If your usual streets sit near that corner, or if a walk still follows that line, name 3rd Street NW and Silver Lake Road. That is a different starting map from a mid-town address west of I-35W, or from 1500 Old Highway 8.",
        sourceId: "nb-wiki",
      },
      {
        title: "The city has an area of 7.06 square miles in the 2010 Gazetteer figures still cited on the page",
        body: "A later geography paragraph on the same Wikipedia page cites the 2010 Gazetteer as giving New Brighton an area of 7.06 square miles (18.29 km²), of which 6.46 square miles (16.73 km²) is land and 0.60 square miles (1.55 km²) is water[^nb-wiki]. The 2020 Gazetteer figures already used above are 7.08, 6.49, and 0.59 square miles[^nb-wiki]. If a conversation mixes those two area tables, we will keep the vintage label on each pair.",
        sourceId: "nb-wiki",
      },
      {
        title: "Wikipedia’s census table climbs from 355 residents in 1890 to 19,507 in 1970",
        body: "Wikipedia’s census table for New Brighton opens at 355 residents in 1890, then 350 in 1900, 375 in 1910, 368 in 1920, 500 in 1930, and 658 in 1940[^nb-wiki]. The first large jump is 2,218 in 1950, then 6,448 in 1960, and 19,507 in 1970 — a more than threefold rise in that last decade[^nb-wiki]. Later marks are 23,269 in 1980, 22,207 in 1990, and 22,206 in 2000, before the already-cited 2010 and 2020 figures[^nb-wiki]. If a conversation treats the city as if it had always been a 23,000-person interchange suburb, these earlier counts are the missing rungs.",
        sourceId: "nb-wiki",
      },
      {
        title: "The 2020 census lists 9,548 households, and Long Lake is described as a remnant of glacial ice",
        body: "The 2020 census section on the same page lists a median age of 38.3 years, with 22.6 percent of residents under 18 and 18.9 percent 65 or older, 9,548 households, and 9,879 housing units, of which 3.4 percent were vacant[^nb-wiki]. It also records that 100.0 percent of residents lived in urban areas[^nb-wiki]. A separate geography paragraph places the city on east–central Minnesota’s glacial plain and says the Wisconsin glaciation left 12,000 years ago, after ice at least 0.62 miles thick; Long Lake itself is described as the remnant of a block of ice that melted in place[^nb-wiki]. Those census and glacial notes belong on a New Brighton fact sheet. They do not rewrite whether you started west of 35W or in the isolated fragment east of it.",
        sourceId: "nb-wiki",
      },
      {
        title: "The Twin Cities Ordinance Plant employed 24,000 people at the height of World War II production",
        body: "Wikipedia records that in the 1940s New Brighton housed the Twin Cities Ordinance Plant, which manufactured .30 and .50 caliber ammunition during World War II and employed 24,000 people at the height of that production, more than half of them women, under the Federal Cartridge Corporation[^nb-wiki]. The same page describes a council-manager government, with the City Council meeting on the second and fourth Tuesdays at City Hall and those meetings televised live on cable channel 16, and it names Kari Niedfeldt-Thomas as mayor[^nb-wiki]. Four public schools sit in the city — Bel Air Elementary, Sunnyside Elementary, Highview Middle School, and Irondale High School — in District 621[^nb-wiki]. A wartime plant week, a second-Tuesday council night, or a drop-off at one of those four schools is a different New Brighton start than an interchange morning. Name the one you actually had.",
        sourceId: "nb-wiki",
      },
    ],
  },
  diagram: {
    title: "An eleven-mile trip from New Brighton",
    caption: "Approximate, from mid-town. I-35W and I-694 are the highways the city geography is built around.",
    stops: [
      { label: "Mid-town New Brighton", mi: 0, note: "At 35W and 694" },
      { label: "I-35W or I-694", mi: 4, note: "The interchange most people start on" },
      { label: "Toward Excelsior Boulevard", mi: 10 },
      { label: "The second-floor suite", mi: 11, note: "6200 Excelsior Blvd, Suite 201" },
    ],
    legs: ["Onto 35W or 694", "South or west toward the boulevard", "Last turn into the lot"],
  },
  sections: [
    {
      eyebrow: "The 35W–694 interchange, the beach at Long Lake, or Rice Creek",
      title: "Name the New Brighton day that actually set the tone",
      paragraphs: [
        "Drivers from New Brighton usually bring one of three stories. The first is stiffness after I-35W or I-694, including the isolated fragment east of 35W if that is where the day starts. The second is time at the public swimming area, a sit at the fishing dock, or a circuit of the paved path system at 1500 Old Highway 8. The third is a calendar event — Stockyard Days in August, or a school-week crossing to 3303 33rd Avenue NE. We match the two movements to the story you actually tell, not to an average of those three days.",
        "If a trail, a beach lot, or a dock walk is clearly a problem in the feet, {custom foot orthotics|/custom-foot-orthotics} may come up. If that is not the case, the subject stays off the table. {Therapeutic exercise|/therapeutic-exercise} stays optional reading. The only homework is the pair already practiced in front of us.",
      ],
    },
    {
      eyebrow: "A pair that still works once you are back on 694",
      title: "A short stop after 35W, or one in the Long Lake beach lot",
      paragraphs: [
        "When the interchange is the problem, we often teach a compact neck reset you can use after exiting I-35W, plus a seated mid-spine press while the ramp traffic moves. When Long Lake is the problem, the usual pair is a hip fold done in the beach lot, before the trail or the sand. You will already have performed both here. If another visit is warranted, we look first for an early window that is not competing with the afternoon on 694.",
      ],
    },
  ],
  process: {
    title: "Setting an eleven-mile appointment from the 35W–694 interchange",
    steps: [
      { title: "Use a morning on this clock whenever the interchange allows it", body: "Think of the clinic clock this way when you are coming off 35W or 694: 8:30–11:30 is the ordinary weekday morning, except Wednesday, which is a short 10:00–noon block. The only afternoons are Monday and Thursday, 2:30–5:30. We can set a Saturday if a weekday will not work. There are no Sunday appointments." },
      { title: "Say whether you start on I-35W, I-694, or at 1500 Old Highway 8", body: "Starting west of 35W is not the same commute as starting in the isolated east-side fragment, and a Long Lake Regional Park week is not an interchange week. That detail matters more than the city name alone. Intake forms can be sent by email so the paperwork is already finished before you park." },
      { title: "The exam opens with the movement you came in describing, and only then do we say what it showed", body: "Hands-on care is added only after that explanation, and only if it belongs. Nothing printed goes home unless you have already performed it here." },
      { title: "Before you get back onto 694, we will say whether another eleven-mile trip is warranted", body: "The 35W exit reset and the Long Lake beach-lot fold are the two movements already practiced in front of us here. We will tell you, before you get back onto 694, whether another visit is worth the drive." },
    ],
  },
  comparison: {
    title: "Is eleven miles from New Brighton a reasonable first appointment?",
    columns: ["The month you are actually describing", "Does this suite make sense as a first stop?"],
    rows: [
      ["Stiffness after I-35W or I-694, or after Long Lake Regional Park or a Rice Creek walk", "Yes. Starting here is reasonable."],
      ["A fall already in the hands of your own physician, or a bone-health record already open in another office", "Keep that office as the first stop."],
      ["Strength that drops suddenly in one leg, or a chest that tightens when air will not come easily", "That is a matter for emergency care. The interchange run to this office is not the first action to take."],
    ],
    note: "If none of those rows is your month, call 952-920-7535 while you are still in New Brighton, before you enter I-694.",
  },
  whoFor: {
    title: "New Brighton months this suite is already prepared to take a history on",
    fitsTitle: "The eleven miles are usually a fair first trip",
    notFitsTitle: "Do not put 694 first",
    fits: [
      "Neck stiffness or a mid-back ache after I-35W, I-694, or the fragment of the city east of 35W",
      "A hip or lumbar flare after Long Lake's public swimming area, the fishing dock, or the paved path system at 1500 Old Highway 8",
      "Stockyard Days in August, or a school-week crossing to 3303 33rd Avenue NE",
      "Someone who will put the drive from New Brighton on the calendar as its own morning, not a gap between Old Highway 8 and 694",
    ],
    notFits: [
      "New inability to control the bladder or bowel",
      "A painful back together with a fever that has no obvious cause",
      "Weight dropping over recent weeks without a reason you already have",
    ],
  },
  provider: {
    title: "The same physician after you leave the interchange",
    body: "Only Dr. Levitt practices here. An eleven-mile return from New Brighton is scheduled with him again, not handed to another clinician under this roof.",
  },
  faqs: {
    title: "What New Brighton drivers ask before they leave the interchange",
    items: [
      { q: "How many miles is the drive from New Brighton?", a: "About eleven miles, ending at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, on the second floor. I-35W and I-694 are the roads most people use." },
      { q: "Where is Long Lake Regional Park, and when is it open?", a: "Ramsey County lists it at 1500 Old Highway 8, New Brighton, MN 55112, open 5:00 a.m. to 11:00 p.m. The same page lists a public beach, a boat launch, a fishing pier, and more than three miles of paved trails." },
      { q: "What hours should a driver coming off 35W or 694 aim for?", a: "The ordinary morning block is 8:30–11:30 on Monday, Tuesday, Thursday, and Friday, with Wednesday shortened to 10:00–noon. Monday and Thursday also have 2:30–5:30 later in the day. Saturday can be arranged. There are no Sunday appointments." },
      { q: "Is a referral required before I call?", a: "It is not. Call 952-920-7535, mention New Brighton, and we will look for an early window that is not competing with the afternoon on 694." },
      { q: "Would I see a different person on a later visit?", a: "No. Any recommended return is with Dr. Levitt, in that same room." },
      { q: "Is it true that part of New Brighton is cut off by I-35W?", a: "Wikipedia describes a piece of the city on the east side of Interstate 35W that is isolated from the rest of the city. If that is where you start, mention that fragment when you book. That start is unlike a mid-town start west of the freeway." },
      { q: "When was New Brighton incorporated, and why that name?", a: "Wikipedia lists January 20, 1891, as the incorporation date, and says the city was named after Brighton, Massachusetts. Stockyard Days, each August at Long Lake Park, marks the later packing-house heritage." },
      { q: "Where does the shared school district keep its office?", a: "St. Anthony-New Brighton Public Schools lists its office at 3303 33rd Ave NE, St. Anthony, MN 55418, telephone 612-706-1000. If a drop-off or a game there is part of your week, mention 33rd Avenue." },
    ],
  },
  related: {
    title: "Other pages New Brighton readers often open after this one",
    links: [
      { href: "/custom-foot-orthotics", label: "Custom foot orthotics", note: "If a Long Lake trail or a beach-lot stride is clearly coming from the feet" },
      { href: "/back-pain-treatments", label: "Back-pain care", note: "A longer page if the low back ran the month" },
      { href: "/therapeutic-exercise", label: "Therapeutic exercise", note: "Optional reading on movements you can reuse after a 694 sit" },
      { href: "/new-patient-center", label: "New patient center", note: "Arrival notes if you are driving in from I-35W or I-694" },
      { href: "/areas-we-serve/saint-anthony", label: "Saint Anthony", note: "Immediately southwest, where the shared district office sits" },
      { href: "/areas-we-serve/arden-hills", label: "Arden Hills", note: "Immediately east, another Ramsey County neighbor" },
    ],
  },
  sources: [SRC.newBrightonWiki, SRC.longLakePark, SRC.isd282],
  cta: {
    title: "Set the eleven-mile trip from New Brighton",
    body: "Call 952-920-7535 if you are driving from New Brighton. Name I-35W, I-694, or 1500 Old Highway 8 if that is what filled the month, and we will look for an early window that is not competing with the afternoon on 694.",
  },
};
