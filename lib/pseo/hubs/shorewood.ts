import type { PseoHub } from "../types";
import { SRC } from "../sources";

export const shorewood: PseoHub = {
  slug: "shorewood",
  heroSubtitle:
    "Shorewood sits on the southern shore of Lake Minnetonka, with State Highway 7 as its main route, a city hall at 5755 Country Club Road, and more water than land inside the corporate limits. From mid-town the drive is roughly thirteen miles, typically along Highway 7, to 6200 Excelsior Blvd, Suite 201, Saint Louis Park — the same boulevard the clinic already sits on. That distance is a booked slot, not a favor because the last stretch shares a name with the street you already use.",
  keyFacts: [
    { label: "Trip from mid-town", value: "Roughly 13 miles, typically along Highway 7 toward Excelsior Boulevard", sourceId: "shorewood-wiki" },
    { label: "2020 census", value: "7,783 people", sourceId: "shorewood-wiki" },
    { label: "City Hall", value: "5755 Country Club Road", sourceId: "shorewood-parks" },
    { label: "Land and water", value: "5.34 square miles of land, 7.99 of water", sourceId: "shorewood-wiki" },
  ],
  intro: {
    eyebrow: "Shorewood, on Highway 7 and more water than land",
    title: "A 1956 lakeshore city whose official map is mostly water",
    paragraphs: [
      "As Wikipedia reports the 2020 census, Shorewood had 7,783 people. The Census Bureau figures cited there give the city 13.33 square miles in all, of which only 5.34 is land and 7.99 is water.[^shorewood-wiki] That is the useful civic fact: most of the official map is lake. The same article says the city was incorporated out of Excelsior Township in 1956 to avoid annexation by neighboring municipalities, and that State Highway 7 serves as a main route.[^shorewood-wiki] From mid-town, the drive into this suite covers roughly thirteen miles, typically along that highway and then onto Excelsior Boulevard, finishing at 6200 Excelsior Blvd, Suite 201, Saint Louis Park.",
      "City Hall is listed at 5755 Country Club Road, Shorewood, MN 55331, telephone 952-960-7900.[^shorewood-parks] Immediately next to it, the Shorewood Community & Event Center stands at 5735 Country Club Road, “nestled in the woods right next to Shorewood City Hall and Badger Park.”[^shorewood-cec] The city’s parks staff operate that building, and the official parks page also posts a department desk at 5735 Country Club Road, telephone 952-960-7902.[^shorewood-parks] Those are Shorewood civic addresses. They are not a treatment room. A morning in the banquet hall, or a walk at Badger Park, is a different kind of day than a Highway 7 commute, and we want the one you actually lived.",
      "The official residents page records a municipal water system of “approximately 25 miles of watermain providing distribution throughout the city to 1,473 connections and 435 hydrants.”[^shorewood-residents] That is a mainland fact. Wikipedia adds that the city includes the Lake Minnetonka islands of Spray, Shady, and part of Enchanted.[^shorewood-wiki] The city’s own recycling calendar, posted on the homepage, already splits collection days into “Mainland” and “Island.”[^shorewood-home] If you start the week from an island lot, say so. The drive, and the first appointment window, are not the same as a Country Club Road start.",
      "The homepage also flags two current civic projects that shape local movement: a regional sewer project expected to temporarily affect Cathcart Park, and a 2050 Comprehensive Plan update “to guide future decisions on housing, transportation, land use, and more.”[^shorewood-home] Those are city calendars. If a detour around Cathcart, or a week of construction traffic, is what actually irritated the back or the neck, bring that, rather than a generic “Shorewood commute.”",
    ],
  },
  atAGlance: {
    title: "Shorewood facts that should be on the opening chart",
    items: [
      { label: "City Hall and the event center", value: "5755 and 5735 Country Club Road, beside Badger Park", sourceId: "shorewood-cec" },
      { label: "Highway 7", value: "The main route named on Wikipedia, and the usual way toward this suite", sourceId: "shorewood-wiki" },
      { label: "Water versus land", value: "7.99 square miles of water, 5.34 of land, plus named island collection days", sourceId: "shorewood-wiki" },
    ],
  },
  figure: {
    src: "/images/pain-relief.jpg",
    alt: "Hands-on assessment in the treatment room",
    caption: "Whatever you leave with is picked for the Shorewood day that actually ran — Highway 7, Country Club Road, Cathcart Park, or an island start — not for a blended south-shore average.",
    width: 768,
    height: 512,
  },
  localFacts: {
    title: "Civic numbers Shorewood already publishes",
    intro: "Taken from Shorewood city pages confirmed at HTTP 200. These numbers describe the week. They do not set a diagnosis.",
    cards: [
      {
        title: "The event center is a rented room next to City Hall, not a clinic",
        body: "The official Community & Event Center page says the building offers an Activity Room for about 30–60 people, a Banquet Room that can be set for up to 130 at tables or about 200 theatre-style, and a Conference Room for 12–15 around an oval table.[^shorewood-cec] The city was completing a 2026 facility study, including an October assessment with Kraus Anderson, to plan capital needs.[^shorewood-cec] The same page is clear that the building is not open around the clock and that staff must be present to open it.[^shorewood-cec] If a rental, a class, or a setup-and-teardown hour there is part of the week, it belongs in the history. It does not create a walk-in slot here.",
        sourceId: "shorewood-cec",
      },
      {
        title: "Cathcart, Badger, Christmas Lake, and Crescent Beach are named parks, not one “shore”",
        body: "The official Parks & Recreation page lists, among others, Cathcart Park, Badger Park, Freeman Park, Gideon Glen, Manor Park, South Shore Community Park, Christmas Lake, and Crescent Beach, and it notes that the department also operates the event center.[^shorewood-parks] The homepage, separately, warns that a regional sewer project may temporarily affect Cathcart Park, with restoration and possible improvements to follow.[^shorewood-home] A week at Christmas Lake is not a week at Cathcart under construction, and neither is a Badger Park walk next to City Hall. Name the shoreline or the park.",
        sourceId: "shorewood-parks",
      },
      {
        title: "Mainland water service is measured in miles of pipe, not in shoreline",
        body: "The residents page puts a number on the municipal water system: about 25 miles of watermain, 1,473 connections, and 435 hydrants.[^shorewood-residents] That is the mainland grid. The island neighborhoods are already treated as a separate collection route on the city’s recycling calendar.[^shorewood-home] If a private well, a long mainland loop, or an island start is the actual week, say which one. We will not collapse them into “south Lake Minnetonka.”",
        sourceId: "shorewood-residents",
      },
    ],
  },
  diagram: {
    title: "Thirteen miles along Highway 7 from Country Club Road",
    caption: "Rough mileage from mid-town near Country Club Road, usually along Highway 7. Planning only, not live traffic.",
    stops: [
      { label: "Mid-town Shorewood, near 5755 Country Club Road", mi: 0, note: "City Hall and the event center sit on this road" },
      { label: "State Highway 7", mi: 6, note: "The main route named for the city" },
      { label: "Excelsior Boulevard", mi: 12 },
      { label: "6200 Excelsior Blvd, Suite 201, Saint Louis Park", mi: 13, note: "The office itself" },
    ],
    legs: ["Out to Highway 7", "East along Highway 7", "Into the clinic parking area"],
  },
  sections: [
    {
      eyebrow: "Highway 7, Country Club Road, or an island start",
      title: "The last stretch shares a boulevard name. The exam still needs the week.",
      paragraphs: [
        "People sometimes treat the shared “Excelsior Boulevard” as a reason to run in without a plan. The boulevard is the last leg, not the whole trip. Highway 7 is still the main route the city is organized around, and mid-afternoon on that highway is a different clock from a mid-morning window.[^shorewood-wiki] We book the visit so you are not improvising the last miles against a school-run or a construction detour near Cathcart.",
        "If the week included a banquet-room setup at 5735 Country Club Road, or a walk at Badger Park next door, that is a standing and carrying day, not a commuting day.[^shorewood-cec] If it included Christmas Lake or Crescent Beach, say which shoreline.[^shorewood-parks] The exam follows that choice.",
      ],
    },
    {
      eyebrow: "City numbers versus the clinic number",
      title: "A Shorewood civic number is not the clinic number",
      paragraphs: [
        "City Hall and the parks desk publish 952-960-7900 and 952-960-7902.[^shorewood-parks] This clinic is 952-920-7535. The weekday clock in this suite is Mon/Thu 8:30–11:30 a.m. plus 2:30–5:30 p.m., Tue/Fri 8:30–11:30 a.m. only, Wed 10:00 a.m.–12:00 p.m., Saturday if we have reserved it, and Sunday off. A cancelled City Council work session, or a reserved banquet hour, does not move those windows.",
        "Because Highway 7 is the usual approach, late afternoon is often the harder arrival. If you can take a Monday or Thursday morning, or a mid-week late morning, the Highway 7 drive is kinder. Tell us if you are starting from the mainland or from an island lot so the padding on the clock is honest.",
      ],
    },
  ],
  process: {
    title: "Placing a Shorewood visit so Highway 7 does not swallow the slot",
    intro: "Thirteen miles on Highway 7 is a reason to be exact about the clock, not a reason to rush past the exam.",
    steps: [
      { title: "Start with the road or the shoreline, not the city label", body: "Highway 7, Country Club Road, Cathcart Park, Christmas Lake, Crescent Beach, or an island collection route are already separate in the city’s own materials. Bring the one that actually ran your month." },
      { title: "The exam before any tool", body: "Dr. Levitt reviews the week you described — a banquet setup, a construction detour, a desk, or a shoreline walk — and then chooses what can be treated in this visit. A tool comes after that decision, not before." },
      { title: "A short plan that survives Highway 7", body: "You go home with two or three steps that can be done in a Shorewood week, including the weeks you stay on the south shore. If a facility rental or a park project is on the calendar, the plan has to live around it." },
      { title: "The next window is booked before you drive back", body: "The return uses the same Highway 7 miles. We pick it now so you are not bargaining with late-day traffic from the parking lot." },
    ],
  },
  comparison: {
    title: "Does a first exam from Shorewood make sense as a Highway 7 trip?",
    intro: "Four official facts, kept distinct so the map is not flattened.",
    columns: ["What Shorewood publishes", "How we use it in the exam"],
    rows: [
      ["City Hall at 5755 Country Club Road, event center at 5735", "Civic and rental addresses. Care is in Saint Louis Park, a Highway 7 drive of that same length."],
      ["More water than land, plus named island collection days", "We ask whether you start from the mainland or an island lot, because the clock is not the same."],
      ["Cathcart Park and a posted sewer-project impact", "A current movement fact, if that detour or restoration is actually in your week."],
      ["About 25 miles of watermain and 1,473 connections", "A mainland grid figure. It does not tell us your shoreline or your commute unless you say so."],
    ],
  },
  whoFor: {
    title: "Shorewood weeks we already hear in this suite",
    fitsTitle: "This page is for you if",
    fits: [
      "You live in Shorewood and the week actually runs along Highway 7, Country Club Road, a named park, or an island start.",
      "A rental or a class at the event center, or a detour around Cathcart, keeps reproducing the same complaint.",
      "You can put the Highway 7 drive on a weekday morning, or on a Monday or Thursday after 2:30 p.m.",
    ],
    notFitsTitle: "Choose another starting point if",
    notFits: [
      "The story includes warning signs that need medical care first — fever with spinal pain, progressive weakness, or a sudden change in sensation or strength.",
      "You were hoping to walk in from a Country Club Road errand the same morning. Visits here are scheduled.",
      "You need care delivered on the south shore. This suite is in Saint Louis Park.",
    ],
  },
  provider: {
    title: "The same doctor after you leave Highway 7",
    body: "You see Dr. Alan Levitt. He began practice in 1987 and has held this Saint Louis Park office since 1999. A Highway 7 sit, a banquet-room setup, or an island-lot start is the history he wants, not a generic south-shore sketch.",
  },
  faqs: {
    title: "What Shorewood drivers ask before they get on Highway 7",
    items: [
      {
        q: "Is the clinic on Excelsior Boulevard in Shorewood?",
        a: "No. The similar street name is the last leg of the trip, not the office. The suite is at 6200 Excelsior Blvd, Suite 201, Saint Louis Park — a drive of roughly thirteen miles from mid-town Shorewood, typically along Highway 7.",
      },
      {
        q: "Can I be seen at the Shorewood Community & Event Center?",
        a: "No. The event center at 5735 Country Club Road is a city rental and recreation building next to City Hall and Badger Park. The exam is in Saint Louis Park.",
      },
      {
        q: "I start from one of the lake islands. Does that change the visit?",
        a: "It changes the clock, and sometimes the week we need to hear. Wikipedia lists Spray, Shady, and part of Enchanted inside the city, and the city’s recycling calendar already treats Island days as separate from Mainland days. Tell us the start so the appointment padding is honest.",
      },
      {
        q: "Who do I call — the city or the clinic?",
        a: "City Hall is 952-960-7900. This clinic is 952-920-7535. They are different desks with different hours. Monday and Thursday here also have afternoon windows; Tuesday and Friday stop at midday.",
      },
      {
        q: "Will the Cathcart Park sewer project affect my trip?",
        a: "It might, if that is the way you actually travel. The city’s homepage says the project is expected to affect the park temporarily. If a detour is already part of your week, mention it when you book.",
      },
    ],
  },
  related: {
    title: "Pages Shorewood readers often want next",
    links: [
      { href: "/back-pain-treatments", label: "Back-pain care", note: "If a Highway 7 sit or a rental setup ran the month" },
      { href: "/therapeutic-exercise", label: "Therapeutic exercise", note: "Movements that still fit a Country Club Road week" },
      { href: "/custom-foot-orthotics", label: "Custom foot orthotics", note: "If a path around Cathcart or a shoreline walk is clearly coming from the feet" },
      { href: "/new-patient-center", label: "New patient center", note: "What to bring on the Highway 7 drive" },
      { href: "/areas-we-serve/deephaven", label: "Deephaven", note: "A kept neighbor on the eastern side of the same lake" },
      { href: "/areas-we-serve/excelsior", label: "Excelsior", note: "A kept neighbor, and the township Shorewood was incorporated from" },
    ],
  },
  sources: [
    SRC.shorewoodHome,
    SRC.shorewoodParks,
    SRC.shorewoodCec,
    SRC.shorewoodResidents,
    SRC.shorewoodWiki,
  ],
  cta: {
    title: "Book the Highway 7 trip from Shorewood",
    body: "Telephone 952-920-7535 to come in from Shorewood. If Highway 7, Country Club Road, Cathcart Park, or an island start actually ran the month, tell us which, and we will hold a slot that is clear of late-day traffic on Highway 7.",
  },
};
