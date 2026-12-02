import type { PseoHub } from "../types";
import { SRC } from "../sources";

export const moundsView: PseoHub = {
  slug: "mounds-view",
  heroSubtitle:
    "Mounds View is a northern Ramsey County city organized around U.S. Highway 10, County Road 10 — renamed Mounds View Boulevard on the city’s own stretch in 2016 — and Interstate 35W. From mid-town the drive is some thirteen miles, typically down Interstate 35W, ending at 6200 Excelsior Blvd, Suite 201, Saint Louis Park. That distance is a booked appointment, not a stop you improvise between a 35W run and a County Road 10 errand.",
  keyFacts: [
    { label: "Trip from mid-town", value: "Some 13 miles, typically down I-35W toward the west metro", sourceId: "mounds-view-wiki" },
    { label: "2020 census", value: "13,249 people", sourceId: "mounds-view-wiki" },
    { label: "Main routes", value: "U.S. 10, County Road 10 (Mounds View Boulevard), and I-35W", sourceId: "mounds-view-wiki" },
    { label: "County", value: "Ramsey", sourceId: "mounds-view-wiki" },
  ],
  intro: {
    eyebrow: "Mounds View, on 35W and a renamed county road",
    title: "A 1958 city whose main local road was given the city’s own name",
    paragraphs: [
      "The 2020 census, as Wikipedia reports it, counted 13,249 people in Mounds View, and the 2025 estimate is 12,786. The city covers 4.152 square miles, of which 4.057 is land.[^mounds-view-wiki] It sits in Ramsey County, immediately north of New Brighton and west of Shoreview, with Arden Hills on the eastern border and Fridley and Spring Lake Park as close northwestern neighbors.[^mounds-view-wiki] The drive from mid-town into this suite covers some thirteen miles, typically down Interstate 35W and then west to 6200 Excelsior Blvd, Suite 201, Saint Louis Park.",
      "The same article is explicit about how the town is organized on the map: “Highways U.S. Highway 10, County Road 10, and Interstate 35W are three of the main routes in the community. In 2016, the city portion of County Road 10 was renamed Mounds View Boulevard.”[^mounds-view-wiki] That rename is the civic hook here. A week that actually runs along Mounds View Boulevard is a surface-street week. A week that actually runs on 35W or U.S. 10 is a freeway week. We would rather hear which one filled the month than a blended “north metro commute.”",
      "The township was organized in 1858, and the village was incorporated in 1958. Wikipedia ties later growth to the period after World War II, when the Twin Cities Army Ammunition Plant in neighboring Arden Hills, on Mounds View’s eastern border, drew workers into the area.[^mounds-view-wiki] The plant is an Arden Hills fact that this city already lives next to; the official Arden Hills history page is the source we use for the plant itself.[^tcaap-city] If a workday still starts on that eastern edge, or still uses the old plant-side approach, say so. The plant is not a treatment room, and it is not grounds for skipping the first exam.",
      "Rice Creek, a roughly 28-mile tributary of the Mississippi with a 201-square-mile watershed, “flows through the southeastern part of Mounds View.”[^rice-creek][^mounds-view-wiki] A week along that corridor is not the same week as a U.S. 10 morning or a 35W southbound start. If the creek, a trail beside it, or the southeastern neighborhoods are what actually shaped the week, name that, rather than “Ramsey County” in the abstract.",
    ],
  },
  atAGlance: {
    title: "Mounds View routes and edges that change the first visit",
    items: [
      { label: "Mounds View Boulevard", value: "The city’s 2016 name for its own stretch of County Road 10", sourceId: "mounds-view-wiki" },
      { label: "Freeway approaches", value: "U.S. 10 and Interstate 35W, named as two of the three main routes", sourceId: "mounds-view-wiki" },
      { label: "Rice Creek", value: "A Mississippi tributary running through the southeastern part of the city", sourceId: "rice-creek" },
    ],
  },
  figure: {
    src: "/images/adjustment-1.jpg",
    alt: "Chiropractic assessment in the treatment room",
    caption: "What you leave with is picked for the Mounds View day that actually ran — Mounds View Boulevard, 35W, U.S. 10, or the Rice Creek side — not for a blended north-metro average.",
    width: 768,
    height: 512,
  },
  localFacts: {
    title: "Documented Mounds View geography we will keep straight",
    intro: "Drawn from Wikipedia and from an already-cited official Arden Hills page, each confirmed at HTTP 200. They describe the map. They do not replace the exam.",
    cards: [
      {
        title: "County Road 10 has a city name only on the Mounds View stretch",
        body: "In 2016, “the city portion of County Road 10 was renamed Mounds View Boulevard.”[^mounds-view-wiki] That is a local rename, not a county-wide rebrand. If your week is actually a boulevard week — lights, turns, and surface-street stops — it is a different load from the same road once it leaves the city under its county number. Tell us which stretch you actually drive, not only “County Road 10.”",
        sourceId: "mounds-view-wiki",
      },
      {
        title: "The eastern border is an ammunition-plant city, not a second downtown",
        body: "Wikipedia places the Twin Cities Army Ammunition Plant in Arden Hills, on Mounds View’s eastern border, and treats post-war growth here as tied to that plant.[^mounds-view-wiki] The official Arden Hills history page is the civic source we already use for the plant itself.[^tcaap-city] A workday that still starts on that edge, or still uses the plant-side approach into Mounds View, is a useful fact. It does not make this suite an Arden Hills clinic, and it does not change the thirteen-mile trip west to Saint Louis Park.",
        sourceId: "tcaap-city",
      },
      {
        title: "Rice Creek is a 28-mile tributary, not a neighborhood slogan",
        body: "Rice Creek is documented as a tributary of the Mississippi River, about 28 miles long, draining a 201-square-mile watershed, and it flows through southeastern Mounds View.[^rice-creek][^mounds-view-wiki] If a walk, a commute, or a backyard on that southeastern side is what actually filled the month, name the creek side. We will not treat that edge as the same load as a U.S. 10 frontage or a 35W park-and-ride morning.",
        sourceId: "rice-creek",
      },
    ],
  },
  diagram: {
    title: "Thirteen miles south from Mounds View Boulevard",
    caption: "Rough mileage from mid-town near Mounds View Boulevard, usually south on 35W. Planning only.",
    stops: [
      { label: "Mid-town Mounds View, near Mounds View Boulevard", mi: 0, note: "The 2016 civic name for the city’s County Road 10 stretch" },
      { label: "Interstate 35W south", mi: 6, note: "The usual freeway approach toward the west metro" },
      { label: "The crosstown toward Excelsior Boulevard", mi: 12 },
      { label: "6200 Excelsior Blvd, Suite 201, Saint Louis Park", mi: 13, note: "The office, west of 35W" },
    ],
    legs: ["On or off Mounds View Boulevard", "South on 35W", "Into the clinic lot from Excelsior Boulevard"],
  },
  sections: [
    {
      eyebrow: "Boulevard, freeway, or the creek side",
      title: "Three official routes, and a tributary, are not one “north metro” week",
      paragraphs: [
        "A morning that actually starts on Mounds View Boulevard is a signal-and-turning morning.[^mounds-view-wiki] A morning that actually starts on Interstate 35W, or on U.S. 10, is a merge-and-lane morning.[^mounds-view-wiki] A morning that actually starts on the Rice Creek side of the city is a quieter, wetter edge.[^rice-creek] We would rather write one of those on the first chart than invent an average.",
        "New Brighton is immediately south; Shoreview is east; Arden Hills sits on the ammunition-plant border; Fridley and Spring Lake Park are the close northwestern neighbors already in the kept set.[^mounds-view-wiki] If the week regularly crosses one of those lines, say which one. The exam is still in Saint Louis Park. The history should still be accurate.",
      ],
    },
    {
      eyebrow: "Why the 35W clock has to be reserved",
      title: "A thirteen-mile 35W trip needs a reserved window",
      paragraphs: [
        "Open times: Monday and Thursday include both a morning block (half past eight to half past eleven) and an afternoon block (half past two to half past five). Tuesday and Friday stop at midday (half past eight to half past eleven). Wednesday runs 10:00 to noon. Saturday is by appointment. Sunday is closed. The desk is 952-920-7535. Late afternoon on 35W is often the harder arrival; a Tuesday or Friday morning, or a mid-week late morning, is usually kinder to those miles.",
        "Because Mounds View does not have a cited civic desk we can quote for hours, we do not invent one. The only clock that governs this visit is the one in this suite. If a workday on the eastern border, or a U.S. 10 morning, has its own start time, tell us so the padding is honest.",
      ],
    },
  ],
  process: {
    title: "Setting a Mounds View appointment so 35W does not eat the afternoon",
    intro: "The steps stay short. A 35W drive of this length is a reason to be punctual, not grounds for skipping the exam or padding it.",
    steps: [
      { title: "Name the route, not only the city", body: "Mounds View Boulevard, U.S. 10, Interstate 35W, or the Rice Creek side of the city are already distinguished in the sources. Tell us which one actually ran the month, including any regular crossing into New Brighton, Shoreview, or Arden Hills." },
      { title: "A hands-on exam, then a decision", body: "Dr. Levitt reviews the week you described — a surface-street boulevard, a freeway sit, or a southeastern creek-side walk — and then chooses what can be treated in this visit. Imaging is used when it would change that decision." },
      { title: "Two or three steps that survive a 35W calendar", body: "You go home with work that can be done on the days you do not drive in, including the weeks that stay on the boulevard or on the eastern edge. We do not hand you a generic north-metro list." },
      { title: "The return is booked before you rejoin 35W", body: "The same 35W drive has to work on the way back. We pick the next window now so you are not bargaining with afternoon southbound traffic from the lot." },
    ],
  },
  comparison: {
    title: "Is a first appointment from Mounds View a fair use of a 35W drive?",
    intro: "Four documented facts, kept apart so three official routes are not flattened into one commute.",
    columns: ["Documented Mounds View fact", "How the exam uses it"],
    rows: [
      ["2016 rename of the city stretch of County Road 10 to Mounds View Boulevard", "A surface-street week, if that is actually the road you drive. We will not treat it as identical to U.S. 10."],
      ["U.S. 10 and Interstate 35W as two of the three main routes", "Freeway weeks. The exam asks which approach, and at what time of day, actually filled the month."],
      ["Rice Creek through the southeastern part of the city", "A watershed and a neighborhood edge, if that is the week you lived. Not a decoration."],
      ["Eastern border with the Twin Cities Army Ammunition Plant in Arden Hills", "A documented neighbor, useful if a workday still starts there. Not a second clinic."],
    ],
  },
  whoFor: {
    title: "Mounds View weeks we already see after a 35W drive",
    fitsTitle: "A visit here makes sense if",
    fits: [
      "You live in Mounds View and the week actually runs on Mounds View Boulevard, U.S. 10, Interstate 35W, or the Rice Creek side.",
      "A regular crossing into New Brighton, Shoreview, or Arden Hills is part of the same complaint, and you want that named.",
      "You can put the 35W drive on a weekday morning, or on a Monday or Thursday after 2:30 p.m.",
    ],
    notFitsTitle: "Begin somewhere else if",
    notFits: [
      "The problem includes warning signs that need medical evaluation first — unexplained weight loss, fever with back or neck pain, or a sudden loss of strength.",
      "You were hoping to drop in after a 35W errand the same afternoon. Visits here are scheduled.",
      "You need a clinic in Ramsey County. Care is delivered in Saint Louis Park.",
    ],
  },
  provider: {
    title: "The physician after you leave 35W",
    body: "The physician is Dr. Alan Levitt — practicing since 1987, at the Saint Louis Park address since 1999. He will take a boulevard-of-lights week, a 35W sit, or a Rice Creek-side start as the actual history, not as a north-metro average.",
  },
  faqs: {
    title: "Questions Mounds View drivers ask before they merge onto 35W",
    items: [
      {
        q: "Is there a Levitt office in Mounds View?",
        a: "No. The office is at 6200 Excelsior Blvd, Suite 201, Saint Louis Park — a drive of some thirteen miles from mid-town, typically via Interstate 35W.",
      },
      {
        q: "Does it matter whether I drive Mounds View Boulevard or 35W?",
        a: "Yes, for the history and for the clock. In 2016 the city renamed its portion of County Road 10 as Mounds View Boulevard. That is a surface street. U.S. 10 and 35W are the freeway approaches. Tell us which one you actually use, and at what time of day.",
      },
      {
        q: "I live on the Rice Creek side. Should I mention that?",
        a: "Yes, if that is the week you actually live. Rice Creek is a documented Mississippi tributary, about 28 miles long, and it flows through southeastern Mounds View. A creek-side start is not the same load as a U.S. 10 morning.",
      },
      {
        q: "How long should I allow from mid-town?",
        a: "Plan on the full drive, with more padding if you are coming south on 35W in the late afternoon. Monday and Thursday afternoons are open here; Tuesday and Friday stop at midday. Call 952-920-7535 to pick a window that is actually open.",
      },
      {
        q: "Is the ammunition plant part of Mounds View?",
        a: "No. The Twin Cities Army Ammunition Plant is in Arden Hills, on this city’s eastern border. Wikipedia treats post-war growth here as tied to that plant. Mention it if a workday still starts on that edge. The exam is still in Saint Louis Park.",
      },
    ],
  },
  related: {
    title: "Other pages Mounds View readers usually open next",
    links: [
      { href: "/back-pain-treatments", label: "Back-pain care", note: "If a 35W or U.S. 10 sit ran the month" },
      { href: "/neck-pain", label: "Neck-pain care", note: "If a boulevard of lights or a freeway merge is the complaint" },
      { href: "/therapeutic-exercise", label: "Therapeutic exercise", note: "Movements that can still be done on a commute week" },
      { href: "/new-patient-center", label: "New patient center", note: "What to bring after the 35W drive" },
      { href: "/areas-we-serve/new-brighton", label: "New Brighton", note: "The kept city immediately south" },
      { href: "/areas-we-serve/shoreview", label: "Shoreview", note: "The kept city immediately east" },
    ],
  },
  sources: [
    SRC.moundsViewWiki,
    SRC.riceCreek,
    SRC.tcaapCity,
  ],
  cta: {
    title: "Arrange the 35W drive from Mounds View",
    body: "Telephone 952-920-7535 to come in from Mounds View. If Mounds View Boulevard, U.S. 10, Interstate 35W, or the Rice Creek side actually ran the month, say which, and we will hold a slot that is clear of late southbound traffic on 35W.",
  },
};
