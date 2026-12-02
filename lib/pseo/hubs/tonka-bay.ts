import type { PseoHub } from "../types";
import { SRC } from "../sources";

export const tonkaBay: PseoHub = {
  slug: "tonka-bay",
  heroSubtitle:
    "Tonka Bay sits on Lake Minnetonka between the upper and lower lakes, with City Hall at 4901 Manitou Road, five named city parks, and a beach it runs jointly with Shorewood. The treatment room is at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, about thirteen miles off, so a first visit is a drive you pencil in on purpose.",
  keyFacts: [
    { label: "Where it sits", value: "On Lake Minnetonka between the upper and lower lakes; 1,442 people in 2020", sourceId: "tonka-bay-wiki" },
    { label: "City Hall", value: "4901 Manitou Road, 952-474-7994, Monday to Thursday 7:00 a.m. to 5:30 p.m.", sourceId: "tonka-bay-docks" },
    { label: "City parks", value: "Crescent Beach, Manitou, Old Orchard, Pleasant and Wekota", sourceId: "tonka-bay-parks" },
    { label: "Municipal docks", value: "All rented; residents get priority on the wait list", sourceId: "tonka-bay-docks" },
  ],
  intro: {
    eyebrow: "Tonka Bay, between the upper and lower lakes",
    title: "A small peninsula town that was a summer resort before it was a suburb",
    paragraphs: [
      "Wikipedia describes Tonka Bay as a Hennepin County city on Lake Minnetonka between the upper and lower lakes, a summer lake resort in the 1880s and 1890s, with 1,442 residents in 2020 and ZIP 55331.[^tonka-bay-wiki] Its timeline credits horticulturist Peter Gideon with claiming 160 acres in 1864, where he grew the “Wealthy” apple, named for his wife, and says John Finley Wilcox built the Old Orchard House in 1887 and planted orchards along what is now County Road 19.[^tonka-bay-wiki] Manitou Road is named as a main route.[^tonka-bay-wiki]",
      "The city’s website puts City Hall at 4901 Manitou Road, telephone 952-474-7994, open Monday through Thursday from 7:00 a.m. to 5:30 p.m. and closed on Fridays.[^tonka-bay-docks] That is a four-day civic week. Ours is different. Call 952-920-7535 for the hours at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, which is about thirteen miles from Manitou Road.",
      "Old Orchard Park, the official page says, is next to City Hall along County Road 19 (Manitou Road), with picnic tables, a BBQ grill, a swing set, a fishing pier, boat slides and canoe racks, and dock spaces with a waiting list of several years.[^tonka-bay-orchard] If your summers are built around that pier, or around hauling a canoe to a rack, we want to hear about it.",
      "The city’s community page sends residents to the Excelsior Library at 337 Water Street, which it says serves Tonka Bay and other South Lake communities, open Tuesday, Wednesday, Friday and Saturday from 9 to 5 and Thursday from noon to 8.[^tonka-bay-community] A trip to that building is a reasonable pairing for people who would rather do their errands in one outing before coming east.",
    ],
  },
  atAGlance: {
    title: "Tonka Bay facts worth carrying into an exam",
    items: [
      { label: "Civic desk", value: "4901 Manitou Road, closed Fridays, 952-474-7994", sourceId: "tonka-bay-docks" },
      { label: "Shared beach", value: "Crescent Beach, 240 Birch Bluff Road, run jointly with Shorewood", sourceId: "tonka-bay-crescent" },
      { label: "Water testing", value: "Hennepin County samples Wekota and Crescent beaches weekly, May through August", sourceId: "tonka-bay-parks" },
    ],
  },
  figure: {
    src: "/images/pain-relief.jpg",
    alt: "Chiropractor reviewing a patient’s posture",
    caption: "Docks, canoe racks, ball fields and a pier all ask the back for something different. Knowing which ones you used helps.",
    width: 768,
    height: 512,
  },
  localFacts: {
    title: "Three Tonka Bay details that come up when we talk through a month",
    intro: "Every item below is taken from a city page or the encyclopedia article that returned HTTP 200 on December 2, 2026.",
    cards: [
      {
        title: "Manitou Park is the one with the winter rink and the summer dog park",
        body: "The city page describes Manitou Park, off Manitou Road (County Road 19), as having two ball fields, a basketball court, an ice skating rink and warming house in winter, a dog park in summer, playground equipment, a picnic shelter and a BBQ grilling area.[^tonka-bay-manitou] A coach, a dog walker and a skater are three different back histories, even when they all use the same park. Tell us which one you are.",
        sourceId: "tonka-bay-manitou",
      },
      {
        title: "Wekota has trails and courts, and its water is tested every week",
        body: "Wekota Park and Beach are on West Point Road, with a walking trail, picnic tables, playground equipment, tennis and basketball courts, and a newer court set listed as one tennis court and three pickleball courts.[^tonka-bay-wekota] Hennepin County collects samples at Wekota and Crescent beaches weekly from May to August, tests them on Mondays, and flags a failure if one sample exceeds 235 colonies per 100 mL of E. coli.[^tonka-bay-parks] Pickleball and sore shoulders go together often enough that we ask about it.",
        sourceId: "tonka-bay-wekota",
      },
      {
        title: "Crescent Beach is a two-city project",
        body: "The page places Crescent Beach at 240 Birch Bluff Road and says it is jointly owned and operated with neighboring Shorewood.[^tonka-bay-crescent] That matters if you are trying to work out which city’s office to call about the beach. It does not affect which office to call for an appointment, which is ours, at 952-920-7535.",
        sourceId: "tonka-bay-crescent",
      },
    ],
  },
  diagram: {
    title: "About thirteen miles to the suite",
    caption: "A rough route from Manitou Road, drawn for planning only.",
    stops: [
      { label: "Manitou Road, Tonka Bay", mi: 0, note: "City Hall is at 4901" },
      { label: "Past the shoreline", mi: 4, note: "The last of the shoreline" },
      { label: "Inner suburbs on the way", mi: 9 },
      { label: "6200 Excelsior Blvd, Suite 201, Saint Louis Park", mi: 13, note: "The treatment suite" },
    ],
    legs: ["Off Manitou Road", "Away from the lake", "Into the parking at the suite"],
  },
  sections: [
    {
      eyebrow: "A pier, a rink and a pickleball court",
      title: "Five parks, five different ways to strain a back",
      paragraphs: [
        "Pleasant Park, just north of Pleasant Avenue, has woods, a swing set, picnic tables with a grill, and permanent volleyball posts.[^tonka-bay-pleasant] Old Orchard has the fishing pier, and Manitou has ball fields and a rink. Wekota has courts. Crescent is the beach.[^tonka-bay-parks] When someone says the problem started in the park, the next question is which.",
        "Dock and canoe-rack renewals carry a March due date on the city’s page, and the page also says every municipal dock is rented, with residents given priority on the wait list.[^tonka-bay-docks] A resident who has just gotten a slip has a new set of loads to carry from garage to shore.",
      ],
    },
    {
      eyebrow: "Our hours, written the long way",
      title: "When to plan the drive",
      paragraphs: [
        "Mornings from half past eight to half past eleven are open Monday, Tuesday, Thursday and Friday. Afternoons from half past two to half past five are open Monday and Thursday. Wednesday is ten until noon. Saturday needs an appointment and we are closed Sundays.",
        "City Hall in Tonka Bay is closed on Fridays and opens at seven on the other weekdays.[^tonka-bay-docks] If you are used to getting civic business done before work, the clinic’s mornings start an hour and a half later.",
      ],
    },
  ],
  process: {
    title: "A first visit from the peninsula",
    intro: "A short, concrete order of events.",
    steps: [
      { title: "Start with the park or the pier", body: "Name the place and the task: a dock slip, a canoe rack, a ball field or the volleyball posts." },
      { title: "A physical check before anything mechanical", body: "Dr. Levitt moves you through standing, bending and rotating first. Equipment is a second step, chosen from what he finds." },
      { title: "A plan sized to a small town", body: "Two or three things you can do near Manitou Road, with attention to lifting from the shore side." },
      { title: "Book the follow-up on the way out", body: "A return trip that is already on the calendar is easier than a cold phone call at the end of the week." },
    ],
  },
  comparison: {
    title: "City information against what happens in the exam",
    intro: "Four points from official pages and how we use each one.",
    columns: ["What Tonka Bay publishes", "How it reaches the exam"],
    rows: [
      ["City Hall hours of 7:00 to 5:30, Monday to Thursday", "Different from clinic hours; we do not borrow them."],
      ["Five parks and a beach shared with Shorewood", "We ask for the name of the one where the problem showed up."],
      ["Dock spaces all rented, residents first on the list", "Lifting from a dock is a different history from lifting at a garage."],
      ["Weekly E. coli sampling at two beaches in summer", "A beach reminder, not a medical test. We care about carrying and posture."],
    ],
  },
  whoFor: {
    title: "Tonka Bay readers we tend to see",
    fitsTitle: "A good match when",
    fits: [
      "Your week runs through Manitou Road, a city park or a dock, and the back or neck has been telling you about it.",
      "You can plan a thirteen-mile drive for a mid-morning or a Monday or Thursday afternoon.",
      "You prefer a single clinician who knows how you move rather than a rotating cast.",
    ],
    notFitsTitle: "A different first call if",
    notFits: [
      "You have a fever together with spinal pain, a leg that keeps weakening, or a sudden change in sensation. Medical care comes first.",
      "You want to be seen at a lakeside park or at City Hall. Care is only at the Saint Louis Park suite.",
      "You hope to walk in without telephoning. We work by appointment.",
    ],
  },
  provider: {
    title: "The doctor you see is the same each time",
    body: "Dr. Alan Levitt opened his practice in 1987 and has worked from Suite 201 since 1999. He is more interested in what you carried from the dock to the car than in what a generic lake town does.",
  },
  faqs: {
    title: "What Tonka Bay people ask before they book",
    items: [
      {
        q: "Is there an office on Manitou Road?",
        a: "No. City Hall and Old Orchard Park are at 4901 Manitou Road, but our office is at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, about thirteen miles away.",
      },
      {
        q: "Does it matter which Tonka Bay park I use?",
        a: "It can. Manitou Park has ball fields and a winter rink, Wekota has courts and a trail, Old Orchard has a pier, and Pleasant Park has volleyball posts. Each asks the body for something different.",
      },
      {
        q: "Is the beach on Birch Bluff Road yours?",
        a: "No. Crescent Beach at 240 Birch Bluff Road is operated jointly by Tonka Bay and Shorewood. We are a chiropractor’s office, not a municipal beach.",
      },
      {
        q: "Can I come on a Friday?",
        a: "Yes, in the morning only. Tonka Bay’s own City Hall is closed on Fridays, but our Friday mornings from half past eight to half past eleven are available. Call 952-920-7535.",
      },
      {
        q: "Do I need to tell you about my dock or canoe rack?",
        a: "If you use one, yes. Slides, racks and slips involve the same pulling and lifting your back handles for the rest of the week.",
      },
    ],
  },
  related: {
    title: "More pages Tonka Bay readers open",
    links: [
      { href: "/back-pain-treatments", label: "Back pain care", note: "For lifting from a dock or rack" },
      { href: "/neck-pain", label: "Neck pain care", note: "For a month of looking back at a boat or a screen" },
      { href: "/therapeutic-exercise", label: "Therapeutic exercise", note: "Movements that fit a park-and-pier week" },
      { href: "/new-patient-center", label: "New patient center", note: "What to bring to a first visit" },
      { href: "/areas-we-serve/shorewood", label: "Shorewood", note: "The city that shares Crescent Beach" },
      { href: "/areas-we-serve/deephaven", label: "Deephaven", note: "Another lake city we serve" },
    ],
  },
  sources: [
    SRC.tonkaBayWiki,
    SRC.tonkaBayDocks,
    SRC.tonkaBayParks,
    SRC.tonkaBayCrescent,
    SRC.tonkaBayManitou,
    SRC.tonkaBayOrchard,
    SRC.tonkaBayPleasant,
    SRC.tonkaBayWekota,
    SRC.tonkaBayCommunity,
  ],
  cta: {
    title: "Book the trip from Manitou Road",
    body: "Telephone 952-920-7535 and name the park, pier or dock that you suspect. We will offer a time that is easy to keep.",
  },
};
