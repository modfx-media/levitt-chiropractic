import type { PseoHub } from "../types";
import { SRC } from "../sources";

export const minnetonkaBeach: PseoHub = {
  slug: "minnetonka-beach",
  heroSubtitle:
    "The Village of Minnetonka Beach calls itself a boot-shaped peninsula on Lake Minnetonka, with 228 homes, City Hall at 2945 Westwood Road, and almost nothing but homes apart from the Lafayette Club and St. Martin’s Church. The suite at 6200 Excelsior Blvd, Suite 201, Saint Louis Park lies roughly fourteen miles east, so plan the trip as its own outing.",
  keyFacts: [
    { label: "Where it sits", value: "A boot-shaped peninsula on Lake Minnetonka", sourceId: "minnetonka-beach-home" },
    { label: "Homes and people", value: "228 homes and 535 residents per the city; 546 at the 2020 census", sourceId: "minnetonka-beach-home" },
    { label: "City Hall", value: "2945 Westwood Road, 952-471-8878", sourceId: "minnetonka-beach-hall" },
    { label: "Distance", value: "About 14 miles to this suite", sourceId: "minnetonka-beach-wiki" },
  ],
  intro: {
    eyebrow: "Minnetonka Beach, on the peninsula",
    title: "Two hundred and twenty-eight homes, one club, one church, and a lot of shoreline",
    paragraphs: [
      "The village’s welcome page is short and exact. It describes Minnetonka Beach as a boot-shaped peninsula on Lake Minnetonka, 30 minutes west of downtown Minneapolis, with 228 homes and 535 residents, primarily residential apart from the Lafayette Club and St. Martin’s Church.[^minnetonka-beach-home] Wikipedia’s 2020 census figure is 546, in Hennepin County, ZIP 55361, incorporated as a village in 1894.[^minnetonka-beach-wiki] The two counts differ by eleven people.",
      "City Hall is at 2945 Westwood Road, with a mailing address of P.O. Box 146, telephone 952-471-8878.[^minnetonka-beach-hall] The posted hours are 8:00 a.m. to 4:30 p.m. Monday through Thursday with a closure from noon to 1:00 p.m., and 8:00 a.m. to noon on Friday.[^minnetonka-beach-hall] The council meets on the second Monday of the month at 6:00 p.m. at City Hall, with a mayor elected to a two-year term and council members to four-year terms.[^minnetonka-beach-officials]",
      "Wikipedia’s history is the more colorful half. It says the Hotel Lafayette was built in 1882 by the Minneapolis, Saint Paul & Manitoba Railway, that Minnetonka Beach was annexed by Medina Township in 1884, and that the hotel burned in 1897.[^minnetonka-beach-wiki] The Lafayette Club’s first clubhouse went up in 1900 and burned in 1922, and the current clubhouse was built in 1924.[^minnetonka-beach-wiki] County 15 is named as a main route.[^minnetonka-beach-wiki]",
      "We are at 6200 Excelsior Blvd, Suite 201, Saint Louis Park. It is a drive of about fourteen miles from Westwood Road, which is a longer trip than most of the village’s own errands, so book ahead.",
    ],
  },
  atAGlance: {
    title: "Minnetonka Beach, as it describes itself",
    items: [
      { label: "City Hall hours", value: "Mon–Thu 8–4:30 with a noon hour closed; Fri 8–noon", sourceId: "minnetonka-beach-hall" },
      { label: "Council", value: "Second Monday of each month, 6:00 p.m., at City Hall", sourceId: "minnetonka-beach-officials" },
      { label: "Lake district seat", value: "The city appoints a member of the Lake Minnetonka Conservation District", sourceId: "minnetonka-beach-officials" },
    ],
  },
  figure: {
    src: "/images/adjustment-1.jpg",
    alt: "A chiropractic adjustment being performed in the treatment room",
    caption: "On a peninsula, most trips begin and end at the same few roads. We ask which of them fills your week.",
    width: 768,
    height: 512,
  },
  localFacts: {
    title: "Three Minnetonka Beach details that come up in an exam",
    intro: "Each one comes from a page that answered HTTP 200 on December 2, 2026.",
    cards: [
      {
        title: "The Lafayette Club rebuilt after a fire",
        body: "The city names the Lafayette Club as one of the two non-residential exceptions in an otherwise residential village.[^minnetonka-beach-home] Wikipedia’s account has the first clubhouse built in 1900 and lost to fire in 1922, and the current building completed in 1924.[^minnetonka-beach-wiki] If you work at the club, or have for years, tell us about the lifting, serving or standing involved. It is a real job with real postures.",
        sourceId: "minnetonka-beach-home",
      },
      {
        title: "The village is small enough for an administrator, a clerk and a billing desk",
        body: "The City Hall page lists an administrator, a city clerk, an assistant who also handles utility billing and postal work, and a public works superintendent.[^minnetonka-beach-hall] That is four listed roles for a town of about 535 people, so most local business is a short trip. A fourteen-mile drive to our office is a bigger decision, and we treat it as one.",
        sourceId: "minnetonka-beach-hall",
      },
      {
        title: "The lake has a shared government, and the village sends someone",
        body: "The officials page lists the village’s appointed members to the Lake Minnetonka Communications Commission and to the Lake Minnetonka Conservation District.[^minnetonka-beach-officials] The lake belongs to many cities at once. Nothing about that changes how you stand in a boat, but it does explain why a lake summer is its own category for us.",
        sourceId: "minnetonka-beach-officials",
      },
    ],
  },
  diagram: {
    title: "Fourteen miles from Westwood Road",
    caption: "A sketch, not a navigation feed.",
    stops: [
      { label: "City Hall, 2945 Westwood Road", mi: 0, note: "On the peninsula" },
      { label: "County 15 and the roads off the point", mi: 3, note: "The main route Wikipedia names" },
      { label: "Inner-ring suburbs", mi: 9 },
      { label: "6200 Excelsior Blvd, Suite 201, Saint Louis Park", mi: 14, note: "The treatment suite" },
    ],
    legs: ["Off the peninsula", "East on the main roads", "Into the office parking"],
  },
  sections: [
    {
      eyebrow: "A village with almost no commerce",
      title: "What the city does not have is part of the picture",
      paragraphs: [
        "A page that says the village is primarily residential with two exceptions describes a place where almost every errand is a drive.[^minnetonka-beach-home] That makes driving time one of the first things we ask about, and for many people it is the main load on the neck and low back.",
        "The page also talks about open space and parks kept in keeping with the village theme.[^minnetonka-beach-home] If walking or gardening is how you use that space, say so, along with how long and how often.",
      ],
    },
    {
      eyebrow: "When to book",
      title: "How our week compares with the village’s",
      paragraphs: [
        "City Hall closes at noon on Fridays,[^minnetonka-beach-hall] and our Friday morning clinic ends half an hour before that. Our mornings run from 8:30 until 11:30 Monday, Tuesday, Thursday and Friday; Monday and Thursday also reopen at 2:30 and close at 5:30; Wednesday opens at 10 and closes at 12. Saturday needs a call to arrange. Sunday is shut. The number is 952-920-7535.",
        "Choose the block that you can keep without rushing the drive.",
      ],
    },
  ],
  process: {
    title: "What a first visit from the peninsula looks like",
    intro: "A short list, in the order it happens.",
    steps: [
      { title: "You describe a normal week", body: "Boat, club, garden or desk. We write it as you tell it." },
      { title: "A hands-on exam comes first", body: "Dr. Levitt checks movement and posture, and only then decides which tools in the suite are worth using." },
      { title: "A plan a lake-side household can follow", body: "Two or three things to do at home and a note about the car seat." },
      { title: "Scheduling before you leave", body: "The drive back is easier when the next visit is already on the calendar." },
    ],
  },
  comparison: {
    title: "Questions we hear, set against the village’s own page",
    intro: "Four pairings, each taken from an official or encyclopedic source.",
    columns: ["What the source says", "What we do with it"],
    rows: [
      ["228 homes and 535 residents, per the city", "A reminder that you are one of few. We keep your history on file."],
      ["The Lafayette Club and St. Martin’s Church are the non-residential exceptions", "If you work at either, we ask about it."],
      ["City Hall closes at noon on Friday", "Plan our Friday morning slot around that."],
      ["County 15 is the main route Wikipedia names", "Time in the car on that road goes into the history."],
    ],
  },
  whoFor: {
    title: "Who in Minnetonka Beach this page is for",
    fitsTitle: "A good match if",
    fits: [
      "You live on the peninsula and the back or neck complaint travels with you between car, boat and chair.",
      "You can set aside a morning, or a Monday or Thursday after 2:30, for a fourteen-mile drive.",
      "You prefer a doctor who keeps the same notes from visit to visit.",
    ],
    notFitsTitle: "Look elsewhere first if",
    notFits: [
      "You have a fever together with spine pain, weakness that keeps getting worse, or a sudden change in sensation. A medical visit comes first.",
      "You would like a walk-in on the way back from the lake. Visits are by appointment.",
      "You want someone to come to the peninsula. The treatment room is in Saint Louis Park.",
    ],
  },
  provider: {
    title: "Dr. Alan Levitt, consistently",
    body: "He opened his practice in 1987 and has worked from this Saint Louis Park suite since 1999. A boat day, a club shift or a long drive from the point is the context he asks about first.",
  },
  faqs: {
    title: "Questions from the peninsula",
    items: [
      {
        q: "Is there a chiropractor in Minnetonka Beach?",
        a: "No. We do not have an office on the peninsula. Our suite is at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, about fourteen miles away.",
      },
      {
        q: "Does the village’s City Hall have a say in appointments?",
        a: "No. City Hall at 2945 Westwood Road handles civic business. For appointments call 952-920-7535.",
      },
      {
        q: "I work at the club. Does that matter?",
        a: "Yes. Standing, carrying and serving are all useful history. Tell us what a typical shift involves.",
      },
      {
        q: "Which day is easiest for the drive?",
        a: "A Tuesday or Friday morning, or a Wednesday starting at ten. Mondays and Thursdays also have afternoon blocks.",
      },
      {
        q: "Do you need to know about my boat?",
        a: "If you use it often, yes. Getting in and out, lifting gear and sitting for a long time all go into the first-visit notes.",
      },
    ],
  },
  related: {
    title: "More pages for Minnetonka Beach readers",
    links: [
      { href: "/back-pain-treatments", label: "Back pain care", note: "For long drives and lake-season lifting" },
      { href: "/neck-pain", label: "Neck pain care", note: "If screens or driving are the cause" },
      { href: "/therapeutic-exercise", label: "Therapeutic exercise", note: "Movements for a small-village week" },
      { href: "/new-patient-center", label: "New patient center", note: "What to bring to a first visit" },
      { href: "/areas-we-serve/orono", label: "Orono", note: "A neighboring city we serve" },
      { href: "/areas-we-serve/wayzata", label: "Wayzata", note: "Another Lake Minnetonka city we serve" },
    ],
  },
  sources: [
    SRC.minnetonkaBeachHome,
    SRC.minnetonkaBeachHall,
    SRC.minnetonkaBeachOfficials,
    SRC.minnetonkaBeachWiki,
  ],
  cta: {
    title: "Book the drive from Westwood Road",
    body: "Call 952-920-7535 and let us know whether the boat, the club, the garden or the car is the part of your week that hurts. We will find a slot that is easy to keep.",
  },
};
