import type { PseoHub } from "../types";
import { SRC } from "../sources";

export const deephaven: PseoHub = {
  slug: "deephaven",
  heroSubtitle:
    "Deephaven’s own homepage calls the city “Two Square Miles of Tranquility,” a western Hennepin lakeshore town on Lake Minnetonka with six public beaches and two city marinas. From mid-town it is about twelve miles to 6200 Excelsior Blvd, Suite 201, Saint Louis Park — shorter than the “approximately 20 miles west of Minneapolis” the city uses as its downtown yardstick. The twelve miles are a booked morning, not a stop squeezed between a Cottagewood errand and a late launch at Carson’s Bay.",
  keyFacts: [
    { label: "Trip from mid-town", value: "About 12 miles to the suite, usually along the Minnetonka Blvd / Highway 7 side of the lake", sourceId: "deephaven-wiki" },
    { label: "2020 census", value: "3,899 people", sourceId: "deephaven-wiki" },
    { label: "City Hall", value: "20225 Cottagewood Road", sourceId: "deephaven-contact" },
    { label: "Official motto", value: "“Two Square Miles of Tranquility”", sourceId: "deephaven-home" },
  ],
  intro: {
    eyebrow: "Deephaven, on three deep-cut bays",
    title: "A 2.3-square-mile residential city whose own counts do not all agree",
    paragraphs: [
      "The City of Deephaven’s homepage places the town in Hennepin County, “approximately 20 miles west of Minneapolis, on Lake Minnetonka,” and uses the motto “Two Square Miles of Tranquility.”[^deephaven-home] The same page says the city covers 2.3 square miles, or 1,440 acres, with an estimated population of 3,677, and that it is “essentially a residential city, with a small commercial area that primarily serves the local community.”[^deephaven-home] Wikipedia records a 2020 population of 3,899, and Gazetteer figures of 2.32 sq mi of land and 1.58 sq mi of water.[^deephaven-wiki] The official history page, still citing 2016, lists 3,843 people on “an area of 2.3 miles.”[^deephaven-history] Those three official numbers are not a problem to reconcile in this room; they are a reminder to say which Deephaven you actually start from.",
      "The homepage also records 89 acres of parkland, six beaches — three with lifeguards — and two city marinas that “accommodate approximately 312 boats.”[^deephaven-home] The beaches page names the three deep-cut bays as the city’s western border and lists the six beaches in full: Deephaven Main Beach, Robinson’s Bay Beach, Sandy Beach, Rocky Beach, Nocomo Beach, and Linwood Beach.[^deephaven-beaches] A Saturday at the Main Beach on Lake Avenue is a different load from a weekday at city hall on Cottagewood Road. We want that difference on the opening chart, not a blended “lakeshore week.”",
      "Deephaven City Hall is at 20225 Cottagewood Road, Deephaven, MN 55331, telephone 952-474-4755.[^deephaven-contact] The official contact page posts summer office hours, Memorial Day to Labor Day: Monday through Thursday eight in the morning until half past four, and Fridays eight until half past eleven.[^deephaven-contact] Those are civic windows, not clinic hours. The suite here still keeps its own weekday schedule, and a Friday morning at 20225 Cottagewood does not automatically create a Friday afternoon slot at 6200 Excelsior Blvd, Suite 201, Saint Louis Park.",
      "The city was incorporated in 1900.[^deephaven-home] Wikipedia, and the city’s own attractions page, both treat the Cottagewood General Store at 20280 Cottagewood Road as a landmark open since 1895, now run by the Cottagewood Community Foundation.[^deephaven-wiki][^deephaven-attractions] The store is a civic fact. It is not a second waiting room. If a week actually ran through that counter, or through the Children’s Park across the street, say so.",
    ],
  },
  atAGlance: {
    title: "Deephaven markers from the city's own pages",
    items: [
      { label: "City Hall", value: "20225 Cottagewood Road; summer desk Monday–Thursday 8:00–4:30, Friday 8:00–11:30", sourceId: "deephaven-contact" },
      { label: "Beaches and marinas", value: "Six public beaches, two city marinas, about 312 boats", sourceId: "deephaven-home" },
      { label: "Burton Park", value: "14.2 acres next to the Lake Minnetonka Regional Trail, with a fishing pier on Carson’s Bay", sourceId: "deephaven-parks" },
    ],
  },
  figure: {
    src: "/images/3d-spine-simulator.jpg",
    alt: "Spine assessment in the treatment room",
    caption: "The work you leave with is chosen for the Deephaven day that actually ran — Cottagewood Road, Carson’s Bay, or the Main Beach — not for a blended lakeshore average.",
    width: 768,
    height: 512,
  },
  localFacts: {
    title: "What Deephaven's official park, marina, and beach pages actually say",
    intro: "Cited from Deephaven city pages that answered HTTP 200. Civic detail only; it sets the week, not the diagnosis.",
    cards: [
      {
        title: "Carson’s Bay stays open; St. Louis Bay closes around the public beach",
        body: "The city’s marina page names two public launches. Carson’s Bay Launch is open year-round, with trailer parking across from the launch allowed by permit only from May 1 to October 1, and non-residents able to buy that permit at City Hall.[^deephaven-marinas] St. Louis Bay Launch is closed from June 1 through August 15 “due to proximity of the public beach,” and is open the rest of the year.[^deephaven-marinas] Mooring waiting lists are limited to people who own or rent residential Deephaven property, live in the city between May 15 and October 1, and are over 18.[^deephaven-marinas] If a hoist, a trailer turn, or that midsummer closure actually shaped the week, it belongs in the first visit, not as a generic “boat day.”",
        sourceId: "deephaven-marinas",
      },
      {
        title: "Burton Park, Haralson Park, and a 10 p.m. park curfew",
        body: "Burton Park is a 14.2-acre park at 19600 Minnetonka Blvd., next to the Lake Minnetonka Regional Trail, with a nature trail, views of the back of Carson’s Bay, and a fishing pier.[^deephaven-parks] Haralson Park, at 20260 Minnetonka Blvd., sits next to City Hall and was built in 2008 as an entrance into the city and to showcase a platform tennis court that is free, first-come, first-served, with paddles and balls checked out against proof of residency.[^deephaven-parks] All city parks are closed from 10 p.m. to 6 a.m.; winter skating rinks are closed from 9 p.m. to 8 a.m.; dogs are allowed at Thorpe Park only, on a leash and on the walking path.[^deephaven-parks] A pier evening at Burton is not the same visit as a platform-tennis hour next to City Hall.",
        sourceId: "deephaven-parks",
      },
      {
        title: "Six beaches, and only the Main Beach lists a lifeguard schedule",
        body: "The beaches page lists lifeguard coverage at Deephaven Main Beach, 19405 Lake Avenue, Wednesday through Sunday from 11 a.m. to 6 p.m. in season, and it marks Robinson’s Bay, Sandy, Rocky, Nocomo, and Linwood as beaches without a lifeguard on duty.[^deephaven-beaches] Main Beach is described as the largest and most versatile, with a swimming dock, a sports court, swings, a picnic area, canoe racks, and trail access.[^deephaven-beaches] Nocomo Beach, at 19355 Walden Trail, is a small unsupervised beach “serving the Walden neighborhood.”[^deephaven-beaches] If the week was a guarded afternoon at 19405 Lake Avenue, or an unguarded stop at Robinson’s Bay, name the beach rather than “the lake.”",
        sourceId: "deephaven-beaches",
      },
    ],
  },
  diagram: {
    title: "Twelve miles from Cottagewood Road",
    caption: "Rough mileage from mid-town near Cottagewood Road. A planning sketch, not a live feed.",
    stops: [
      { label: "Mid-town Deephaven, near 20225 Cottagewood Road", mi: 0, note: "City Hall is the civic reference point" },
      { label: "Minnetonka Boulevard or the Highway 7 side of the lake", mi: 5, note: "East toward Saint Louis Park" },
      { label: "Excelsior Boulevard", mi: 11 },
      { label: "6200 Excelsior Blvd, Suite 201, Saint Louis Park", mi: 12, note: "The office, on the second floor" },
    ],
    legs: ["Off Cottagewood or Minnetonka Boulevard", "East toward the boulevard", "Into the clinic lot"],
  },
  sections: [
    {
      eyebrow: "Cottagewood, Carson’s Bay, or the Main Beach",
      title: "Say which Deephaven day actually shaped the visit",
      paragraphs: [
        "A week that starts at the Cottagewood General Store, at 20280 Cottagewood Road, is a short walk from City Hall and from Cottagewood Children’s Park, a 0.75-acre playground the city places “right across the street from the Cottagewood General Store.”[^deephaven-attractions][^deephaven-parks] A week that starts with a trailer at Carson’s Bay, or with a midsummer closure at St. Louis Bay, is a different week.[^deephaven-marinas] We would rather hear the actual start than a smoothed “Deephaven lakeshore” label.",
        "Wikipedia traces the town name to a train depot near Hazen Burton’s 1890 house, and it records the Minnetonka Yacht Club as founded in Deephaven in 1882 and incorporated in 1889, with the racing scow Onawa later displayed in nearby Excelsior.[^deephaven-wiki] Those are history. They do not tell us whether you spent the month on a dock, in a desk chair, or on the Lake Minnetonka Regional Trail beside Burton Park. The exam follows the week you actually lived.",
      ],
    },
    {
      eyebrow: "Civic hours versus clinic hours",
      title: "City Hall’s summer Friday is not a clinic Friday",
      paragraphs: [
        "If you are used to the civic desk at 20225 Cottagewood Road closing at 11:30 a.m. on summer Fridays, do not assume the same cutoff here.[^deephaven-contact] Hours here are Monday and Thursday, half past eight until half past eleven in the morning and half past two until half past five in the afternoon; Tuesday and Friday, half past eight until half past eleven; Wednesday, ten until noon; Saturday only if we have booked it; Sunday the suite is closed. Call 952-920-7535 and choose a window that does not collide with a launch opening or with the Highway 7 eastbound pile-up.",
        "The official attractions page also points Deephaven residents to the Shorewood Community & Event Center at 5735 Country Club Road, next door in Shorewood.[^deephaven-attractions] If a class or a rental there is part of the week, say so. The event center is a Shorewood building. The exam is still in Saint Louis Park.",
      ],
    },
  ],
  process: {
    title: "Booking a first exam around a Deephaven launch or a Cottagewood morning",
    intro: "The steps stay short. Twelve miles is not a reason to hurry the exam, and it is not a reason to stretch it.",
    steps: [
      { title: "Name the bay or the desk, not only the city", body: "Say whether the loudest week was Cottagewood Road, Carson’s Bay, St. Louis Bay, the Main Beach, or a Minneapolis workday that starts from one of those. The city’s own pages already treat those as separate places." },
      { title: "A hands-on exam before a plan", body: "Dr. Levitt looks at how you actually move after that week — a trailer hitch, a fishing pier, a platform-tennis hour, or a long sit — and then chooses what can be treated in this visit. Imaging is ordered when it would change that choice, not as a souvenir of the lake." },
      { title: "Two or three things that fit a Deephaven calendar", body: "You go home with a next step that can survive a marina morning or a civic Friday, not a long list written for a generic suburb. If a midsummer launch closure or a guarded beach afternoon is on the calendar, the homework has to live around it." },
      { title: "A scheduled return, not a standing drop-in", body: "The suite is twelve miles from mid-town, on a weekday clock. We pick the next window before you leave so the trip is not improvised against Friday traffic on the boulevard." },
    ],
  },
  comparison: {
    title: "When a trip in from Deephaven is a fair first exam",
    intro: "Four official facts, and how this suite treats each one.",
    columns: ["Official Deephaven detail", "How this suite uses it"],
    rows: [
      ["City Hall at 20225 Cottagewood Road, with posted summer hours", "Those hours belong to the civic desk. We book against this clinic’s own weekday windows."],
      ["Six official beaches and two marinas, about 312 boats", "We ask which launch or beach actually filled the month, including the June 1–August 15 St. Louis Bay closure."],
      ["Cottagewood General Store since 1895, across from the Children’s Park", "A landmark, not a treatment room. Mention it if that block is part of the week."],
      ["The city’s “20 miles west of Minneapolis” yardstick", "The drive to this suite is about twelve miles. We time the visit for that trip, not for a downtown mileage claim."],
    ],
  },
  whoFor: {
    title: "Deephaven weeks this suite can already take a history on",
    fitsTitle: "Come in when",
    fits: [
      "You live in Deephaven and the week actually splits between a Cottagewood desk or school run and a bay, beach, or trail.",
      "A launch, a fishing pier, or a platform-tennis hour keeps reproducing the same complaint, and you want that named in the exam.",
      "You can place the twelve-mile drive on a weekday morning, or on a Monday or Thursday after lunch.",
    ],
    notFitsTitle: "Start with another clinic or urgent care when",
    notFits: [
      "The story includes a sudden change in strength or feeling, unexplained weight loss, or fever with night pain — those need medical triage first.",
      "You were hoping for a same-day drop-in after a Friday civic errand. The suite is appointment-based, and Friday is a morning clinic only.",
      "You need a lakeshore treatment room. Care is delivered in Saint Louis Park, not at a beach or marina.",
    ],
  },
  provider: {
    title: "The physician after the Cottagewood drive",
    body: "Care is with Dr. Alan Levitt, in practice since 1987 and in this Saint Louis Park suite since 1999. A Deephaven week that started at a marina, on Cottagewood Road, or in a long sit before the twelve-mile drive is the week he will examine — not a generic lakeshore template.",
  },
  faqs: {
    title: "Questions we hear from people driving in from Deephaven",
    items: [
      {
        q: "Is the clinic in Deephaven?",
        a: "No. The office is at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, about twelve miles from mid-town Deephaven. City Hall at 20225 Cottagewood Road is the civic reference point, not a second clinic.",
      },
      {
        q: "The city’s website says Deephaven is 20 miles west of Minneapolis. Why do you say twelve?",
        a: "The homepage uses “approximately 20 miles west of Minneapolis” as a downtown yardstick. This suite is in Saint Louis Park, on the way, about twelve miles from mid-town. We time the visit for the trip you actually drive.",
      },
      {
        q: "Can I come in after a morning at Carson’s Bay or the Main Beach?",
        a: "Often, if we have already booked the window. Tell us whether it is a launch morning or a beach morning, because those are different loads. We will not pretend a midsummer St. Louis Bay closure is the same as a year-round Carson’s Bay launch.",
      },
      {
        q: "Do you take the same Friday hours as City Hall in summer?",
        a: "No. City Hall’s posted summer Friday runs from 8:00 until 11:30 in the morning. The clinic’s Friday runs from 8:30 until 11:30 in the morning, and Monday and Thursday also have afternoon hours. Call 952-920-7535 to pick a window that is actually open.",
      },
      {
        q: "Is the Cottagewood General Store affiliated with the clinic?",
        a: "No. It is a Deephaven landmark at 20280 Cottagewood Road, open since 1895 and run by a community foundation. We mention it because the city does. The exam is still in this suite.",
      },
    ],
  },
  related: {
    title: "Pages Deephaven readers usually want next",
    links: [
      { href: "/custom-foot-orthotics", label: "Custom foot orthotics", note: "If a trail, a pier, or a launch stride is clearly coming from the feet" },
      { href: "/therapeutic-exercise", label: "Therapeutic exercise", note: "Movements that can still be done after a marina morning" },
      { href: "/back-pain-treatments", label: "Back-pain care", note: "A longer page if the low back ran the month" },
      { href: "/new-patient-center", label: "New patient center", note: "What to bring on the twelve-mile drive" },
      { href: "/areas-we-serve/shorewood", label: "Shorewood", note: "Next along the south side of the lake, where the event center sits" },
      { href: "/areas-we-serve/excelsior", label: "Excelsior", note: "A kept neighbor on the same shoreline" },
    ],
  },
  sources: [
    SRC.deephavenHome,
    SRC.deephavenHistory,
    SRC.deephavenContact,
    SRC.deephavenMarinas,
    SRC.deephavenParks,
    SRC.deephavenBeaches,
    SRC.deephavenAttractions,
    SRC.deephavenWiki,
  ],
  cta: {
    title: "Plan the twelve-mile drive from Cottagewood Road",
    body: "Telephone 952-920-7535 to come in from Deephaven. If Cottagewood Road, Carson’s Bay, St. Louis Bay, or the Main Beach actually ran the month, say which one, and we will hold a slot that is clear of a launch opening and of the eastbound run on Highway 7.",
  },
};
