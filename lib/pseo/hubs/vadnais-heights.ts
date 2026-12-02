import type { PseoHub } from "../types";
import { SRC } from "../sources";

export const vadnaisHeights: PseoHub = {
  slug: "vadnais-heights",
  heroSubtitle:
    "Vadnais Heights is a northeast Ramsey County city organized around I-35E, I-694, U.S. Highway 61, and County Highways 96 and 49, with City Hall at 800 E County Road E. From mid-town it is about fourteen miles, typically down 35E or 694, to 6200 Excelsior Blvd, Suite 201, Saint Louis Park. That freeway distance is a reserved window, not a favor you invent between a County Road E errand and a late merge onto 694.",
  keyFacts: [
    { label: "Trip from mid-town", value: "About 14 miles, typically via I-35E or I-694", sourceId: "vh-about" },
    { label: "Official population note", value: "About 13,000 people, on approximately 8.5 square miles", sourceId: "vh-about" },
    { label: "City Hall", value: "800 E County Road E", sourceId: "vh-contact" },
    { label: "Main routes", value: "I-35E, I-694, U.S. 61, and County Highways 96 and 49", sourceId: "vh-about" },
  ],
  intro: {
    eyebrow: "Vadnais Heights, on 35E, 694, and County Road E",
    title: "A 1957 city whose official map is written in freeways and an undeveloped lake",
    paragraphs: [
      "The City of Vadnais Heights’ About Us page calls the town “home” by approximately 13,000 people, locates it in northeast Ramsey County, and says it covers approximately 8.5 square miles, “just minutes away from downtown Saint Paul and Minneapolis.”[^vh-about] Wikipedia’s 2020 census count is 12,912, and its Gazetteer figures are 8.22 square miles in all, of which 6.97 is land and 1.25 is water, with a July 24, 1957 incorporation date.[^vh-wiki] The city’s own area figure and the census area figure are not the same number. The useful fact for this visit is which Vadnais Heights week you actually lived — a freeway morning, a County Road E desk, or a lake-side walk — not a blended north-metro average.",
      "The same official history is specific about the roads: “The major roadways serving Vadnais Heights include I-35E, I-694, U.S. Highway 61, and County Highways 96 and 49.”[^vh-about] A week that actually runs on 694 is a merge-and-lane week. A week that actually runs on County Highway 96 or 49 is a surface-street week. A week that actually runs on U.S. 61 is a different arterial. We would rather hear which one filled the month.",
      "City Hall is listed at 800 E County Road E, Vadnais Heights, MN 55127, telephone 651-204-6000.[^vh-contact] The official history records that the current 13,640-square-foot city hall was built in 2001, after the city outgrew a much older County Road F building that had originally been a school.[^vh-about] Those are civic addresses. They are not a treatment room. A morning at 800 E County Road E is a different week from a 694 southbound start, and we want the one you actually lived.",
      "From mid-town the drive into this suite is about fourteen miles, most often down Interstate 35E or Interstate 694 and then west to 6200 Excelsior Blvd, Suite 201, Saint Louis Park. Late afternoon on those freeways is often the harder arrival. Tell us which approach you actually use so the padding on the clock is honest.",
    ],
  },
  atAGlance: {
    title: "Vadnais Heights routes and edges that change the first visit",
    items: [
      { label: "City Hall", value: "800 E County Road E; built in 2001 as a 13,640-square-foot civic building", sourceId: "vh-about" },
      { label: "Freeway approaches", value: "I-35E and I-694, named first among the city’s official major roadways", sourceId: "vh-about" },
      { label: "Vadnais Lake", value: "An official scenic area that “has remained undeveloped,” named for Jean Vadnais", sourceId: "vh-about" },
    ],
  },
  figure: {
    src: "/images/3d-spine-simulator.jpg",
    alt: "Spine assessment in the treatment room",
    caption: "Whatever you take home is picked for the Vadnais Heights day that actually ran — 35E, 694, County Road E, or the undeveloped lake edge — not for a blended freeway average.",
    width: 768,
    height: 512,
  },
  localFacts: {
    title: "What Vadnais Heights already publishes about the map",
    intro: "Taken from official city and Ramsey County pages confirmed at HTTP 200. These numbers describe the week. They do not set a diagnosis.",
    cards: [
      {
        title: "Village in 1957, a city in 1974, and a lake that stayed undeveloped",
        body: "The official history says French Canadian families — Bibeau, Vadnais, Garceau, and Morrisette — settled the area in the 1840s, that it became part of White Bear Township in 1858, that residents voted in 1957, with a population of about 2,000, to incorporate as the Village of Vadnais Heights, and that a 1974 act of the Minnesota Legislature made it a city.[^vh-about] Vadnais Lake, “an important scenic and natural area that has remained undeveloped,” was named after Jean Vadnais, who made a home on the southeast side of the lake.[^vh-about] If a week actually starts on that undeveloped edge, name the lake side. The township history is history. It is not a reason to treat a neighboring city as part of this visit.",
        sourceId: "vh-about",
      },
      {
        title: "Ramsey County already treats Vadnais-Snail Lakes as a regional park",
        body: "The official Ramsey County page for Vadnais-Snail Lakes Regional Park is the civic source we already use for that park system.[^vadnais-snail] A walk or a commute on that park edge is not interchangeable with a 694 merge or a County Road E desk morning. If that corridor actually filled the month, say so.",
        sourceId: "vadnais-snail",
      },
      {
        title: "The 2050 Comprehensive Plan is a current civic calendar, not a diagnosis",
        body: "The official homepage is already asking for community feedback on a 2050 Comprehensive Plan update, “a plan that guides the City Council and Staff over the next 20 years,” expected to be completed in 2028.[^vh-home] If meetings, detours, or a week of planning traffic actually irritated the back or the neck, bring that. It does not create a walk-in slot here.",
        sourceId: "vh-home",
      },
    ],
  },
  diagram: {
    title: "Fourteen miles down 35E or 694",
    caption: "Rough mileage from mid-town near 800 E County Road E. Planning only, not a live traffic map.",
    stops: [
      { label: "Mid-town Vadnais Heights, near 800 E County Road E", mi: 0, note: "The 2001 civic building sits on this road" },
      { label: "Interstate 35E or Interstate 694", mi: 6, note: "The official freeway approaches" },
      { label: "The crosstown toward Excelsior Boulevard", mi: 13 },
      { label: "6200 Excelsior Blvd, Suite 201, Saint Louis Park", mi: 14, note: "The office, west of the freeways" },
    ],
    legs: ["On or off County Road E", "South or west on 35E or 694", "Into the clinic lot from Excelsior Boulevard"],
  },
  sections: [
    {
      eyebrow: "Freeway, County Road E, or the lake edge",
      title: "Four official routes, and an undeveloped lake, are not one commute",
      paragraphs: [
        "A morning that actually starts on I-694 or I-35E is a merge morning.[^vh-about] A morning that actually starts on County Highway 96 or 49, or at 800 E County Road E, is a signal-and-turning morning.[^vh-about][^vh-contact] A morning that actually starts on the Vadnais Lake side is a quieter edge.[^vh-about] We will not flatten those into “north metro.”",
        "Shoreview is already in the kept set and sits immediately west of much of this map. If the week regularly crosses that line, say which one. The exam is still in Saint Louis Park.",
      ],
    },
    {
      eyebrow: "Why the freeway clock has to be reserved",
      title: "A civic number on County Road E is not the clinic number",
      paragraphs: [
        "City Hall publishes 651-204-6000.[^vh-contact] This clinic is 952-920-7535. Open times here: Monday and Thursday include both a morning block (half past eight to half past eleven) and an afternoon block (half past two to half past five). Tuesday and Friday stop at midday (half past eight to half past eleven). Wednesday runs 10:00 to noon. Saturday is by appointment. Sunday is closed. A cancelled council night, or a morning at the Commons, does not move those windows.",
        "Because 35E and 694 are the usual approaches, late afternoon is often the harder arrival. If you can take a Monday or Thursday morning, or a mid-week late morning, the fourteen miles are kinder.",
      ],
    },
  ],
  process: {
    title: "Setting a Vadnais Heights appointment so 694 does not eat the slot",
    intro: "The steps stay short. A 35E or 694 drive of this length is a reason to be punctual, not grounds for skipping the exam or padding it.",
    steps: [
      { title: "Name the road or the lake edge, not only the city", body: "I-35E, I-694, U.S. 61, County Highway 96 or 49, County Road E, or the undeveloped Vadnais Lake side are already distinguished on the city’s own page. Tell us which one actually ran the month." },
      { title: "A hands-on exam, then a decision", body: "Dr. Levitt reviews the week you described — a freeway sit, a civic desk, or a lake-side walk — and then chooses what can be treated in this visit. Imaging is used when it would change that decision." },
      { title: "Two or three steps that survive a 694 calendar", body: "You go home with work that can be done on the days you do not drive in, including the weeks that stay on County Road E. We do not hand you a generic north-metro list." },
      { title: "The return is booked before you rejoin the freeway", body: "The same 35E or 694 drive has to work on the way back. We pick the next window now so you are not bargaining with afternoon traffic from the lot." },
    ],
  },
  comparison: {
    title: "Is a first exam from Vadnais Heights a reasonable freeway trip?",
    intro: "Four official facts, kept apart so several routes are not flattened into one commute.",
    columns: ["What Vadnais Heights publishes", "How the exam uses it"],
    rows: [
      ["City Hall at 800 E County Road E, built in 2001", "A civic address. Care is in Saint Louis Park, a freeway drive of about fourteen miles."],
      ["I-35E, I-694, U.S. 61, and County Highways 96 and 49", "We ask which approach, and at what time of day, actually filled the month."],
      ["Vadnais Lake, official and still undeveloped, named for Jean Vadnais", "A lake-side week, if that is the week you lived. Not a decoration."],
      ["About 13,000 people on about 8.5 square miles, versus Wikipedia’s 12,912 and 8.22", "Two sourced counts. The exam follows the week, not the closer number."],
    ],
  },
  whoFor: {
    title: "Vadnais Heights weeks we already see after a 35E or 694 drive",
    fitsTitle: "A visit here makes sense if",
    fits: [
      "You live in Vadnais Heights and the week actually runs on 35E, 694, U.S. 61, County Road E, or the Vadnais Lake side.",
      "A regular crossing into Shoreview is part of the same complaint, and you want that named.",
      "You can put the freeway drive on a weekday morning, or on a Monday or Thursday after 2:30 p.m.",
    ],
    notFitsTitle: "Begin somewhere else if",
    notFits: [
      "The problem includes warning signs that need medical evaluation first — unexplained weight loss, fever with back or neck pain, or a sudden loss of strength.",
      "You were hoping to drop in after a County Road E errand the same afternoon. Visits here are scheduled.",
      "You need a clinic in Ramsey County. Care is delivered in Saint Louis Park.",
    ],
  },
  provider: {
    title: "The physician after you leave 694",
    body: "The physician is Dr. Alan Levitt — practicing since 1987, at the Saint Louis Park address since 1999. He will take a 35E sit, a County Road E morning, or a Vadnais Lake-side start as the actual history, not as a north-metro average.",
  },
  faqs: {
    title: "What Vadnais Heights drivers ask before they join 694",
    items: [
      {
        q: "Is there a Levitt office in Vadnais Heights?",
        a: "No. The office is at 6200 Excelsior Blvd, Suite 201, Saint Louis Park — a drive of about fourteen miles from mid-town, typically via Interstate 35E or Interstate 694.",
      },
      {
        q: "Does it matter whether I drive 35E, 694, or County Road E?",
        a: "Yes, for the history and for the clock. The city’s About page names I-35E, I-694, U.S. 61, and County Highways 96 and 49 as the major routes, and City Hall sits at 800 E County Road E. Tell us which one you actually use, and at what time of day.",
      },
      {
        q: "I spend time near Vadnais Lake. Should I mention that?",
        a: "Yes, if that is the week you actually live. The official history calls Vadnais Lake an undeveloped scenic area, named for Jean Vadnais, who settled the southeast side. A lake-side start is not the same load as a 694 morning.",
      },
      {
        q: "Who do I call — the city or the clinic?",
        a: "City Hall is 651-204-6000. This clinic is 952-920-7535. They are different desks with different hours. Monday and Thursday here also have afternoon windows; Tuesday and Friday stop at midday.",
      },
      {
        q: "The city says about 13,000 people and 8.5 square miles. Wikipedia says otherwise.",
        a: "Both are sourced. The About page uses those official figures; Wikipedia reports the 2020 census as 12,912 and a Gazetteer area of 8.22 square miles. We time the visit for the trip you actually drive, not for the closer of two civic counts.",
      },
    ],
  },
  related: {
    title: "Pages Vadnais Heights readers often want next",
    links: [
      { href: "/back-pain-treatments", label: "Back-pain care", note: "If a 35E or 694 sit ran the month" },
      { href: "/neck-pain", label: "Neck-pain care", note: "If a freeway merge or a County Road E string of lights is the complaint" },
      { href: "/therapeutic-exercise", label: "Therapeutic exercise", note: "Movements that can still be done on a commute week" },
      { href: "/new-patient-center", label: "New patient center", note: "What to bring after the 35E or 694 drive" },
      { href: "/areas-we-serve/shoreview", label: "Shoreview", note: "The kept city immediately west" },
      { href: "/areas-we-serve/new-brighton", label: "New Brighton", note: "A kept neighbor on the southwest side of the same freeway map" },
    ],
  },
  sources: [
    SRC.vhHome,
    SRC.vhAbout,
    SRC.vhParks,
    SRC.vhContact,
    SRC.vadnaisSnail,
    SRC.vhWiki,
  ],
  cta: {
    title: "Book the 35E or 694 trip from Vadnais Heights",
    body: "Telephone 952-920-7535 to come in from Vadnais Heights. If I-35E, I-694, County Road E, or the Vadnais Lake side actually ran the month, say which, and we will hold a slot that is clear of late freeway traffic.",
  },
};
