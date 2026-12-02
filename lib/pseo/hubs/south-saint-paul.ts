import type { PseoHub } from "../types";
import { SRC } from "../sources";

export const southSaintPaul: PseoHub = {
  slug: "south-saint-paul",
  heroSubtitle:
    "South St. Paul sits on the Mississippi, immediately south of Saint Paul and east of West St. Paul, a Dakota County city the official about page still introduces as a former stockyards and meatpacking town. From mid-town it is about fourteen miles to 6200 Excelsior Blvd, Suite 201, Saint Louis Park. Those fourteen miles are a booked appointment, not a stop you improvise after a walk at Kaposia Landing or an errand at 125 Third Avenue North.",
  keyFacts: [
    { label: "Trip from mid-town", value: "About 14 miles, typically via Highway 62 or across from the Concord Street side", sourceId: "ssp-wiki" },
    { label: "City’s 2025 estimate", value: "20,532 residents, posted on the official about page", sourceId: "ssp-about" },
    { label: "City Hall", value: "125 Third Avenue North", sourceId: "ssp-contact" },
    { label: "Kaposia Landing", value: "An 87-acre riverfront park opened in 2008", sourceId: "ssp-kaposia" },
  ],
  intro: {
    eyebrow: "South St. Paul, on the river and east of West St. Paul",
    title: "A river city whose own count and the 2020 census do not say the same thing",
    paragraphs: [
      "The City of South St. Paul’s about page places the town “along the Mississippi River,” “just south of Saint Paul,” and still opens with the stockyards and meatpacking industry that once defined it.[^ssp-about] The same page’s “at a glance” box posts a 2025 population estimate of 20,532 residents, a founding year of 1887, and 8,425 households drawn from 2020–2024 census data.[^ssp-about] Wikipedia’s 2020 census count is 20,759, and its Gazetteer figures are 5.63 square miles of land plus 0.45 square miles of water, in Dakota County, incorporated March 2, 1887.[^ssp-wiki] Those two official numbers are close. They are not identical. Say which South St. Paul week you actually lived, not a blended “south metro” average.",
      "The same official about page is specific about the outdoors: “Explore Kaposia Landing, walk along the Mississippi River Greenway, or spend time in one of the City's many parks.”[^ssp-about] It also records that the city was recognized as an All-America City in 1990.[^ssp-about] A morning at the landing is a different load from a weekday at City Hall. We want that difference on the opening chart.",
      "City Hall is listed at 125 Third Avenue North, South St. Paul, MN 55075, telephone 651-554-3200, fax 651-554-3201.[^ssp-contact] The hours page posts regular public hours of Monday through Friday, 8:00 a.m. to 4:30 p.m., and Saturday and Sunday closed.[^ssp-hours] Those are civic windows, not clinic hours. A Friday at 125 Third Avenue North does not automatically create a Friday afternoon slot at 6200 Excelsior Blvd, Suite 201, Saint Louis Park.",
      "From mid-town the drive into this suite is about fourteen miles, typically by Highway 62 or by coming off the Concord Street / Highway 156 side of the river. Wikipedia places the city immediately south and southeast of Saint Paul and east of West St. Paul.[^ssp-wiki] West St. Paul is already in the kept set. If the week regularly crosses that line, say so. The exam is still in Saint Louis Park.",
    ],
  },
  atAGlance: {
    title: "South St. Paul facts from the city’s own pages",
    items: [
      { label: "City Hall clock", value: "125 Third Avenue North; posted regular hours Monday–Friday 8:00 a.m.–4:30 p.m., weekend closed", sourceId: "ssp-hours" },
      { label: "Kaposia Landing", value: "87 acres on the Mississippi, opened 2008 on the former Port Crosby landfill, park hours 8 a.m.–10 p.m.", sourceId: "ssp-kaposia" },
      { label: "2025 estimate vs 2020 census", value: "20,532 on the city’s about page; 20,759 in the 2020 census", sourceId: "ssp-about" },
    ],
  },
  figure: {
    src: "/images/pain-relief.jpg",
    alt: "Hands-on assessment in the treatment room",
    caption: "The work you leave with is picked for the South St. Paul day that actually ran — Kaposia Landing, Grandview’s bluff, the DNR launch, or 125 Third Avenue North — not for a blended river-city average.",
    width: 768,
    height: 512,
  },
  localFacts: {
    title: "Official South St. Paul details that belong in the history",
    intro: "Cited from city pages that answered HTTP 200 on December 2, 2026. Civic facts only. They set the week; they do not set the diagnosis.",
    cards: [
      {
        title: "Kaposia Landing is an 87-acre river park, not a second clinic",
        body: "The official Kaposia Landing page describes an 87-acre park on the Mississippi, opened in 2008 after the former Port Crosby demolition landfill was turned into a public recreation area.[^ssp-kaposia] It has nearly two miles of paved trails, river overlooks, athletic fields added in 2017, and a 6.3-acre off-leash dog area that requires a permit.[^ssp-kaposia] Drivers enter from Concord Street (Highway 156) and Bryant Avenue; pedestrians and cyclists can use the bridge from Simon’s Ravine Trailhead at 1308 North Concord Street.[^ssp-kaposia] Posted park hours are 8 a.m. to 10 p.m.[^ssp-kaposia] If a trail loop, a field, or that Concord Street entrance actually filled the month, name it.",
        sourceId: "ssp-kaposia",
      },
      {
        title: "The DNR launch and Grandview’s bluff are not the same river hour",
        body: "The official DNR Boat Launch page describes a Level 1 water-access site on the Mississippi, managed by the Minnesota Department of Natural Resources, with two concrete ramps, an ADA-accessible onshore fishing platform, and about 15 acres including trailer parking.[^ssp-launch] Grandview Park is a 1.2-acre bluff-top park “overlooking the Mississippi National River and Recreation Area,” a place the city says you may watch barges or eagles, with a playground and picnic space.[^ssp-grandview] A ramp morning is not a bluff hour. Tell us which one ran the week.",
        sourceId: "ssp-launch",
      },
      {
        title: "City Hall’s posted weekday clock is not the clinic clock",
        body: "Regular hours at 125 Third Avenue North are Monday through Friday, 8:00 a.m. to 4:30 p.m., with Saturday and Sunday closed.[^ssp-hours] The clinic keeps a different weekday pattern, including Monday and Thursday afternoons and a morning-only Friday. Call 952-920-7535, not 651-554-3200, to pick a window that is actually open here.",
        sourceId: "ssp-hours",
      },
    ],
  },
  diagram: {
    title: "Fourteen miles from Third Avenue North or Concord Street",
    caption: "Rough mileage from mid-town near City Hall. A planning sketch, not a live traffic feed.",
    stops: [
      { label: "Mid-town South St. Paul, near 125 Third Avenue North", mi: 0, note: "City Hall is the civic reference point" },
      { label: "Highway 62 or the westbound crossing", mi: 6, note: "The usual way off the river side" },
      { label: "Excelsior Boulevard", mi: 13 },
      { label: "6200 Excelsior Blvd, Suite 201, Saint Louis Park", mi: 14, note: "The office, on the second floor" },
    ],
    legs: ["Off Third Avenue North or Concord Street", "West toward Saint Louis Park", "Into the clinic lot"],
  },
  sections: [
    {
      eyebrow: "The landing, the bluff, or the civic desk",
      title: "Say which South St. Paul day actually shaped the visit",
      paragraphs: [
        "A week that starts at Kaposia Landing, off Concord Street and Bryant Avenue, is a trail or field week.[^ssp-kaposia] A week that starts on Grandview’s 1.2-acre bluff is a standing-and-looking week.[^ssp-grandview] A week that starts at the DNR launch is a trailer-and-ramp week.[^ssp-launch] A week that starts at 125 Third Avenue North is a civic-desk week.[^ssp-contact] We would rather write one of those on the first chart than invent an average.",
        "The official parks list also names Fred Lawshe Park, Harmon Park, Jefferson Park, Kaposia Park, and Lorraine Park, among others.[^ssp-parks] If a neighborhood park, rather than the landing, is what actually set the tone, name that park.",
      ],
    },
    {
      eyebrow: "Civic hours versus clinic hours",
      title: "A posted Friday at City Hall is not a Friday afternoon here",
      paragraphs: [
        "If you are used to the civic desk at 125 Third Avenue North closing at 4:30 p.m. on weekdays, do not assume the same cutoff here.[^ssp-hours] Hours in this suite are Monday and Thursday, half past eight until half past eleven in the morning and half past two until half past five in the afternoon; Tuesday and Friday, half past eight until half past eleven; Wednesday, ten until noon; Saturday only if we have booked it; Sunday the suite is closed. Telephone 952-920-7535 and choose a window that does not collide with late traffic on Highway 62.",
        "Because the usual approach is a westbound crossing, late afternoon is often the harder arrival. A Tuesday or Friday morning, or a mid-week late morning, is usually kinder to those fourteen miles.",
      ],
    },
  ],
  process: {
    title: "Booking a first exam after a Kaposia Landing or Concord Street morning",
    intro: "The steps stay short. Fourteen miles is not a reason to hurry the exam, and it is not a reason to stretch it.",
    steps: [
      { title: "Name the river place or the desk, not only the city", body: "Kaposia Landing, Grandview’s bluff, the DNR launch, Concord Street, or 125 Third Avenue North are already separate on the city’s own pages. Bring the one that actually ran your month." },
      { title: "A hands-on exam before a plan", body: "Dr. Levitt looks at how you actually move after that week — a trail loop, a trailer hitch, a bluff stand, or a long sit — and then chooses what can be treated in this visit. Imaging is ordered when it would change that choice." },
      { title: "Two or three things that fit a South St. Paul calendar", body: "You go home with a next step that can survive a landing morning or a civic Friday, not a long list written for a generic suburb." },
      { title: "The return is booked before you recross the river", body: "The same fourteen miles have to work on the way back. We pick the next window now so you are not bargaining with westbound traffic from the lot." },
    ],
  },
  comparison: {
    title: "When a trip in from South St. Paul is a fair first exam",
    intro: "Four official facts, and how this suite treats each one.",
    columns: ["Official South St. Paul detail", "How this suite uses it"],
    rows: [
      ["City Hall at 125 Third Avenue North, posted weekday hours 8:00–4:30", "Those hours belong to the civic desk. We book against this clinic’s own weekday windows."],
      ["Kaposia Landing, 87 acres, opened 2008 on the former Port Crosby landfill", "A river-park week, if that is actually the place you walked or parked. Entered from Concord Street and Bryant Avenue."],
      ["DNR Boat Launch and Grandview Park, two official river sites", "A ramp morning is not a bluff hour. We ask which one filled the month."],
      ["City’s 2025 estimate of 20,532 versus the 2020 census count of 20,759", "A reminder to say which week you actually lived, not a reason to argue about the count."],
    ],
  },
  whoFor: {
    title: "South St. Paul weeks this suite already takes a history on",
    fitsTitle: "Come in when",
    fits: [
      "You live in South St. Paul and the week actually splits between a civic or workday desk and Kaposia Landing, Grandview, the launch, or Concord Street.",
      "A trail loop, a trailer hitch, or a river bluff keeps reproducing the same complaint, and you want that named in the exam.",
      "You can place the fourteen-mile drive on a weekday morning, or on a Monday or Thursday after lunch.",
    ],
    notFitsTitle: "Start with another clinic or urgent care when",
    notFits: [
      "The story includes a sudden change in strength or feeling, unexplained weight loss, or fever with night pain — those need medical triage first.",
      "You were hoping to walk in after a Friday civic errand. Visits here are scheduled, and Friday is a morning clinic only.",
      "You need a treatment room on the river. Care is delivered in Saint Louis Park.",
    ],
  },
  provider: {
    title: "The physician after the river crossing",
    body: "Care is with Dr. Alan Levitt, in practice since 1987 and in this Saint Louis Park suite since 1999. A South St. Paul week that started at Kaposia Landing, on Grandview’s bluff, or at 125 Third Avenue North is the week he will examine — not a generic south-metro template.",
  },
  faqs: {
    title: "Questions we hear from people driving in from South St. Paul",
    items: [
      {
        q: "Is the clinic in South St. Paul?",
        a: "No. The office is at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, about fourteen miles from mid-town. City Hall at 125 Third Avenue North is the civic reference point, not a second clinic.",
      },
      {
        q: "The city’s website says 20,532 residents. Wikipedia says 20,759. Which do you use?",
        a: "The official about page posts 20,532 as a 2025 estimate. Wikipedia reports the 2020 census as 20,759. Both are sourced. For the exam, the useful fact is which South St. Paul week you actually lived, not the closer of two counts.",
      },
      {
        q: "Can I come in after a morning at Kaposia Landing or the boat launch?",
        a: "Often, if we have already booked the window. Tell us whether it is a trail morning, a field morning, or a launch morning, because those are different loads. Park hours at the landing are 8 a.m. to 10 p.m.; they are not clinic hours.",
      },
      {
        q: "Do you keep the same hours as City Hall?",
        a: "No. City Hall’s posted regular hours are Monday through Friday, 8:00 a.m. to 4:30 p.m., weekend closed. The clinic’s Friday is a morning only, and Monday and Thursday also have afternoon windows. Call 952-920-7535 to pick a window that is actually open.",
      },
      {
        q: "I also spend time in West St. Paul. Does that change anything?",
        a: "Only if that crossing is part of the week we need to hear. Wikipedia places South St. Paul immediately east of West St. Paul, which is already in the kept set. The exam is still in Saint Louis Park.",
      },
    ],
  },
  related: {
    title: "Pages South St. Paul readers usually want next",
    links: [
      { href: "/back-pain-treatments", label: "Back-pain care", note: "If a Highway 62 sit or a landing walk ran the month" },
      { href: "/therapeutic-exercise", label: "Therapeutic exercise", note: "Movements that can still be done after a river-park morning" },
      { href: "/custom-foot-orthotics", label: "Custom foot orthotics", note: "If a trail at Kaposia or a bluff path is clearly coming from the feet" },
      { href: "/new-patient-center", label: "New patient center", note: "What to bring on the fourteen-mile drive" },
      { href: "/areas-we-serve/west-saint-paul", label: "West Saint Paul", note: "The kept city immediately west" },
      { href: "/areas-we-serve/saint-paul", label: "Saint Paul", note: "Immediately north, just across the city line the about page already names" },
    ],
  },
  sources: [
    SRC.sspHome,
    SRC.sspAbout,
    SRC.sspContact,
    SRC.sspHours,
    SRC.sspParks,
    SRC.sspKaposia,
    SRC.sspLaunch,
    SRC.sspGrandview,
    SRC.sspWiki,
  ],
  cta: {
    title: "Plan the fourteen-mile drive from the river side",
    body: "Telephone 952-920-7535 to come in from South St. Paul. If Kaposia Landing, Grandview, the DNR launch, Concord Street, or 125 Third Avenue North actually ran the month, say which one, and we will hold a slot that is clear of late westbound traffic.",
  },
};
