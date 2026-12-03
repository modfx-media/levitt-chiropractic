import type { PseoHub } from "../types";
import { SRC } from "../sources";

export const northSaintPaul: PseoHub = {
  slug: "north-saint-paul",
  heroSubtitle:
    "North St. Paul is a first-ring Ramsey County city of 3.1 square miles, with a six-block Main Street, City Hall at 2400 Margaret Street, and two recreational lakes the parks page names as Casey Lake and Silver Lake. From mid-town it is about fourteen miles to 6200 Excelsior Blvd, Suite 201, Saint Louis Park. That east-metro drive is a booked slot, not a drop-in after a Margaret Street errand.",
  keyFacts: [
    { label: "Trip from mid-town", value: "About 14 miles, typically west from Margaret Street toward the mid-metro", sourceId: "nsp-wiki" },
    { label: "Official size", value: "3.1 square miles, with a six-block Main Street", sourceId: "nsp-about" },
    { label: "City Hall", value: "2400 Margaret Street", sourceId: "nsp-home" },
    { label: "Parks and lakes", value: "14 parks, three nature preserves, Casey Lake and Silver Lake", sourceId: "nsp-parks" },
  ],
  intro: {
    eyebrow: "North St. Paul, on a six-block Main Street",
    title: "A 3.1-square-mile city that still calls itself an extraordinary small town inside a larger one",
    paragraphs: [
      "The City of North St. Paul’s about page opens with a precise civic map: “Nestled in just 3.1 square miles, North St. Paul boasts a cozy 6-block-long Main Street,” a “once-small industrial village” that is now a first-ring suburb.[^nsp-about] The official parks page repeats that 3.1-square-mile figure and adds the park count: 14 parks, three nature preserves, the Gateway State Trail, and “two recreational lakes—Casey Lake and Silver Lake.”[^nsp-parks] Wikipedia’s 2020 census count is 12,364, with Gazetteer figures of 2.86 square miles of land and 0.16 of water, in Ramsey County, incorporated in 1887.[^nsp-wiki] The official 3.1 and the census land figure are not a problem to argue about in this room. They are a reminder that this is a small, tightly drawn city, and that a Main Street week is not a lake week.",
      "City Hall is posted at 2400 Margaret Street, North St. Paul, MN 55109, telephone 651-747-2400, with civic hours Monday through Friday, 8:00 a.m. to 4:30 p.m.[^nsp-home] Those are the city’s hours, not the clinic’s. A weekday morning at 2400 Margaret Street does not automatically create a same-day afternoon slot at 6200 Excelsior Blvd, Suite 201, Saint Louis Park.",
      "The official “Who We Are” page treats “Extraordinary” as more than a slogan, and it is proud of “being home to the world's largest snowman statue.”[^nsp-who] The same page says the city has given “over 135 years of service to our residents.”[^nsp-who] Those are civic facts. The statue is a landmark, not a second waiting room. If a week actually ran past that corner, or down the six-block Main Street, say so.",
      "From mid-town the drive into this suite is about fourteen miles, typically west from Margaret Street toward the mid-metro and then onto Excelsior Boulevard. Maplewood and Saint Paul are already in the kept set and sit immediately west and southwest.[^nsp-wiki] If the week regularly crosses one of those lines, name which one. The exam is still in Saint Louis Park.",
    ],
  },
  atAGlance: {
    title: "North St. Paul markers the city already puts on its own pages",
    items: [
      { label: "City Hall", value: "2400 Margaret Street; civic desk Monday–Friday 8:00 a.m.–4:30 p.m.", sourceId: "nsp-home" },
      { label: "Main Street and size", value: "A six-block Main Street inside 3.1 square miles", sourceId: "nsp-about" },
      { label: "Lakes and parks", value: "Casey Lake and Silver Lake, 14 parks, three nature preserves, and the Gateway State Trail", sourceId: "nsp-parks" },
    ],
  },
  figure: {
    src: "/images/adjustment-1.jpg",
    alt: "Chiropractic assessment in the treatment room",
    caption: "The work you leave with is chosen for the North St. Paul day that actually ran — Margaret Street, the six-block Main Street, Casey Lake, or Silver Lake — not for a blended east-metro average.",
    width: 768,
    height: 512,
  },
  localFacts: {
    title: "A 3.1-square-mile city with two lakes and a six-block Main Street",
    intro: "Drawn from official North St. Paul pages confirmed at HTTP 200 on December 2, 2026. They describe the map. They do not replace the exam.",
    cards: [
      {
        title: "Casey Lake and Silver Lake are named parks, not one “east side” shoreline",
        body: "The official parks page is explicit: despite the city’s modest 3.1 square miles, it has 14 parks, three nature preserves, the Gateway State Trail, and two recreational lakes, Casey Lake and Silver Lake, plus places it names as the McKnight Field Complex and Veteran’s Park.[^nsp-parks] It also names the Southwood Nature Preserve and the Urban Ecology Center, developed with volunteers and the Ramsey-Washington Metro Watershed District.[^nsp-parks] A Casey Lake week is not a Silver Lake week, and neither is a Main Street desk day. Name the lake or the street.",
        sourceId: "nsp-parks",
      },
      {
        title: "The official history starts at Silver Lake in 1872, and the city in 1887",
        body: "The history page presents Henry A. Castle as the central founder figure, and it says his “journey began in 1872 when he purchased land near Silver Lake,” laying groundwork for the later city.[^nsp-history] The parks page, separately, dates the city’s founding to 1887 by Henry Castle and says open space was set aside from the start.[^nsp-parks] Wikipedia also lists 1887 as the incorporation year.[^nsp-wiki] If a Silver Lake week is actually a history you still live, say so. The founder story is not a treatment plan.",
        sourceId: "nsp-history",
      },
      {
        title: "The civic desk on Margaret Street closes at 4:30; this suite does not copy that clock",
        body: "The city’s own contact block posts Monday through Friday, 8:00 a.m. to 4:30 p.m., at 2400 Margaret Street, telephone 651-747-2400.[^nsp-home] The clinic is 952-920-7535, with Monday and Thursday afternoon windows and a morning-only Friday. A cancelled civic appointment does not move those hours.",
        sourceId: "nsp-home",
      },
    ],
  },
  diagram: {
    title: "Fourteen miles from Margaret Street",
    caption: "Rough mileage from mid-town near 2400 Margaret Street. A planning sketch, not a live feed.",
    stops: [
      { label: "Mid-town North St. Paul, near 2400 Margaret Street", mi: 0, note: "City Hall sits on this street" },
      { label: "West toward the mid-metro, often by way of Maplewood or Saint Paul", mi: 6, note: "Kept neighbors already in the kit" },
      { label: "Excelsior Boulevard", mi: 13 },
      { label: "6200 Excelsior Blvd, Suite 201, Saint Louis Park", mi: 14, note: "The office itself" },
    ],
    legs: ["Off Margaret Street or Main Street", "West toward the mid-metro", "Into the clinic parking area"],
  },
  sections: [
    {
      eyebrow: "Main Street, Margaret Street, or a named lake",
      title: "A six-block downtown and two official lakes are not one “east metro” week",
      paragraphs: [
        "A morning that actually starts on the six-block Main Street is a short, walkable, stop-and-start morning.[^nsp-about] A morning that actually starts at 2400 Margaret Street is a civic-desk morning.[^nsp-home] A morning that actually starts at Casey Lake or Silver Lake, or on the Gateway State Trail, is a park morning.[^nsp-parks] We would rather write one of those on the first chart than invent an average.",
        "The “Who We Are” page also points to the world’s largest snowman statue as a civic landmark.[^nsp-who] Mention it if that corner is part of the week. It does not create a walk-in slot here.",
      ],
    },
    {
      eyebrow: "City hours versus the clinic number",
      title: "A Margaret Street civic number is not the clinic number",
      paragraphs: [
        "City Hall publishes 651-747-2400 and a weekday desk of 8:00 a.m. to 4:30 p.m.[^nsp-home] This clinic is 952-920-7535. The weekday clock in this suite is Mon/Thu 8:30–11:30 a.m. plus 2:30–5:30 p.m., Tue/Fri 8:30–11:30 a.m. only, Wed 10:00 a.m.–12:00 p.m., Saturday if we have reserved it, and Sunday off. A class at a park, or a morning on Main Street, does not move those windows.",
        "Because the usual approach is a westbound mid-metro drive, late afternoon is often the harder arrival. A Tuesday or Friday morning, or a mid-week late morning, is usually kinder to those fourteen miles.",
      ],
    },
  ],
  process: {
    title: "Placing a North St. Paul visit so the east-metro drive is honest",
    intro: "Fourteen miles from Margaret Street is a reason to be exact about the clock, not a reason to rush past the exam.",
    steps: [
      { title: "Start with the street or the lake, not the city label", body: "Main Street, Margaret Street, Casey Lake, Silver Lake, the Gateway State Trail, or a crossing into Maplewood or Saint Paul are already separate in the city’s own materials. Bring the one that actually ran your month." },
      { title: "The exam before any tool", body: "Dr. Levitt reviews the week you described — a six-block walk, a civic desk, or a lake-side park — and then chooses what can be treated in this visit. A tool comes after that decision, not before." },
      { title: "A short plan that survives a 3.1-square-mile calendar", body: "You go home with two or three steps that can be done in a North St. Paul week, including the weeks you stay on Main Street or at the lakes. If a park event is on the calendar, the plan has to live around it." },
      { title: "The next window is booked before you drive east again", body: "The return uses the same fourteen miles. We pick it now so you are not bargaining with late-day mid-metro traffic from the parking lot." },
    ],
  },
  comparison: {
    title: "Does a first exam from North St. Paul make sense as a weekday trip?",
    intro: "Four official facts, kept distinct so the map is not flattened.",
    columns: ["What North St. Paul publishes", "How we use it in the exam"],
    rows: [
      ["City Hall at 2400 Margaret Street, weekday civic hours 8:00–4:30", "Civic hours. Care is in Saint Louis Park, about fourteen miles west."],
      ["3.1 square miles and a six-block Main Street", "A short, walkable downtown week, if that is actually the week you lived."],
      ["Casey Lake, Silver Lake, 14 parks, and the Gateway State Trail", "Named places. We ask which lake, trail, or park actually filled the month."],
      ["The world’s largest snowman statue, on the official Who We Are page", "A landmark, not a treatment room. Mention it if that corner ran the week."],
    ],
  },
  whoFor: {
    title: "North St. Paul weeks we already hear in this suite",
    fitsTitle: "This page is for you if",
    fits: [
      "You live in North St. Paul and the week actually runs on Margaret Street, the six-block Main Street, Casey Lake, Silver Lake, or the Gateway State Trail.",
      "A regular crossing into Maplewood or Saint Paul is part of the same complaint.",
      "You can put the fourteen-mile drive on a weekday morning, or on a Monday or Thursday after 2:30 p.m.",
    ],
    notFitsTitle: "Choose another starting point if",
    notFits: [
      "The story includes warning signs that need medical care first — fever with spinal pain, progressive weakness, or a sudden change in sensation or strength.",
      "You were hoping to walk in from a Margaret Street errand the same morning. Visits here are scheduled.",
      "You need care delivered in the east metro. This suite is in Saint Louis Park.",
    ],
  },
  provider: {
    title: "The same doctor after you leave Margaret Street",
    body: "You see Dr. Alan Levitt. He began practice in 1987 and has held this Saint Louis Park office since 1999. A Main Street walk, a Margaret Street desk, or a Casey Lake or Silver Lake start is the history he wants, not a generic east-metro sketch.",
  },
  faqs: {
    title: "Questions North St. Paul drivers ask before they leave Margaret Street",
    items: [
      {
        q: "Is the clinic on Main Street in North St. Paul?",
        a: "No. The six-block Main Street is the civic downtown, not the office. The suite is at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, about fourteen miles from mid-town, typically west from Margaret Street.",
      },
      {
        q: "Can I be seen at City Hall or at one of the parks?",
        a: "No. City Hall at 2400 Margaret Street is a civic desk, and Casey Lake and Silver Lake are city parks. The exam is in Saint Louis Park.",
      },
      {
        q: "Does it matter whether I start at Casey Lake or Silver Lake?",
        a: "Yes, if that is the week you actually live. The official parks page treats them as two recreational lakes inside the same 3.1 square miles, alongside 14 parks and the Gateway State Trail. A Casey Lake start is not interchangeable with a Main Street morning.",
      },
      {
        q: "Do you take the same weekday hours as City Hall?",
        a: "No. The civic desk is Monday through Friday, 8:00 a.m. to 4:30 p.m. The clinic’s Friday is a morning only, and Monday and Thursday also have afternoon windows. Call 952-920-7535.",
      },
      {
        q: "The snowman statue — is that relevant?",
        a: "Only if that corner is part of the week. The official Who We Are page names the world’s largest snowman statue as a civic landmark. We mention it because the city does. The exam is still in this suite.",
      },
    ],
  },
  related: {
    title: "Other pages North St. Paul readers usually open next",
    links: [
      { href: "/back-pain-treatments", label: "Back-pain care", note: "If a mid-metro sit or a Main Street day ran the month" },
      { href: "/therapeutic-exercise", label: "Therapeutic exercise", note: "Movements that still fit a Casey Lake or Silver Lake week" },
      { href: "/custom-foot-orthotics", label: "Custom foot orthotics", note: "If a Gateway State Trail walk is clearly coming from the feet" },
      { href: "/new-patient-center", label: "New patient center", note: "What to bring on the drive from Margaret Street" },
      { href: "/areas-we-serve/maplewood", label: "Maplewood", note: "The kept city immediately west" },
      { href: "/areas-we-serve/saint-paul", label: "Saint Paul", note: "The kept city immediately southwest" },
    ],
  },
  sources: [
    SRC.nspHome,
    SRC.nspAbout,
    SRC.nspWho,
    SRC.nspHistory,
    SRC.nspParks,
    SRC.nspWiki,
  ],
  cta: {
    title: "Arrange the drive from 2400 Margaret Street",
    body: "Telephone 952-920-7535 to come in from North St. Paul. If Margaret Street, Main Street, Casey Lake, or Silver Lake actually ran the month, tell us which, and we will hold a slot that is clear of late mid-metro traffic.",
  },
};
