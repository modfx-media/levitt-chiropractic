import type { PseoHub } from "../types";
import { SRC } from "../sources";

export const mendotaHeights: PseoHub = {
  slug: "mendota-heights",
  heroSubtitle:
    "Mendota Heights is a Dakota County first-ring suburb with 17 public parks, City Hall at 1101 Victoria Curve, and the Oheyawahe / Pilot Knob open space on its list. From Victoria Curve to 6200 Excelsior Blvd, Suite 201, Saint Louis Park is about fourteen miles, and much of it is interstate. A visit here is something you book, not something you add to an errand.",
  keyFacts: [
    { label: "City Hall", value: "1101 Victoria Curve, 651-452-1850", sourceId: "mendota-heights-home" },
    { label: "Parks", value: "17 public parks and over 295 acres, including Oheyawahe / Pilot Knob", sourceId: "mendota-heights-parks" },
    { label: "Residents", value: "11,744 at the 2020 census, median age 48.9", sourceId: "mendota-heights-wiki" },
    { label: "Roads near town", value: "Interstates 35E and 494, plus Highways 55 and 62", sourceId: "mendota-heights-wiki" },
  ],
  intro: {
    eyebrow: "Mendota Heights, Dakota County",
    title: "A first-ring suburb that counts its parkland in acres and its roads in interstates",
    paragraphs: [
      "Wikipedia calls Mendota Heights a first-ring southern suburb of the Twin Cities, in Dakota County, with 11,744 residents in 2020 and ZIP codes 55118 and 55120.[^mendota-heights-wiki] The same article gives a median age of 48.9, with 25.5 percent of residents 65 or older, and counts 4,787 households.[^mendota-heights-wiki] That is an older-leaning, settled population. A settled household often means long habits: the same chair, the same commute, the same ache.",
      "The city’s own front page lists City Hall at 1101 Victoria Curve, Mendota Heights, MN 55118, telephone 651-452-1850. Hours there are 7 a.m. to 4:30 p.m. Monday through Thursday and 7 to 11:30 a.m. on Friday.[^mendota-heights-home] The police department keeps 8 to 4:30 on weekdays, and public works keeps 7 to 3:30.[^mendota-heights-home] None of those are our hours. Ours are on this page and on the phone at 952-920-7535.",
      "The parks page says the city has 17 public parks plus open space, including Oheyawahe / Pilot Knob, covering more than 295 acres, with regional trails, riverside and lakeside parks, bluffs and a nature preserve.[^mendota-heights-parks] It lists walking, bicycling, bird watching, cross-country skiing, golfing and nature hiking as things people do there.[^mendota-heights-parks] A person who golfs three mornings a week and a person who walks bluffs have different stories, even when the complaint is the same.",
      "The trip to the suite is about fourteen miles, and Wikipedia names Interstate 35E, Interstate 494 and Minnesota Highways 55 and 62 as four of the main routes near town.[^mendota-heights-wiki] You will probably spend most of the drive on one of them. The office is at 6200 Excelsior Blvd, Suite 201, Saint Louis Park.",
    ],
  },
  atAGlance: {
    title: "Mendota Heights, as the city and the encyclopedia write it down",
    items: [
      { label: "City Hall desk", value: "Mon–Thu 7:00–4:30; Fri 7:00–11:30 a.m.", sourceId: "mendota-heights-home" },
      { label: "Parkland", value: "More than 295 acres across 17 parks and open spaces", sourceId: "mendota-heights-parks" },
      { label: "Households", value: "4,787, with 25.6 percent including children under 18", sourceId: "mendota-heights-wiki" },
    ],
  },
  figure: {
    src: "/images/3d-spine-simulator.jpg",
    alt: "A three-dimensional spine model used to explain findings",
    caption: "A spine model on the desk makes it easier to show where a commute or a golf swing is loading the back.",
    width: 768,
    height: 512,
  },
  localFacts: {
    title: "Three Mendota Heights details that shape how we listen",
    intro: "All taken from pages that returned HTTP 200 on December 2, 2026.",
    cards: [
      {
        title: "Wentworth Park is a hockey rink in winter and six pickleball courts in summer",
        body: "The facility listing puts Wentworth Park at 739 Wentworth Avenue on 10.5 acres, with a youth softball field, a concrete basketball half-court, two picnic shelters, a hockey rink of 200 by 84 feet with lights until 9 p.m. in skating season and a warming house, six pickleball courts lined on the rink surface, a double tennis court, and paved walking paths.[^mendota-heights-wentworth] Skating, pickleball and the shovel are three different shoulders and hips. Tell us which one you use.",
        sourceId: "mendota-heights-wentworth",
      },
      {
        title: "City Hall’s ballfield has batting cages",
        body: "The facilities directory lists the Civic Center Ballfield, also called Mertensotto Field, at City Hall with a baseball and softball diamond and batting cages.[^mendota-heights-facilities] It also lists Copperfield Ponds at 650 Huber Drive with a natural area and walking track, Friendly Hills Park at 2360 Pueblo Lane with a diamond, basketball court and hockey rink, and Friendly Marsh Park at 2191 Apache Street with trails.[^mendota-heights-facilities] A parent who coaches on those fields has a throwing-arm history that a desk worker does not.",
        sourceId: "mendota-heights-facilities",
      },
      {
        title: "Oheyawahe / Pilot Knob is named as open space, not as a park",
        body: "The parks page says the city has 17 public parks as well as open space, including Oheyawahe / Pilot Knob, and that together they exceed 295 acres.[^mendota-heights-parks] The city page does not describe a trail length or a schedule for it, so we do not either. If hills are where your week goes, say so and we will ask about stairs, grades and footwear.",
        sourceId: "mendota-heights-parks",
      },
    ],
  },
  diagram: {
    title: "About fourteen miles up the interstates",
    caption: "Rough mileage from Victoria Curve. Planning only.",
    stops: [
      { label: "City Hall, 1101 Victoria Curve", mi: 0, note: "Mendota Heights" },
      { label: "Onto I-35E or I-494 heading north and west", mi: 4, note: "The routes the encyclopedia names" },
      { label: "Inner-ring suburbs", mi: 10 },
      { label: "6200 Excelsior Blvd, Suite 201, Saint Louis Park", mi: 14, note: "Our office" },
    ],
    legs: ["Out of the neighborhood", "Along the interstates", "Into the suite’s parking"],
  },
  sections: [
    {
      eyebrow: "Rinks, fields and bluffs",
      title: "A park system that asks different things of a spine",
      paragraphs: [
        "The facilities directory covers diamonds, a skate and hockey rink, trails, natural areas, picnic shelters and an off-leash dog area as options you can filter by.[^mendota-heights-facilities] That is a long menu of loads. We ask which items on it you actually use and how often.",
        "If a regional trail is part of the week, the parks page lists regional trails, riverside and lakeside parks, scenic bluffs and a nature preserve as the city’s own description of its system.[^mendota-heights-parks] None of these is a medical term. They are where you stood and moved.",
      ],
    },
    {
      eyebrow: "Clinic days, written out",
      title: "Our week against City Hall’s",
      paragraphs: [
        "At 6200 Excelsior Blvd, Mondays and Thursdays run 8:30 to 11:30 in the morning and 2:30 to 5:30 in the afternoon. Tuesdays and Fridays are morning only. Wednesday we are in from 10:00 to noon. Saturday visits are arranged ahead, and Sunday we are closed. Call 952-920-7535.",
        "Mendota Heights City Hall opens at 7 and shuts at 11:30 on Fridays,[^mendota-heights-home] which is the same day our morning slots end at 11:30. If you are combining errands, the civic stop can come first.",
      ],
    },
  ],
  process: {
    title: "From Victoria Curve to Suite 201",
    intro: "Nothing exotic. A plain order of events.",
    steps: [
      { title: "You name the rink, the course or the commute", body: "We write down what you were doing when the ache began, in your words rather than ours." },
      { title: "Hands first", body: "Dr. Levitt checks how you stand, bend and turn before choosing anything else. Equipment is used only after that." },
      { title: "A plan that fits a Dakota County week", body: "Two or three movements and a note about sitting or standing positions you use most." },
      { title: "The next appointment before you leave", body: "A fourteen-mile drive goes better when the return trip is already chosen." },
    ],
  },
  comparison: {
    title: "City information and what it does in the exam room",
    intro: "Four lines, official or encyclopedic, and our use of each.",
    columns: ["What the source states", "How we use it"],
    rows: [
      ["City Hall 7:00 to 4:30, Monday–Thursday, 1101 Victoria Curve", "A civic desk, not a clinic. Our hours are separate."],
      ["17 public parks, over 295 acres, Oheyawahe / Pilot Knob", "A prompt: which park, and what did you do there?"],
      ["Median age 48.9 and 25.5 percent age 65 or older", "A reminder that most of our questions assume decades of habits."],
      ["I-35E, I-494 and Highways 55 and 62 as main routes", "Time in the driver’s seat belongs in the history."],
    ],
  },
  whoFor: {
    title: "Who from Mendota Heights reads this page",
    fitsTitle: "A fit if",
    fits: [
      "You live in Mendota Heights and your week runs through its parks, a rink, a course or an interstate commute.",
      "You can plan a fourteen-mile drive on a weekday morning, or after 2:30 on a Monday or Thursday.",
      "You prefer one doctor who knows your whole history.",
    ],
    notFitsTitle: "Better to start elsewhere if",
    notFits: [
      "You have a fever with back pain, weakness that keeps getting worse, or a sudden loss of feeling. Those need a medical visit first.",
      "You expect a same-day walk-in. Appointments are how the schedule works.",
      "You want care in Dakota County. The suite is in Saint Louis Park.",
    ],
  },
  provider: {
    title: "Dr. Alan Levitt, the same each time",
    body: "He began practice in 1987 and has worked from Suite 201 since 1999. In his notes, the rink, the golf course or the long drive counts more than a general description of the suburb.",
  },
  faqs: {
    title: "What people from Mendota Heights ask",
    items: [
      {
        q: "Is there an office in Mendota Heights?",
        a: "No. City Hall is at 1101 Victoria Curve. The clinic is at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, roughly fourteen miles away.",
      },
      {
        q: "Which route do patients from Mendota Heights usually take?",
        a: "The interstates Wikipedia names as main routes near town, I-35E and I-494, are the obvious choices. Check live traffic before you leave, because our schedule is by appointment.",
      },
      {
        q: "Do you ask about hockey or pickleball?",
        a: "Yes, if it is part of your week. The city lists a lit hockey rink and six pickleball courts at Wentworth Park, so we hear about both.",
      },
      {
        q: "Can I come on a Friday afternoon?",
        a: "No. Fridays are mornings only at our office, from 8:30 to 11:30. Mondays and Thursdays are the days with afternoon blocks.",
      },
      {
        q: "Is Pilot Knob a good reason to see you?",
        a: "Only if hills or stairs are where the problem shows up. The city names it as open space, and it is not a medical reason by itself.",
      },
    ],
  },
  related: {
    title: "Pages Mendota Heights readers open next",
    links: [
      { href: "/back-pain-treatments", label: "Back pain care", note: "For a golf season or a long commute" },
      { href: "/neck-pain", label: "Neck pain care", note: "If the drive or a desk is the cause" },
      { href: "/therapeutic-exercise", label: "Therapeutic exercise", note: "Movements for a settled week" },
      { href: "/new-patient-center", label: "New patient center", note: "What to bring to a first visit" },
      { href: "/areas-we-serve/eagan", label: "Eagan", note: "The neighboring city we serve" },
      { href: "/areas-we-serve/west-saint-paul", label: "West St. Paul", note: "The other nearby city we serve" },
    ],
  },
  sources: [
    SRC.mendotaHeightsHome,
    SRC.mendotaHeightsParks,
    SRC.mendotaHeightsFacilities,
    SRC.mendotaHeightsWentworth,
    SRC.mendotaHeightsWiki,
  ],
  cta: {
    title: "Plan the drive from Victoria Curve",
    body: "Call 952-920-7535 and tell the front desk which Mendota Heights park, rink or road your week runs through. We will find a slot you can keep.",
  },
};
