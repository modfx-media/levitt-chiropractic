import type { PseoHub } from "../types";
import { SRC } from "../sources";

export const northOaks: PseoHub = {
  slug: "north-oaks",
  heroSubtitle:
    "North Oaks is the Ramsey County city where every residential road is private, the homeowners’ association owns the parks and trails, with City Hall at 100 Village Center Drive, Suite 230. Our suite at 6200 Excelsior Blvd, Suite 201, Saint Louis Park is about fourteen miles away, and care happens at our office, not at your home.",
  keyFacts: [
    { label: "City Hall", value: "100 Village Center Drive, Suite 230, 651-792-7750", sourceId: "north-oaks-hall" },
    { label: "Roads", value: "All residential roads are private, for residents and their guests", sourceId: "north-oaks-about" },
    { label: "Parks and trails", value: "Owned by the North Oaks Home Owners’ Association", sourceId: "north-oaks-nohoa" },
    { label: "Residents", value: "5,272 at the 2020 census", sourceId: "north-oaks-wiki" },
  ],
  intro: {
    eyebrow: "North Oaks, Ramsey County",
    title: "A city that owns no property, on roads its residents own",
    paragraphs: [
      "The city’s About page explains the arrangement in two sentences. Because each resident’s property extends halfway across the road, every residential road is private and for the use of North Oaks residents and their guests only; the city owns no property.[^north-oaks-about] The North Oaks Home Owners’ Association owns the park and recreation areas and the trails throughout the city.[^north-oaks-about] The About page gives the population as approximately 5,500, while the association page cites 5,272 as of April 2020.[^north-oaks-nohoa]",
      "Wikipedia describes North Oaks as an exurban city about 10 miles north of Saint Paul, in Ramsey County, with ZIP codes 55126 and 55127 and 5,272 residents in 2020.[^north-oaks-wiki] It says the city was formerly a gated community and now posts private access signage, and that the association maintains the roads, plowing, parks, facilities and recreation trails.[^north-oaks-wiki] Each homeowner’s lot extends halfway into the street, and a city government with a mayor and council handles basic services such as fire, police, planning and licensing.[^north-oaks-wiki]",
      "City Hall is at 100 Village Center Drive, Suite 230, North Oaks, MN 55127, telephone 651-792-7750, open Monday through Thursday from 9 a.m. to 4 p.m. and Friday from 9 a.m. to noon.[^north-oaks-hall] That is the civic desk, separate from the association. It is also separate from us. The clinic’s hours are listed below.",
      "Our suite is at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, which is about fourteen miles from Village Center Drive. Because the roads in your neighborhood are private and we treat at the office, you come to us by appointment.",
    ],
  },
  atAGlance: {
    title: "North Oaks in the city’s own words",
    items: [
      { label: "City Hall hours", value: "Mon–Thu 9–4; Fri 9–noon", sourceId: "north-oaks-hall" },
      { label: "Who owns the roads", value: "The residents, with the association handling services and repairs", sourceId: "north-oaks-nohoa" },
      { label: "Pleasant Lake", value: "The lake the area is structured around, per Wikipedia", sourceId: "north-oaks-wiki" },
    ],
  },
  figure: {
    src: "/images/chronic-lower-back-pain.jpg",
    alt: "Chiropractic assessment of a patient with chronic lower back pain",
    caption: "Trails, snow removal and a desk each load the back differently. We ask what a typical North Oaks week contains.",
    width: 768,
    height: 512,
  },
  localFacts: {
    title: "Three North Oaks details that shape the first visit",
    intro: "Drawn from the city’s pages and Wikipedia, all of which returned HTTP 200 on December 2, 2026.",
    cards: [
      {
        title: "The association, not City Hall, owns the trails",
        body: "The association page says the North Oaks Home Owners’ Association manages all road services and repairs and owns and manages the park and recreation areas and trails.[^north-oaks-nohoa] City Hall handles the civic side. If you walk those trails daily, say how far and on what surface; the paperwork is someone else’s.",
        sourceId: "north-oaks-nohoa",
      },
      {
        title: "The land began as James J. Hill’s farm",
        body: "Wikipedia says Saint Paul magnate James J. Hill bought the land in 1883 and expanded it to a 5,000-acre breeding and hobby farm, that his son Louis owned North Oaks Farm until 1948, and that Louis’s children then developed it as a model residential community.[^north-oaks-wiki] The Blacksmith Shop and Machine Shop and the Dairy Building are listed on the National Register of Historic Places.[^north-oaks-wiki] It is a history of land, not of treatment.",
        sourceId: "north-oaks-wiki",
      },
      {
        title: "Pleasant Lake structures the city",
        body: "The same article says the area is structured around Pleasant Lake, which began as a water source for the Saint Paul municipal water system.[^north-oaks-wiki] If your week runs around a shoreline, a dock or a winter walk on that lake, we want the specifics.",
        sourceId: "north-oaks-wiki",
      },
    ],
  },
  diagram: {
    title: "Fourteen miles west and south",
    caption: "A rough sketch from Village Center Drive.",
    stops: [
      { label: "100 Village Center Drive, North Oaks", mi: 0, note: "City Hall, Suite 230" },
      { label: "Leaving the private roads for the public network", mi: 3, note: "Where the neighborhood ends" },
      { label: "Inner-ring suburbs", mi: 9 },
      { label: "6200 Excelsior Blvd, Suite 201, Saint Louis Park", mi: 14, note: "Our office" },
    ],
    legs: ["Out of the neighborhood", "Onto the public roads", "Into the suite’s parking"],
  },
  sections: [
    {
      eyebrow: "Roads you own",
      title: "What private roads mean for a week",
      paragraphs: [
        "Because each resident’s property extends halfway across the road, the road edge in front of a house is part of the lot.[^north-oaks-about] Whether you shovel, rake or haul at that edge, tell us how often and for how long.",
        "The association manages road services and repairs.[^north-oaks-nohoa] Yard and driveway work is a separate question, and we ask about it directly.",
      ],
    },
    {
      eyebrow: "Our hours, our desk",
      title: "How our days compare",
      paragraphs: [
        "We are open Monday and Thursday mornings and afternoons, Tuesday and Friday mornings, and Wednesday from ten until noon. Saturday visits are arranged ahead, and Sunday is closed. For a time, call 952-920-7535.",
        "North Oaks City Hall closes at noon on Fridays, and our Friday morning clinic ends at 11:30, half an hour before.[^north-oaks-hall] Anything you want to do at City Hall can come before or after your visit.",
      ],
    },
  ],
  process: {
    title: "From a private road to Suite 201",
    intro: "A simple sequence.",
    steps: [
      { title: "You tell us what the property asks of you", body: "Driveway, trails, dock or desk. We write down the tasks that repeat." },
      { title: "A hands-on exam", body: "Dr. Levitt checks motion, posture and tenderness before choosing tools." },
      { title: "A plan for a large lot", body: "Short instructions that fit a household with a lot of outdoor work." },
      { title: "The next visit, set before you go", body: "Fourteen miles is easier when the return is on the calendar." },
    ],
  },
  comparison: {
    title: "City facts and how they reach the exam",
    intro: "Four pairs, each from an official page or Wikipedia.",
    columns: ["What the source says", "How we use it"],
    rows: [
      ["All residential roads are private", "No house calls. You come to the office."],
      ["The association owns the parks and trails", "We ask which trails, how often and how far."],
      ["City Hall hours Mon–Thu 9–4, Fri 9–noon", "Civic desk only. Clinic hours are separate."],
      ["Approximately 5,500 residents per the About page", "We use the number only to tell the civic desk from the clinic."],
    ],
  },
  whoFor: {
    title: "North Oaks readers we hear from",
    fitsTitle: "A good fit when",
    fits: [
      "You live in North Oaks and your week involves a long driveway, trails, a lake or a desk.",
      "You can plan a fourteen-mile drive for a weekday morning, or a Monday or Thursday afternoon.",
      "You want one clinician to follow your history over time.",
    ],
    notFitsTitle: "Start elsewhere if",
    notFits: [
      "You have a fever with back pain, progressive weakness or a sudden change in sensation. Medical care comes first.",
      "You want treatment at home. Care is in the Saint Louis Park suite only.",
      "You expect a walk-in. Visits are by appointment.",
    ],
  },
  provider: {
    title: "One doctor, in Saint Louis Park",
    body: "Dr. Alan Levitt has been in practice since 1987 and at Suite 201 since 1999. He listens for the work you do on your own land, because that is where most of a North Oaks week goes.",
  },
  faqs: {
    title: "Questions from North Oaks",
    items: [
      {
        q: "Do you come to North Oaks?",
        a: "No. The roads are private and our treatment room is at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, about fourteen miles away.",
      },
      {
        q: "Is the homeowners’ association involved in my care?",
        a: "No. The association manages roads, parks and trails. Your care is between you and the clinic.",
      },
      {
        q: "Does it matter that I walk the trails?",
        a: "Yes, if you walk them often. Distance, surface, footwear and how you feel the next morning all go into the notes.",
      },
      {
        q: "What days are open?",
        a: "Mondays and Thursdays, morning and afternoon; Tuesdays and Fridays, mornings; Wednesday, ten to noon; Saturday by appointment; closed Sunday. Call 952-920-7535.",
      },
      {
        q: "Is North Oaks City Hall the place to ask about the clinic?",
        a: "No. City Hall handles civic services at 100 Village Center Drive. We list its number only so you can tell the two offices apart.",
      },
    ],
  },
  related: {
    title: "Pages North Oaks readers open next",
    links: [
      { href: "/back-pain-treatments", label: "Back pain care", note: "For property work and long drives" },
      { href: "/neck-pain", label: "Neck pain care", note: "If the desk or the car is the cause" },
      { href: "/therapeutic-exercise", label: "Therapeutic exercise", note: "Movements for an outdoor-heavy week" },
      { href: "/new-patient-center", label: "New patient center", note: "What to bring to a first visit" },
      { href: "/areas-we-serve/shoreview", label: "Shoreview", note: "A neighboring city we serve" },
      { href: "/areas-we-serve/vadnais-heights", label: "Vadnais Heights", note: "Another nearby city we serve" },
    ],
  },
  sources: [
    SRC.northOaksHall,
    SRC.northOaksAbout,
    SRC.northOaksNohoa,
    SRC.northOaksWiki,
  ],
  cta: {
    title: "Schedule the drive from Village Center Drive",
    body: "Call 952-920-7535 and tell us what the property, the trails or the lake asks of you each week. We will find a slot that works.",
  },
};
