import type { PseoHub } from "../types";
import { SRC } from "../sources";

export const longLake: PseoHub = {
  slug: "long-lake",
  heroSubtitle:
    "The City of Long Lake is a Hennepin County town of under a square mile, with City Hall at 450 Virginia Avenue, four neighborhood parks, and the Luce Line State Trail running through it. Our suite at 6200 Excelsior Blvd, Suite 201, Saint Louis Park is roughly fourteen miles east, so schedule the visit rather than fitting it between errands.",
  keyFacts: [
    { label: "Distance", value: "Roughly 14 miles to this suite", sourceId: "long-lake-wiki" },
    { label: "City Hall", value: "450 Virginia Avenue, (952) 473-6961", sourceId: "long-lake-home" },
    { label: "City parks", value: "Nelson Lakeside, Holbrook, Hardin and Dexter", sourceId: "long-lake-parks" },
    { label: "Size", value: "0.93 square miles, 1,741 people in 2020", sourceId: "long-lake-wiki" },
  ],
  intro: {
    eyebrow: "Long Lake, where Wayzata Boulevard used to be Highway 12",
    title: "A town of 1,741 that still works as the shopping stop for its neighbors",
    paragraphs: [
      "Wikipedia says Long Lake is named for the lake on which the eastern end of town lies, calls it a commercial hub for the surrounding communities, and gives 1,741 people at the 2020 census across 0.93 square miles, 0.83 of it land.[^long-lake-wiki] It says U.S. Highway 12 runs through town and that West Wayzata Boulevard, the old Highway 12 and now Hennepin County Road 112, is one of the two main routes.[^long-lake-wiki] If the strain started as a long commute along either, mention which one.",
      "The city’s home page prints City Hall at 450 Virginia Avenue, Long Lake, MN 55356, telephone (952) 473-6961, with hours Monday through Thursday, 8:30 a.m. to 4:30 p.m., and Friday 8:30 a.m. to 2:30 p.m.[^long-lake-home] The same page says the city no longer uses a post office box for its mailing address, although City Hall itself has not moved.[^long-lake-home] Those hours belong to the city. The clinic’s are listed lower on this page.",
      "Wikipedia’s history section is fuller than most. It says the first permanent settlement came in May 1855 with the Flemings and the George Knettles from Pennsylvania, called Cumberland Town, with a sawmill, general store and schoolhouse.[^long-lake-wiki] The railroad arrived in 1868, and in 1898 the Minnesota Fruit Growers Association formed in town to promote strawberries and raspberries that were shipped as far as Fargo and Grand Forks.[^long-lake-wiki]",
      "Our office is at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, which is a drive of about fourteen miles from Virginia Avenue. A visit works best when you book it ahead and tell us what a typical Long Lake day involves.",
    ],
  },
  atAGlance: {
    title: "Long Lake, from the city’s own pages",
    items: [
      { label: "City Hall hours", value: "Monday to Thursday 8:30–4:30; Friday 8:30–2:30", sourceId: "long-lake-home" },
      { label: "Trail", value: "The Luce Line State Trail, a 63-mile former railroad grade", sourceId: "long-lake-parks" },
      { label: "Public Works for park repairs", value: "952-473-6961, extension 4", sourceId: "long-lake-parks" },
    ],
  },
  figure: {
    src: "/images/therapeutic-exercise.jpg",
    alt: "Therapeutic exercise instruction in the treatment room",
    caption: "Trail days, disc golf and a pickup game at Hardin Park each ask something different from a spine. We write down which.",
    width: 768,
    height: 512,
  },
  localFacts: {
    title: "Three Long Lake details we like to hear about",
    intro: "These come from the city’s pages and from Wikipedia; each was reachable on December 2, 2026.",
    cards: [
      {
        title: "Nelson Lakeside Park is the downtown park, with a nine-hole disc golf course",
        body: "The parks page places Nelson Lakeside Park on Long Lake in the heart of downtown, with a public launch, fishing pier, reservable picnic shelter, swimming beach, nine-hole disc golf course and playground.[^long-lake-parks] Throwing a disc, launching a boat and carrying a kayak to the water are different loads. Name the one you do most.",
        sourceId: "long-lake-parks",
      },
      {
        title: "Hardin Park sits where the Luce Line Trail meets the Wurzer Trail",
        body: "Hardin Park has a small shelter, a bike repair station near the trails, playground equipment, a basketball court and a tennis and pickleball court.[^long-lake-parks] The Luce Line State Trail is described as a 63-mile former railroad grade developed for biking, hiking, horseback riding and mountain biking.[^long-lake-parks] A rider who has put in a season on that grade has a different story from someone who walks the sidewalks downtown.",
        sourceId: "long-lake-parks",
      },
      {
        title: "Holbrook and Dexter are the other two, for different seasons",
        body: "Holbrook Park has a ballfield you can reserve and either skating rinks or a seasonal off-leash dog area, while Dexter Park has a basketball court and playground equipment in the more densely housed part of town.[^long-lake-parks] Tell us which of the two, if either, is where your week actually goes.",
        sourceId: "long-lake-parks",
      },
    ],
  },
  diagram: {
    title: "Fourteen miles to the suite",
    caption: "Planning sketch from Virginia Avenue. Not a navigation feed.",
    stops: [
      { label: "450 Virginia Avenue, Long Lake", mi: 0, note: "City Hall" },
      { label: "Wayzata Boulevard or the Highway 12 corridor", mi: 4, note: "The two main routes the encyclopedia names" },
      { label: "Inner suburbs", mi: 10 },
      { label: "6200 Excelsior Blvd, Suite 201, Saint Louis Park", mi: 14, note: "The office" },
    ],
    legs: ["Out of downtown Long Lake", "Along the main corridor", "Into the suite’s parking"],
  },
  sections: [
    {
      eyebrow: "A highway that moved",
      title: "The road that used to be the main street",
      paragraphs: [
        "Wikipedia names West Wayzata Boulevard, the old Highway 12, as now Hennepin County Road 112, and U.S. Highway 12 as the other main route.[^long-lake-wiki] If a daily commute or a delivery route involves either road, we want to know how long you sit.",
        "The Wikipedia history also says the city’s limits grew after Long Lake decided to install a sewer system, because neighboring areas that wanted to connect were annexed.[^long-lake-wiki] The town you live in may therefore be larger than the one your grandparents knew.",
      ],
    },
    {
      eyebrow: "Our week, set out in words",
      title: "When we are open",
      paragraphs: [
        "Mondays and Thursdays are open in the morning (8:30 to 11:30) and again from 2:30 to 5:30. Tuesday and Friday mornings are open from 8:30 to 11:30. On Wednesday the doors are open from 10:00 until noon. Saturday is a by-request day, and Sunday is closed. Call 952-920-7535.",
        "City Hall in Long Lake closes at 2:30 on Fridays,[^long-lake-home] so a trip east on that day usually works best in the morning.",
      ],
    },
  ],
  process: {
    title: "Seeing the doctor from Long Lake",
    intro: "Four steps, in this order.",
    steps: [
      { title: "You describe the trail, the lake or the road", body: "A season on the Luce Line, a summer on the lake or a winter commute. We note whichever you pick." },
      { title: "Examination first, tools after", body: "Dr. Levitt checks motion and posture and decides what, if anything, to adjust. Equipment in the suite is a second decision." },
      { title: "A plan that fits a half-square-mile town", body: "Short, specific, and doable between Virginia Avenue and the trailhead." },
      { title: "A return date before you leave", body: "Setting it at the front desk spares you the call on a busy afternoon." },
    ],
  },
  comparison: {
    title: "Questions people ask on the way here",
    intro: "Four notes pairing what the city or encyclopedia say with what we do.",
    columns: ["From the source", "In the exam room"],
    rows: [
      ["City Hall at 450 Virginia Avenue, closed after 2:30 on Fridays", "Civic hours. We keep our own, listed above."],
      ["Four parks, one trail and a 63-mile railroad grade", "We ask which one you spend time on."],
      ["Highway 12 and Wayzata Boulevard are the two main routes", "How long you sit on either matters more than the road number."],
      ["A population of 1,741 in 2020", "A small town. Your history is the one that counts."],
    ],
  },
  whoFor: {
    title: "Who calls from Long Lake",
    fitsTitle: "A fit when",
    fits: [
      "Your week includes downtown Long Lake, a city park or the Luce Line, and the back or neck complaint follows you home.",
      "You are able to book the fourteen-mile trip for a morning or a Monday or Thursday afternoon.",
      "You value a single doctor who remembers the whole story.",
    ],
    notFitsTitle: "See someone else first when",
    notFits: [
      "You have a fever with spine pain, a limb that keeps growing weaker, or a sudden change in feeling. That needs a medical evaluation.",
      "You are hoping to walk in after an errand downtown. Appointments are required.",
      "You want treatment at your home or in the park. We are in Saint Louis Park.",
    ],
  },
  provider: {
    title: "One doctor, in the same room",
    body: "Dr. Alan Levitt has been in practice since 1987 and at this office since 1999. He will ask about the trail, the lake and the long commute before he reaches for anything else.",
  },
  faqs: {
    title: "Practical questions from Long Lake",
    items: [
      {
        q: "Is your office in Long Lake?",
        a: "No. It is at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, about fourteen miles from Virginia Avenue.",
      },
      {
        q: "Can the city park or City Hall refer me?",
        a: "City Hall at 450 Virginia Avenue is a civic office and the parks are city property. We are an independent chiropractic clinic and take appointments by phone at 952-920-7535.",
      },
      {
        q: "Does the Luce Line matter to the exam?",
        a: "If you ride or walk it often, yes. It is a 63-mile former railroad grade, so surface and distance both matter, and we ask about footwear, bike setup and how long you stay in one position.",
      },
      {
        q: "What days can I come?",
        a: "Monday and Thursday mornings and afternoons, Tuesday and Friday mornings, Wednesday from ten to noon, Saturday on request. Sunday is closed.",
      },
      {
        q: "Does a long commute along Highway 12 count?",
        a: "Yes. Tell us how many minutes you sit in the car each way, and in which seat position, because that is part of the history.",
      },
    ],
  },
  related: {
    title: "Pages Long Lake readers open next",
    links: [
      { href: "/back-pain-treatments", label: "Back pain care", note: "For a long commute or a trail season" },
      { href: "/neck-pain", label: "Neck pain care", note: "If the drive is the problem" },
      { href: "/therapeutic-exercise", label: "Therapeutic exercise", note: "Movements for a small-town week" },
      { href: "/custom-foot-orthotics", label: "Custom foot orthotics", note: "If the trail leaves your feet sore" },
      { href: "/areas-we-serve/orono", label: "Orono", note: "The neighboring city we also serve" },
      { href: "/areas-we-serve/wayzata", label: "Wayzata", note: "Another lake-side city on the way" },
    ],
  },
  sources: [
    SRC.longLakeHome,
    SRC.longLakeParks,
    SRC.longLakeWiki,
  ],
  cta: {
    title: "Book the drive from Virginia Avenue",
    body: "Telephone 952-920-7535 and tell us whether the trail, the lake or the road is the part of your week that hurts.",
  },
};
