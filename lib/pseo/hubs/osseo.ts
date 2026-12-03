import type { PseoHub } from "../types";
import { SRC } from "../sources";

export const osseo: PseoHub = {
  slug: "osseo",
  heroSubtitle:
    "Osseo is a city of almost one square mile that sits between Maple Grove and Brooklyn Park along U.S. Highway 169, with City Hall at 415 Central Avenue and a bandshell park across the street. The office is at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, roughly fourteen miles away, so plan the visit rather than drop in.",
  keyFacts: [
    { label: "Where it sits", value: "Between Maple Grove and Brooklyn Park, along U.S. Highway 169", sourceId: "osseo-about" },
    { label: "City Hall", value: "415 Central Avenue, 763-425-2624", sourceId: "osseo-hall" },
    { label: "Parks", value: "Boerboom Veterans Park and Sipe Park", sourceId: "osseo-parks" },
    { label: "Residents", value: "2,662 per the city’s 2025 figure; 2,688 at the 2020 census", sourceId: "osseo-about" },
  ],
  intro: {
    eyebrow: "Osseo, along Central Avenue",
    title: "A city smaller than one square mile with a downtown that still has its own bandshell",
    paragraphs: [
      "The city’s About page says Osseo covers almost one square mile, is situated between Maple Grove and Brooklyn Park along U.S. Highway 169, and had a population of 2,662 in the 2025 Census figure, with a downtown area along Central Avenue.[^osseo-about] Wikipedia lists 2,688 residents at the 2020 census, 0.74 square miles, and ZIP codes 55311 and 55369.[^osseo-wiki] We ask for the street rather than the neighborhood.",
      "City Hall is at 415 Central Avenue, Osseo, MN 55369, telephone 763-425-2624. Business hours are 7:30 a.m. to 5:00 p.m. Monday through Thursday and 7:30 to 11:30 a.m. on Friday.[^osseo-hall] The clinic’s hours differ and are written out lower on this page.",
      "Wikipedia says the name is said to derive from the Ojibwe word Waaseyaa, “There is light,” and that Longfellow used “Osseo” in The Song of Hiawatha.[^osseo-wiki] It adds that the city incorporated on March 17, 1875, that the Great Northern Railroad came through in 1882, and that in 1928 Osseo had one of the largest potato markets in the Northwest.[^osseo-wiki]",
      "From Central Avenue the trip to our suite is about fourteen miles. Three roads carry most local traffic, Jefferson Highway, Central Avenue and Bottineau Boulevard, which is County Road 81.[^osseo-wiki] The office is at 6200 Excelsior Blvd, Suite 201, Saint Louis Park.",
    ],
  },
  atAGlance: {
    title: "Osseo facts the city and Wikipedia print",
    items: [
      { label: "City Hall hours", value: "Mon–Thu 7:30–5:00; Fri 7:30–11:30 a.m.", sourceId: "osseo-hall" },
      { label: "Downtown park", value: "Boerboom Veterans Park, with a bandshell, directly across from City Hall", sourceId: "osseo-parks" },
      { label: "Main routes", value: "Jefferson Highway, Central Avenue, Bottineau Boulevard and U.S. 169", sourceId: "osseo-wiki" },
    ],
  },
  figure: {
    src: "/images/therapeutic-exercise.jpg",
    alt: "Therapeutic exercise instruction in the treatment room",
    caption: "A short plan that fits a small city: movements you can do between Central Avenue and home.",
    width: 768,
    height: 512,
  },
  localFacts: {
    title: "Three Osseo details that come up when we talk through a month",
    intro: "Each came from a page that answered HTTP 200 on December 2, 2026.",
    cards: [
      {
        title: "Boerboom Veterans Park has a bandshell and sits across from City Hall",
        body: "The parks page places Henry J. Boerboom Veterans Memorial Park at Central Avenue and 4th Street, with a bandshell used for summer concerts, performances and movie screenings, picnic tables and shade, and monuments carrying the names of residents who served in several wars.[^osseo-parks] It is directly east across the street from City Hall.[^osseo-parks] If you set up chairs, carry equipment or stand through a concert season there, say so.",
        sourceId: "osseo-parks",
      },
      {
        title: "Sipe Park is the summer recreation park in the southeast",
        body: "Sipe Park has a picnic shelter, tennis courts, a ball field, playground equipment and a seasonal portable toilet, and the shelter and ball field can be reserved.[^osseo-parks] Tennis, softball and chasing children are different loads on the shoulder and hip. Tell us which you do.",
        sourceId: "osseo-parks",
      },
      {
        title: "The county park reserve is next door in Maple Grove",
        body: "The same parks page points to Elm Creek Park Reserve, part of the Three Rivers Park District in nearby Maple Grove, and says the district, established by the State Legislature in 1957, is the only special park district in Minnesota.[^osseo-parks] If your trail time happens at the reserve instead of in Osseo, we still want to hear it.",
        sourceId: "osseo-parks",
      },
    ],
  },
  diagram: {
    title: "About fourteen miles from Central Avenue",
    caption: "A planning sketch. It is not a live route.",
    stops: [
      { label: "City Hall, 415 Central Avenue", mi: 0, note: "Downtown Osseo" },
      { label: "U.S. Highway 169 heading south", mi: 4, note: "The route that follows the city’s east edge" },
      { label: "Inner-ring suburbs", mi: 10 },
      { label: "6200 Excelsior Blvd, Suite 201, Saint Louis Park", mi: 14, note: "The office" },
    ],
    legs: ["Off Central Avenue", "South on the main roads", "Into the suite’s parking"],
  },
  sections: [
    {
      eyebrow: "Potatoes, rails and a main street",
      title: "A downtown with a long working history",
      paragraphs: [
        "Wikipedia’s history lists blacksmiths, wagonmakers, harness makers, cordwood suppliers and teamsters among the pioneers’ businesses, then the Great Northern Railroad in 1882, a telephone station in 1893, a city water system and fire department in 1915, and a paved main street in 1918.[^osseo-wiki] That list is a lot of lifting and driving.",
        "The city’s own page says residents and businesses enjoy the downtown along Central Avenue.[^osseo-about] If your job or your shop is on that stretch, we want to know what you stand on, what you carry and how long you sit.",
      ],
    },
    {
      eyebrow: "Clinic days, in order",
      title: "How our week lines up with City Hall’s",
      paragraphs: [
        "We are open Monday and Thursday for a morning block and an afternoon block, Tuesday and Friday for the morning only, and Wednesday from ten to noon. Saturdays are by arrangement and Sundays are closed. The phone number is 952-920-7535.",
        "Osseo City Hall opens at 7:30 and closes at 11:30 on Fridays,[^osseo-hall] which is also when our Friday morning ends. A civic errand fits easily in front of your appointment.",
      ],
    },
  ],
  process: {
    title: "A first visit from Osseo",
    intro: "In the order it happens.",
    steps: [
      { title: "You say where the week goes", body: "Central Avenue, the bandshell, a ball field or a trail. We write it down." },
      { title: "A physical exam first", body: "Dr. Levitt checks how you move before any tool is chosen." },
      { title: "A plan that fits a small city", body: "A few steps you can repeat at home between errands." },
      { title: "The return visit is set before you leave", body: "The drive back is easier when the next time is already chosen." },
    ],
  },
  comparison: {
    title: "City information and the exam, side by side",
    intro: "Four pairings from official or encyclopedic sources.",
    columns: ["What the source says", "What we do with it"],
    rows: [
      ["City Hall 7:30 to 5:00, Monday–Thursday, 415 Central Avenue", "A civic desk. Our hours are separate."],
      ["A bandshell park across the street from City Hall", "If you work or volunteer events there, we ask about it."],
      ["Almost one square mile between Maple Grove and Brooklyn Park", "A short list of streets to name when we ask where you spend your week."],
      ["Bottineau Boulevard is County Road 81; U.S. 169 follows the east edge", "Time in the driver’s seat on those roads belongs in the history."],
    ],
  },
  whoFor: {
    title: "Who from Osseo reads this page",
    fitsTitle: "A fit if",
    fits: [
      "Your week runs along Central Avenue, a park or a ball field, and the back or neck complaint follows you.",
      "You can set aside a morning, or a Monday or Thursday afternoon, for a fourteen-mile drive.",
      "You like one doctor who remembers the story.",
    ],
    notFitsTitle: "Start elsewhere if",
    notFits: [
      "You have a fever with spine pain, weakness that keeps getting worse, or a sudden change in sensation. Medical care comes first.",
      "You expect a same-day walk-in. Visits here are scheduled.",
      "You need care in Osseo itself. The suite is in Saint Louis Park.",
    ],
  },
  provider: {
    title: "Dr. Alan Levitt, the same doctor each visit",
    body: "He opened his practice in 1987 and has worked from this suite since 1999. A concert season at the bandshell, a shift on Central Avenue or a long drive on 169 is the history he asks for.",
  },
  faqs: {
    title: "Questions from Osseo",
    items: [
      {
        q: "Is your clinic in Osseo?",
        a: "No. It is at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, about fourteen miles from Central Avenue.",
      },
      {
        q: "Can I walk over from the bandshell?",
        a: "No. The bandshell is at Boerboom Veterans Park in Osseo. Our office is in Saint Louis Park, and visits are by appointment at 952-920-7535.",
      },
      {
        q: "Does it matter that I use Sipe Park?",
        a: "If you play tennis or softball there, yes. Tell us how often and which side you favor.",
      },
      {
        q: "Which days are open?",
        a: "Mondays and Thursdays for mornings and afternoons, Tuesdays and Fridays for mornings, Wednesday from ten to noon, and Saturday by arrangement. Sunday is closed.",
      },
      {
        q: "Does a commute on U.S. 169 count?",
        a: "Yes. Tell us how many minutes you sit each way and what the seat is like.",
      },
    ],
  },
  related: {
    title: "Pages Osseo readers open next",
    links: [
      { href: "/back-pain-treatments", label: "Back pain care", note: "For shop work or a long drive" },
      { href: "/neck-pain", label: "Neck pain care", note: "If the commute or a screen is the cause" },
      { href: "/therapeutic-exercise", label: "Therapeutic exercise", note: "Movements for a small-city week" },
      { href: "/new-patient-center", label: "New patient center", note: "What to bring to a first visit" },
      { href: "/areas-we-serve/maple-grove", label: "Maple Grove", note: "The neighboring city to the west" },
      { href: "/areas-we-serve/brooklyn-park", label: "Brooklyn Park", note: "The neighboring city to the east" },
    ],
  },
  sources: [
    SRC.osseoAbout,
    SRC.osseoHall,
    SRC.osseoParks,
    SRC.osseoWiki,
  ],
  cta: {
    title: "Plan the trip from Central Avenue",
    body: "Call 952-920-7535 and tell us whether Central Avenue, the bandshell, a ball field or the commute is the part of your week that hurts. We will find a slot you can keep.",
  },
};
