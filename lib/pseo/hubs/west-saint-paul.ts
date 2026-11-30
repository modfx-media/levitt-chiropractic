import type { PseoHub } from "../types";
import { SRC } from "../sources";

export const westSaintPaul: PseoHub = {
  slug: "west-saint-paul",
  heroSubtitle:
    "West St. Paul is an inner-ring Dakota County suburb just south of Saint Paul, organized around South Robert Street — a thoroughfare the city says carries about 20,000 cars a day — and around the Municipal Center at 1616 Humboldt Avenue. From mid-town it is about thirteen miles to 6200 Excelsior Blvd, Suite 201, Saint Louis Park. The thirteen miles are a morning we put on the calendar, not a gap between a Robert Street errand and a late river crossing.",
  keyFacts: [
    { label: "Trip from mid-town", value: "About 13 miles, usually via Robert Street, Highway 62, or U.S. 52", sourceId: "wsp-wiki" },
    { label: "2020 census", value: "20,615 people", sourceId: "wsp-wiki" },
    { label: "Municipal Center", value: "1616 Humboldt Avenue", sourceId: "wsp-about" },
    { label: "Usual roads", value: "South Robert Street, U.S. 52, Highway 62, Highway 3", sourceId: "wsp-wiki" },
  ],
  intro: {
    eyebrow: "West St. Paul, on South Robert Street",
    title: "A Dakota County inner-ring city organized around a 20,000-car thoroughfare",
    paragraphs: [
      "Wikipedia’s 2020 census count for West St. Paul is 20,615 people, with a later 2022 estimate of 21,794[^wsp-wiki]. The city’s own About page still cites the 2010 U.S. Census figure of 19,504[^wsp-about]. The 2020 Census area cited on Wikipedia is 4.91 square miles of land plus 0.10 square miles of water[^wsp-wiki]. From mid-town the trip to this suite is about thirteen miles, most often along Robert Street or U.S. 52 and then west toward Excelsior Boulevard, ending at 6200 Excelsior Blvd, Suite 201, Saint Louis Park.",
      "The official About page calls West St. Paul a suburb in the first ring, adjacent to St. Paul, with 15 parks, an indoor ice arena, the Regional Athletics Center dome, and a community swimming pool, and it also names Dodge Nature Center, Southview Country Club, and Thompson County Park as places in the city[^wsp-about]. It records more than 600 businesses, including a light industrial park, and says South Robert Street carries approximately 20,000 cars per day[^wsp-about]. A day on that thoroughfare is a different load from a day at Thompson County Park, and we want that difference on the opening chart.",
      "West St. Paul’s civic building is listed at 1616 Humboldt Avenue, West St. Paul, MN 55118, telephone 651-552-4100[^wsp-about]. The civic desk at 1616 Humboldt is staffed from eight in the morning until half past four, Monday through Thursday, and from eight in the morning until noon on Friday[^wsp-about]. Those are city-hall hours, not clinic hours. The suite here still keeps its own weekday windows.",
      "Present-day West St. Paul was incorporated in 1889, after a split from the City of South St. Paul that had been formed in 1887[^wsp-history]. Wikipedia lists the incorporation date as February 23, 1889[^wsp-wiki]. The two cities, the official history says, still share fire and DMV services but operate individual police departments[^wsp-history]. Those civic arrangements explain a local map. They describe the civic map. They do not create another exam room.",
    ],
  },
  atAGlance: {
    title: "West St. Paul markers worth putting on the first chart",
    items: [
      { label: "Municipal Center", value: "1616 Humboldt Avenue; civic desk eight until half past four Monday–Thursday, Friday until noon", sourceId: "wsp-about" },
      { label: "South Robert Street", value: "About 20,000 cars a day, on the city’s own count", sourceId: "wsp-about" },
      { label: "Community pool, 2026", value: "The pool’s 70th anniversary year, with a mid-range renovation in two phases", sourceId: "wsp-projects" },
    ],
  },
  figure: {
    src: "/images/chronic-lower-back-pain.jpg",
    alt: "Low-back assessment in the treatment room",
    caption: "The pair you take home is chosen for the West St. Paul day that actually set the tone — South Robert Street, the community pool, or Thompson County Park — not for a blend of the thoroughfare and the parks.",
    width: 768,
    height: 512,
  },
  localFacts: {
    title: "Civic facts from the official West St. Paul pages",
    cards: [
      {
        title: "Present-day West St. Paul was incorporated in 1889, after a split from South St. Paul",
        body: "The official history says that in 1887 the City of South St. Paul was formed, comprising generally what are now South St. Paul and West St. Paul combined, and that disputes about representation led to a split in 1889 when present-day West St. Paul was incorporated[^wsp-history]. Wikipedia gives the incorporation date as February 23, 1889, and lists 1858 as the earlier “founded” year[^wsp-wiki]. The 1889 date is the one that marks this city, not the earlier 1858 municipality described below.",
        sourceId: "wsp-history",
      },
      {
        title: "An earlier City of West St. Paul, legally unrelated, was incorporated in 1858 and later failed",
        body: "The official history says that in 1858 the lands directly across the river from present-day downtown St. Paul were incorporated as the original City of West St. Paul, presumably taking the name from the west bank of the Mississippi rather than from being west of the capitol, and that this municipality — legally unrelated to the present city — ran into financial difficulties and ceased operations[^wsp-history]. The first permanent settlers in the area that is now West St. Paul arrived in 1848, and the area was platted by 1855[^wsp-history]. Those earlier dates are background, not a second city you are coming from.",
        sourceId: "wsp-history",
      },
      {
        title: "The 1907 charter set a mayor and seven council members; a city manager was added in 1962",
        body: "In 1907 the City Charter was adopted, providing for a mayor and seven council members[^wsp-history]. In 1962 the charter was amended to provide for a city manager, with the mayor and council as the legislative body and the manager performing the administrative duties[^wsp-history]. That structure still describes how the Municipal Center at 1616 Humboldt Avenue is organized. It does not change the exam.",
        sourceId: "wsp-history",
      },
      {
        title: "South Robert Street carries about 20,000 cars a day",
        body: "The official About page says South Robert Street is a busy thoroughfare that has approximately 20,000 cars travel it per day[^wsp-about]. Wikipedia names U.S. Highway 52 (the Lafayette Freeway), Robert Street, and Minnesota Highway 62 as three of the city’s main routes, notes that Interstate 494 runs just south of the city, and says Minnesota Highway 3 runs through the middle of the city and into downtown Saint Paul as Robert Street, a road named for Captain Louis Robert, a Mississippi River boat captain and early French-Canadian settler of Saint Paul[^wsp-wiki]. If Robert Street is the road you actually use most days, name it. That load is not the same as a day spent on 62 or 52.",
        sourceId: "wsp-about",
      },
      {
        title: "The city lists 15 parks, an indoor ice arena, the Regional Athletics Center dome, and a community pool",
        body: "Those four amenities are named together on the official About page, which also places Dodge Nature Center, Southview Country Club, and Thompson County Park in the city[^wsp-about]. The Parks and Recreation department page lists separate entries for the ice arena, aquatics, WSPRAC (the dome), and outdoor rinks and warming houses[^wsp-parks]. If a week was spent under the dome, at the ice arena, or at the pool, say which facility. That is a different kind of week than a Robert Street commute.",
        sourceId: "wsp-about",
      },
      {
        title: "“WSP Parks Rising” was adopted on January 12, 2026",
        body: "The city’s Parks System Plan page says “WSP Parks Rising,” the new Parks and Recreation System Plan, was adopted with unanimous City Council support on January 12, 2026[^wsp-plan]. The plan is described as a future blueprint for parks, recreational programming, facilities, open space, and community events, and it is not a self-executing construction schedule[^wsp-plan]. We mention the adoption date so a conversation about “the new parks plan” has a real mark on the calendar.",
        sourceId: "wsp-plan",
      },
      {
        title: "Kennedy Park was rebuilt, with reconstruction finished in the fall of 2025",
        body: "The park-improvement page says that in December 2024 the City Council approved a concept plan for Kennedy Park that includes a new traditional playground, natural play spaces, hillside sledding, gathering space, nearly 30 new trees, gardens, new trails, rest areas, art, and signage, and that reconstruction of Kennedy Park was completed in the fall of 2025[^wsp-projects]. If you have been using the rebuilt park, say Kennedy Park, not only “the playground.”",
        sourceId: "wsp-projects",
      },
      {
        title: "The community pool is marking its 70th anniversary in 2026, with a two-phase renovation",
        body: "The same official page says that in 2026 the community pool is celebrating its 70th anniversary, and that the City Council has decided to invest in a mid-range renovation and upgrade of the pool, deck, bathhouse, and surrounding park, in two phases so the pool is ready for the 2026 season[^wsp-projects]. Phase One, scheduled for late winter and spring 2026, rehabilitates the pool slide and other minor items; Phase Two, after the 2026 pool season, replaces the pool vessels, decking, and essential equipment and adds more seating and shade[^wsp-projects]. A pool week this year may therefore include construction noise or a changed deck. Tell us which phase you actually walked through.",
        sourceId: "wsp-projects",
      },
      {
        title: "150 Thompson Park is planned as a 2.5-acre “front porch” added to an existing 20-acre park",
        body: "The improvement page describes 150 Thompson Park, still to be named in the longer sense, as the city’s “front porch,” planned with a larger redevelopment, in the heart of the city, and says the new 2.5-acre park space will add a central gathering area to the existing 20-acre park[^wsp-projects]. If you already walk the 20-acre grounds, or you are following the new 2.5-acre addition, say 150 Thompson. It is not the same place as Kennedy Park.",
        sourceId: "wsp-projects",
      },
      {
        title: "Albert Park is being rebuilt as a plaza, with a memorial for Officer Scott Patrick across the street",
        body: "With the Smith-Dodd roadway realignment now complete, the city is moving into the second and final phase of a federally funded project at two public spaces[^wsp-projects]. Albert Park is to change from a small green patch into a plaza with gardens, seating, art, walkways, trees, and a pergola[^wsp-projects]. Across the street, a permanent memorial dedicated to Officer Scott Patrick is planned between Zak’s Auto and Clover Montessori[^wsp-projects]. If that corner, rather than the pool or Kennedy Park, filled the week, name Albert Park or the memorial.",
        sourceId: "wsp-projects",
      },
      {
        title: "The About page’s 19,504 figure is the 2010 Census, not the 2020 count",
        body: "The official About page still says, “According to the 2010 U.S. Census, the population of West St. Paul is 19,504”[^wsp-about]. Wikipedia lists 19,540 in 2010, 20,615 in 2020, and a 2022 estimate of 21,794, with a 2020 land density of 4,200.29 people per square mile[^wsp-wiki]. If a conversation still uses 19,504, we will keep the 2010 label on it and use 20,615 for 2020.",
        sourceId: "wsp-about",
      },
      {
        title: "More than 600 businesses, including a light industrial park, are recorded on the official About page",
        body: "The same page says there are over 600 businesses in West St. Paul, including a light industrial park, and that the city has a diverse, well-maintained housing stock and an established housing program[^wsp-about]. A shift in that industrial park is a different week than a Robert Street retail day. Name Kennedy Park, Humboldt, or Robert Street rather than only the city label.",
        sourceId: "wsp-about",
      },
      {
        title: "Historical population marks show a steep mid-century rise, from 7,955 in 1950 to 18,802 in 1970",
        body: "Wikipedia’s census table lists 1,596 people in 1890, 7,955 in 1950, 13,101 in 1960, and 18,802 in 1970, before later counts of 20,615 in 2020[^wsp-wiki]. Those mid-century jumps explain how tightly the lots and the Robert Street commercial stretch were laid down. Those dates do not move the first exam; it remains in Suite 201 at 6200 Excelsior Blvd.",
        sourceId: "wsp-wiki",
      },
      {
        title: "Kaposia and Mendota are the earlier villages the official history places on either side of this ground",
        body: "The official history opens by saying that in the early to middle 1800s the Sioux Native American villages of Kaposia, on the east, and Mendota, on the west, bordered the area that is now West St. Paul[^wsp-history]. We mention those names only as the city’s own historical frame. They are not places we treat as additional service cities, and they are not a reason to omit which West St. Paul street you actually use.",
        sourceId: "wsp-history",
      },
      {
        title: "Interstate 494 runs just south of the city, and Highway 3 continues into Saint Paul as Robert Street",
        body: "Wikipedia notes that Interstate Highway 494 runs just south of West St. Paul, and that Minnesota Highway 3, also described there as unmarked Route 952, runs through the middle of the city and into downtown Saint Paul as Robert Street[^wsp-wiki]. If your usual approach uses 494 just south of town, or Highway 3 into Saint Paul, name that road. It is a different sit from a day spent only on South Robert Street inside the city.",
        sourceId: "wsp-wiki",
      },
      {
        title: "Dodge Nature Center’s main office is at 365 Marie Avenue West, and the center dates to 1967",
        body: "Dodge Nature Center’s official site lists its main office at 365 Marie Ave W, West St. Paul, MN 55118, telephone 651-455-4531, with a weekday desk open from 8:00 in the morning until 4:00 in the afternoon, Monday through Friday[^dodge-nature]. The same page says that since 1967, Dodge Nature Center and Preschool has been connecting children and adults to nature, and that its mission is to provide exceptional experiences in nature through environmental education[^dodge-nature]. It also notes that the center’s 60th anniversary, covering 1967–2027, is coming up the following year[^dodge-nature]. A trail hour at 365 Marie is a different week from a Robert Street commute, and it is not a substitute for Thompson County Park.",
        sourceId: "dodge-nature",
      },
      {
        title: "The Parks Rising vision statement calls for parks that are uniquely West St. Paul",
        body: "The official Parks System Plan page records this vision statement: “We envision parks that are uniquely West St. Paul. Welcoming, well-maintained, and beautiful places for people of all backgrounds to recreate, gather, play, celebrate, learn, and relax, achieved through a place-based approach.”[^wsp-plan]. Tier 1 of the plan’s capital list, besides Kennedy Park, Albert Park, and 150 Thompson, also names Sports Complex Phase 1 and Ice Arena Phase 1[^wsp-plan]. If your week was at the sports complex or the ice arena rather than at the rebuilt Kennedy Park, name that facility.",
        sourceId: "wsp-plan",
      },
      {
        title: "The city’s motto is “We're Close To It All,” and Highway 52 is also called the Lafayette Freeway",
        body: "Wikipedia records the city’s motto as “We're Close To It All,” and it attributes the name to the city’s location on the west bank of the predominantly north-to-south Mississippi River, rather than to a position west of South St. Paul[^wsp-wiki]. The same geography section names Highway 52, also known as the Lafayette Freeway, along with Robert Street and Minnesota Highway 62[^wsp-wiki]. If your week used the Lafayette Freeway rather than Robert Street, say 52. That is a different thoroughfare history than a Humboldt civic stop.",
        sourceId: "wsp-wiki",
      },
      {
        title: "Wikipedia fills in the census rungs between 1900 and 2010, and lists 9,139 housing units in 2020",
        body: "Wikipedia’s historical population table lists 1,830 residents in 1900, 2,660 in 1910, 2,962 in 1920, 4,463 in 1930, and 5,733 in 1940, sitting between the already-cited 1890 and 1950 figures[^wsp-wiki]. Later rungs not used above include 18,527 in 1980, 19,248 in 1990, 19,405 in 2000, and 19,540 in 2010, just above the 19,504 figure the city’s About page still prints as a 2010 Census count[^wsp-wiki][^wsp-about]. The 2020 section also lists 9,139 housing units and a population density of 3,979.6 inhabitants per square mile, with 21.8 percent of residents under 18 and 18.3 percent 65 or older, and it records that 100.0 percent of residents lived in urban areas[^wsp-wiki]. Those earlier rungs and the 2020 housing density belong on a West St. Paul fact sheet. They do not move the exam off Suite 201.",
        sourceId: "wsp-wiki",
      },
      {
        title: "Parks Rising lists engagement themes, including a desire for a dog park and pickleball",
        body: "The official Parks System Plan page says the previous park system plan was outdated, and it lists engagement themes that include connecting parks with safe walking and biking loops, elevating existing parks and facilities, and a stated desire for amenities the system was lacking, including a dog park, pickleball, gathering spaces, art, and indoor recreation space[^wsp-plan]. The same page says recommendations will be implemented over the course of the next decade and names a Capital Improvement Plan as a tool for aligning the location, timing, and funding of capital improvements over several years[^wsp-plan]. Those plan themes are a civic calendar, not a second site for the exam. If a pickleball court, a gathering space, or a loop between parks actually occupied the calendar, mention that, rather than only “a West St. Paul park.”",
        sourceId: "wsp-plan",
      },
    ],
  },
  diagram: {
    title: "A thirteen-mile trip from West St. Paul",
    caption: "Approximate, from mid-town. Robert Street, U.S. 52, and Highway 62 are the routes the city geography is built around.",
    stops: [
      { label: "Mid-town West St. Paul, near Humboldt or Robert Street", mi: 0, note: "1616 Humboldt is the civic marker" },
      { label: "Robert Street, U.S. 52, or Highway 62", mi: 5, note: "Then west toward Minneapolis" },
      { label: "Toward Excelsior Boulevard", mi: 12 },
      { label: "The second-floor suite", mi: 13, note: "6200 Excelsior Blvd, Suite 201" },
    ],
    legs: ["Off Robert Street or Humboldt", "West toward the boulevard", "Last turn into the lot"],
  },
  sections: [
    {
      eyebrow: "South Robert Street, the community pool, or Thompson County Park",
      title: "Say which West St. Paul day actually set the tone",
      paragraphs: [
        "People driving in from West St. Paul typically describe one of three weeks. One is a stiff commute on South Robert Street or U.S. 52. Another is time at the community pool, the rebuilt Kennedy Park, the ice arena, or the Regional Athletics Center dome. A third is a slower walk at Thompson County Park or Dodge Nature Center. We set the two movements to the week you are describing, not to an average of the thoroughfare and the parks.",
        "If a path at the nature center or a park lot is clearly coming from the feet, we may talk about {custom foot orthotics|/custom-foot-orthotics}. If it is not, that topic stays closed. {Therapeutic exercise|/therapeutic-exercise} is there as background only. The homework is limited to the pair already performed in this room.",
      ],
    },
    {
      eyebrow: "Something you can still use after you get back onto Robert Street",
      title: "A brief stop off 52 or 62, or one in the Kennedy Park lot",
      paragraphs: [
        "For a thoroughfare-heavy week we often teach a compact neck reset you can use after you leave Robert Street, together with a seated thoracic press during the river crossing. For a pool, Kennedy Park, or Thompson County Park week, the usual pair is a hip hinge done in the lot, before the path or the deck. You will already have performed both here. If another visit is warranted, we first look for an early window that does not collide with the later rush on Robert Street.",
      ],
    },
  ],
  process: {
    title: "Arranging the thirteen-mile trip from West St. Paul",
    steps: [
      { title: "Plan around a morning window when the thoroughfare is quieter", body: "The midweek morning block on Tuesday and Friday is 8:30 a.m. to 11:30 a.m. Wednesday sits later, from 10:00 in the morning until 12:00 p.m. Monday and Thursday reopen after lunch, 2:30 p.m. to 5:30 p.m. Saturday is appointment-only. Sunday remains closed." },
      { title: "Tell us whether the month lived on Robert Street, at 1616 Humboldt, at Kennedy Park, or at the pool", body: "A 20,000-car thoroughfare week, a shift near the light industrial park, time at the rebuilt Kennedy Park, and a week at the 70th-anniversary pool are four different histories. That distinction matters more than the city name. We can send the intake forms by email so the paperwork is already finished when you park." },
      { title: "The first part of the exam is watching the motion you described", body: "We then tell you what that motion showed. Hands-on care is used only if it belongs. Nothing printed goes home unless you have already performed it in front of us." },
      { title: "Before you recross toward Dakota County, you will know if a second trip is warranted", body: "The Robert Street reset and the Kennedy Park lot hinge are the two movements already performed here. We will say, before you head back across the river, whether coming again is justified." },
    ],
  },
  comparison: {
    title: "Is thirteen miles from West St. Paul a reasonable first visit?",
    columns: ["The week you are describing", "Is this suite a sensible place to begin?"],
    rows: [
      ["Stiffness after South Robert Street or U.S. 52, or after the pool, Kennedy Park, or Thompson County Park", "Yes. Beginning here is reasonable."],
      ["A fall already in your own physician’s file, or a bone-health record already being followed in another office", "Let that clinician remain the first stop."],
      ["A leg that loses strength all at once, or a chest that tightens when air will not come easily", "Use emergency care. The river crossing to this suite is not the opening move."],
    ],
    note: "If none of those rows is your week, call 952-920-7535 from West St. Paul before you start the thirteen miles.",
  },
  whoFor: {
    title: "West St. Paul weeks this suite is already prepared to take a history on",
    fitsTitle: "The thirteen miles are usually worth the morning",
    notFitsTitle: "Skip the boulevard and go elsewhere first",
    fits: [
      "Neck stiffness or a mid-back ache after South Robert Street, U.S. 52, or Highway 62",
      "A hip or lumbar flare after the community pool, the rebuilt Kennedy Park, or Thompson County Park",
      "A workday among the city’s 600-plus businesses or in the light industrial park",
      "Someone who will put the drive from 1616 Humboldt or Robert Street on the calendar as its own morning, not a gap in a river crossing",
    ],
    notFits: [
      "Control of the bladder or bowel that changed all at once",
      "Spine pain that came on with an unexplained fever",
      "Weight that has fallen in recent weeks for no known reason",
    ],
  },
  provider: {
    title: "One physician after you leave Robert Street",
    body: "Dr. Levitt is the sole physician in this practice. A later thirteen-mile trip from West St. Paul is booked with him again, not reassigned inside the suite.",
  },
  faqs: {
    title: "Questions West St. Paul drivers ask before they cross the river",
    items: [
      { q: "How many miles is the drive from West St. Paul?", a: "About thirteen miles, ending at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, on the second floor. Robert Street, U.S. 52, and Highway 62 are the roads most people use." },
      { q: "What is the Municipal Center address?", a: "1616 Humboldt Avenue, West St. Paul, MN 55118, telephone 651-552-4100. The civic desk is staffed from eight in the morning until half past four, Monday through Thursday, and from eight in the morning until noon on Friday. Those are municipal hours, not the clinic clock." },
      { q: "Which clinic windows should a West St. Paul driver aim for?", a: "The midweek morning block on Tuesday and Friday is 8:30 a.m. to 11:30 a.m. Wednesday sits later, from 10:00 in the morning until 12:00 p.m. Monday and Thursday reopen after lunch, 2:30 p.m. to 5:30 p.m. Saturday is appointment-only. Sunday remains closed." },
      { q: "Do I need a referral first?", a: "You do not. Call 952-920-7535, mention West St. Paul, and we will look for an early window that does not collide with the later rush on Robert Street." },
      { q: "Would I see a different clinician next time?", a: "No. If we recommend a return, Dr. Levitt sees you again, in the room you already used." },
      { q: "Is the 19,504 figure on the city site the current population?", a: "That number is the 2010 Census figure still printed on the official About page. Wikipedia lists 20,615 for 2020 and a 2022 estimate of 21,794. We will keep the 2010 label on 19,504." },
      { q: "When was present-day West St. Paul incorporated?", a: "The official history says 1889, after a split from the City of South St. Paul that had been formed in 1887. Wikipedia lists February 23, 1889. An earlier, legally unrelated City of West St. Paul was incorporated in 1858 and later ceased operations." },
      { q: "What is happening at the community pool in 2026?", a: "The city says the pool is celebrating its 70th anniversary and is in a two-phase mid-range renovation: slide and minor work in late winter and spring 2026, and vessel and deck replacement after the 2026 season." },
    ],
  },
  related: {
    title: "Other pages West St. Paul readers often open next",
    links: [
      { href: "/custom-foot-orthotics", label: "Custom foot orthotics", note: "If a Kennedy Park lot stride or a Dodge trail is clearly a foot issue" },
      { href: "/back-pain-treatments", label: "Back-pain care", note: "A longer page if the low back ran the month" },
      { href: "/therapeutic-exercise", label: "Therapeutic exercise", note: "Background reading on movements you can reuse after a Robert Street sit" },
      { href: "/new-patient-center", label: "New patient center", note: "Arrival notes if you are driving in from Robert Street, U.S. 52, or Highway 62" },
      { href: "/areas-we-serve/saint-paul", label: "Saint Paul", note: "Immediately north, where Robert Street continues into downtown" },
      { href: "/areas-we-serve/eagan", label: "Eagan", note: "Another Dakota County city already in the kit" },
    ],
  },
  sources: [SRC.westSaintPaulWiki, SRC.wspHistory, SRC.wspAbout, SRC.wspParks, SRC.wspPlan, SRC.wspProjects, SRC.dodgeNature],
  cta: {
    title: "Arrange the thirteen-mile drive from West St. Paul",
    body: "Call 952-920-7535 if you are driving from West St. Paul. Name South Robert Street, 1616 Humboldt, Kennedy Park, or the community pool if that is what filled the month, and we will look for an early window that does not collide with the later thoroughfare traffic.",
  },
};
