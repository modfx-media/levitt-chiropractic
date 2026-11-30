import type { PseoHub } from "../types";
import { SRC } from "../sources";

export const brooklynCenter: PseoHub = {
  slug: "brooklyn-center",
  heroSubtitle:
    "Brooklyn Center sits where Interstate 694, Highway 100, and Highway 252 meet, with Brooklyn Boulevard — the old Osseo Road — still carrying a lot of the local trip. From mid-town it is about nine miles south to 6200 Excelsior Blvd, Suite 201, Saint Louis Park. We treat that as a planned morning, not a stop between an errand on the boulevard and a late run on 694.",
  keyFacts: [
    { label: "Trip from mid-town", value: "About 9 miles, usually on Highway 100 or 694", sourceId: "brooklyn-center-wiki" },
    { label: "2020 census", value: "33,782 people", sourceId: "brooklyn-center-wiki" },
    { label: "Heritage Center", value: "6155 Earle Brown Drive", sourceId: "heritage-center" },
    { label: "Usual roads", value: "Brooklyn Boulevard, Highway 100, I-694, Highway 252", sourceId: "brooklyn-center-wiki" },
  ],
  intro: {
    eyebrow: "Brooklyn Center, on Brooklyn Boulevard",
    title: "A first-ring city whose week often starts on the old Osseo Road, or on 694",
    paragraphs: [
      "The 2020 census counted 33,782 people in Brooklyn Center[^brooklyn-center-wiki]. A later 2024 estimate on the same page puts the city at 31,755[^brooklyn-center-wiki]. The land area is 8.003 square miles, with another 0.378 square miles of water, in a total of 8.381 square miles[^brooklyn-center-wiki]. The trip here is about nine miles, usually down Highway 100, or along I-694 and then toward Excelsior Boulevard, and it ends at 6200 Excelsior Blvd, Suite 201, Saint Louis Park.",
      "The historical thoroughfare was Osseo Road. Brooklyn Center and Brooklyn Park both renamed it Brooklyn Boulevard in 1969[^brooklyn-center-wiki]. Interstates 94 and 694, and Minnesota State Highways 100 and 252, are four of the main routes through the city[^brooklyn-center-wiki]. A week spent on the boulevard is not the same sit as a week spent on 694, and we want that distinction in the first history.",
      "The Heritage Center of Brooklyn Center is at 6155 Earle Brown Drive[^heritage-center]. The official site lists the phone as (763) 569-6300 and describes a conference and event center a few minutes north of downtown Minneapolis, in Brooklyn Center, ZIP 55430[^heritage-center]. If you work a shift there, volunteer there, or you are simply on Earle Brown Drive when an event is turning over, say so. It belongs in the history.",
      "Southwestern Brooklyn Center includes Upper Twin Lake, listed at 117 acres, on a chain of lakes that discharge into Shingle Creek and then the Mississippi River[^brooklyn-center-wiki]. Shingle Creek also runs through Palmer Lake. Palmer Lake Park is described as a natural environmental preserve of lake and marsh habitat on over 200 acres[^brooklyn-center-wiki]. A walking week at that preserve is not a 694 commute, and the two should not be averaged together.",
    ],
  },
  atAGlance: {
    title: "Brooklyn Center places that change the first visit",
    items: [
      { label: "Heritage Center", value: "6155 Earle Brown Drive; a city-owned historic farm now used as a conference and event center", sourceId: "heritage-center" },
      { label: "Brooklyn Boulevard", value: "The old Osseo Road, renamed by both Brooklyn Center and Brooklyn Park in 1969", sourceId: "brooklyn-center-wiki" },
      { label: "Palmer Lake Park", value: "More than 200 acres of lake and marsh, with Shingle Creek running through Palmer Lake", sourceId: "brooklyn-center-wiki" },
    ],
  },
  figure: {
    src: "/images/therapeutic-exercise.jpg",
    alt: "Guided therapeutic exercise in the treatment room",
    caption: "A Brooklyn Center week may be a 694 sit, a day on Brooklyn Boulevard, or a walk at Palmer Lake Park. The short list at the end of the visit is written for the one that is actually louder.",
    width: 768,
    height: 512,
  },
  localFacts: {
    title: "Brooklyn Center details we want in the history",
    cards: [
      {
        title: "Osseo Road became Brooklyn Boulevard in 1969",
        body: "Pioneers used Osseo Road as the main thoroughfare to a market-gardening settlement with a school, post office, store, meeting hall, and Baptist and Methodist churches[^brooklyn-center-wiki]. In 1969, Brooklyn Center and Brooklyn Park both renamed that road Brooklyn Boulevard[^brooklyn-center-wiki]. If your usual day still lives on the boulevard, name it. It is not interchangeable with a freeway sit on 694 or 252.",
        sourceId: "brooklyn-center-wiki",
      },
      {
        title: "The Heritage Center sits at 6155 Earle Brown Drive",
        body: "The official Heritage Center site lists the street address as 6155 Earle Brown Drive, Brooklyn Center, Minnesota 55430, and the telephone as (763) 569-6300[^heritage-center]. Wikipedia’s geography of the city describes the same grounds as the former Cap Martin country estate, built in 1878 and willed to his grandson Earle Brown in 1901, later developed by the city into a conference and event center[^brooklyn-center-wiki]. An event-day load on Earle Brown Drive is worth separating from a quiet midweek run on Highway 100.",
        sourceId: "heritage-center",
      },
      {
        title: "The farm buildings are part of a city-owned historic site, not a second clinic",
        body: "The same city history lists the buildings that were on the estate: the family home, office and garage, housing for the workers, a pump house, multiple barns, a hippodrome, an antique carriage collection, and a restored lumber bunkhouse and cook shanty[^brooklyn-center-wiki]. We mention that inventory only so a shift or a walk on those grounds is described accurately. The exam still happens in one Saint Louis Park suite.",
        sourceId: "brooklyn-center-wiki",
      },
      {
        title: "Upper Twin Lake is 117 acres; Palmer Lake Park is over 200",
        body: "The southwestern part of the city includes Upper Twin Lake, 117 acres, connected to a chain that discharges into Shingle Creek, which then reaches the Mississippi[^brooklyn-center-wiki]. Palmer Lake Park is listed as a natural environmental preserve of lake and marsh habitat on over 200 acres, and Shingle Creek also runs through Palmer Lake[^brooklyn-center-wiki]. If you walk those shores, tell us which one, and whether the ache starts on the path or only the next morning.",
        sourceId: "brooklyn-center-wiki",
      },
      {
        title: "Twenty-six parks and a 20-mile trail system are city-maintained",
        body: "The city has developed and maintains 26 parks and a 20-mile trail system[^brooklyn-center-wiki]. That is a shorter, tighter network than a regional trail system, and a loop on it is still a different week than a 694 commute. Name the park or the trail you actually used.",
        sourceId: "brooklyn-center-wiki",
      },
      {
        title: "The village formed in 1911 and became a charter city in 1966",
        body: "On February 18, 1911, the area became a village formed from parts of Brooklyn Township and Crystal Lake Township, with a population of 500 and P.W. Reidhead as the first president[^brooklyn-center-wiki]. On December 8, 1966, Brooklyn Center became a charter city[^brooklyn-center-wiki]. The 1911 date is a starting map, not a reason to treat this as a second office.",
        sourceId: "brooklyn-center-wiki",
      },
      {
        title: "The 1940s planning and the 1960 Brookdale opening mark a fast-growth stretch",
        body: "A Planning Commission was established in 1942 after the village saw a need for more organized planning around sewage and traffic[^brooklyn-center-wiki]. The population reached 4,000 by 1950, and Brookdale, a shopping concept by Dayton’s, was constructed in 1960 when the population had grown to over 24,000[^brooklyn-center-wiki]. In 1963 the estate of Earle Brown, deceased, opened further commercial questions for the city[^brooklyn-center-wiki]. Those dates explain how tightly the roads and lots were built; they do not change the exam.",
        sourceId: "brooklyn-center-wiki",
      },
      {
        title: "The 2020 census also lists a median age of 33.1 and 11,665 housing units",
        body: "The 2020 census figures commonly cited for Brooklyn Center include a median age of 33.1 years, with 27.7 percent of residents under 18 and 11.9 percent 65 or older, and 11,665 housing units with a 3.1 percent vacancy rate[^brooklyn-center-wiki]. Those are counts, not a reason to invent a “young city” story. Density on the same record is 4,221.17 people per square mile of land.",
        sourceId: "brooklyn-center-wiki",
      },
      {
        title: "Earlier census marks sit below the 2020 count of 33,782",
        body: "The same census history lists 30,104 residents in 2010 and 29,172 in 2000, before the 2020 count of 33,782 and the 2024 estimate of 31,755[^brooklyn-center-wiki]. If a conversation treats the city as if it were still at the 1960 Brookdale-era mark of more than 24,000, the later figures are the ones we will use.",
        sourceId: "brooklyn-center-wiki",
      },
      {
        title: "Most of the city’s land use is recorded as single-family homes",
        body: "The commonly cited city geography notes that the majority of Brooklyn Center’s land use is single-family homes, on 8.003 square miles of land inside an 8.381-square-mile total area[^brooklyn-center-wiki]. That housing pattern explains a tight local street grid off Brooklyn Boulevard; it is not a reason to skip asking which of 694, Highway 100, or Highway 252 you actually drove.",
        sourceId: "brooklyn-center-wiki",
      },
      {
        title: "The 2020 vacancy rate splits into a 1.0 percent owner rate and a 3.3 percent rental rate",
        body: "Against 11,665 housing units, the 2020 record breaks a 3.1 percent vacancy rate into a 1.0 percent homeowner vacancy rate and a 3.3 percent rental vacancy rate[^brooklyn-center-wiki]. Those splits stay on the census side of the conversation. They do not move the first exam off the second floor at 6200 Excelsior Blvd.",
        sourceId: "brooklyn-center-wiki",
      },
      {
        title: "The Hennepin County Board accepted the incorporation petition on January 16, 1911",
        body: "Wikipedia’s city history records that the Hennepin County Board of Commissioners accepted a petition to incorporate the Village of Brooklyn Center on January 16, 1911, that an election followed, and that the documents were filed with the state on February 18, 1911, with P.W. Reidhead as the first president and a population of 500[^brooklyn-center-wiki]. The January petition date and the February filing date are two marks on the same civic story, not two different cities.",
        sourceId: "brooklyn-center-wiki",
      },
      {
        title: "Township government here started when Minnesota became a state in 1858",
        body: "The same history notes that pioneers organized town governments for Brooklyn Township and Crystal Lake Township when Minnesota became a state in 1858, and that Osseo Road was the thoroughfare that brought settlers to a cluster of a school, a post office, a store, a meeting hall, and Baptist and Methodist churches, which then thrived as a market-gardening community[^brooklyn-center-wiki]. That 1858 township story is older than the 1911 village, and it is not the same as the 1969 renaming of Osseo Road to Brooklyn Boulevard.",
        sourceId: "brooklyn-center-wiki",
      },
      {
        title: "The village reached about 4,000 residents by 1950, before the Brookdale boom",
        body: "By 1940 the village saw a need for more organized planning around sewage and traffic, a Planning Commission was established in 1942, and the following decade brought growth that reached 4,000 people by 1950, still well below the later mark of more than 24,000 when Brookdale was built in 1960[^brooklyn-center-wiki]. If a conversation jumps from the 1911 village of 500 straight to Brookdale, the 1950 figure is the missing middle count.",
        sourceId: "brooklyn-center-wiki",
      },
      {
        title: "The Mississippi River is the city’s eastern edge, and 0.378 square miles of the city is water",
        body: "The Census geography on the same page lists 0.378 square miles of water, 4.51 percent of the city’s 8.381-square-mile total, and it places all of Brooklyn Center in the Upper Mississippi Watershed Basin, with the Mississippi River as the eastern boundary and North Mississippi Regional Park at 5700 Lyndale Avenue North, managed by Three Rivers Park District, with Brooklyn Center represented in District 3[^brooklyn-center-wiki]. A morning that started at 5700 Lyndale is not the same as a Palmer Lake Park morning, and it is not an Earle Brown Drive event day. Name the park you actually used.",
        sourceId: "brooklyn-center-wiki",
      },
      {
        title: "The city sits in plant hardiness zone 4B, and the 2024 ACS lists 11,164 households",
        body: "The same Wikipedia geography places all of Brooklyn Center in the state’s deciduous-forest biome and in plant hardiness zone 4B, with an average minimum extreme temperature of −25 to −20 degrees Fahrenheit, and it cites a 2024 American Community Survey estimate of 11,164 households with an average of 2.87 persons per household[^brooklyn-center-wiki]. Those climate and household marks belong in a Brooklyn Center fact sheet. They do not rewrite which ramp — 694, Highway 100, or Highway 252 — you actually used to reach the suite.",
        sourceId: "brooklyn-center-wiki",
      },
      {
        title: "Wikipedia’s census table peaks at 35,173 residents in 1970, after 24,356 in 1960",
        body: "Wikipedia’s historical population table lists 788 residents in 1920, 1,344 in 1930, and 1,870 in 1940, then jumps to 4,284 in 1950 and 24,356 in 1960 — the precise 1960 figure behind the already-cited “more than 24,000” Brookdale-era mark[^brooklyn-center-wiki]. The table then peaks at 35,173 in 1970, and records 31,230 in 1980 and 28,887 in 1990, before the 2000, 2010, and 2020 counts already used above[^brooklyn-center-wiki]. If a conversation jumps from the 1911 village to the 2020 count, these mid-century rungs are the missing steps.",
        sourceId: "brooklyn-center-wiki",
      },
      {
        title: "Earle Brown was the heir of Captain John Martin, and the city sits in a two-creek watershed commission",
        body: "The 1963 commercial chapter on the same page identifies Earle Brown as the heir of Captain John Martin, who had been one of the wealthiest men in Minneapolis[^brooklyn-center-wiki]. The geography section also records that the city is a member of the Shingle Creek and West Mississippi Watershed Management Commission, which manages lakes, streams, and wetlands in this area[^brooklyn-center-wiki]. Those estate and watershed facts belong on a Brooklyn Center fact sheet. They do not rewrite whether the week started on Brooklyn Boulevard, at 6155 Earle Brown Drive, or on 694.",
        sourceId: "brooklyn-center-wiki",
      },
    ],
  },
  diagram: {
    title: "From Brooklyn Boulevard or 694 into the suite",
    caption: "A sketch. Many people come down Highway 100. Others use I-694 and then head toward Excelsior Boulevard. About nine miles, with more minutes when 694 is slow or an event is turning over on Earle Brown Drive.",
    stops: [
      { label: "Mid-town Brooklyn Center, Brooklyn Boulevard, or Earle Brown Drive", note: "The start changes the clock" },
      { label: "Highway 100, or I-694 toward 100", note: "The two usual ways south" },
      { label: "Toward Excelsior Boulevard" },
      { label: "Suite 201 on the second floor", note: "Last turn off the boulevard" },
    ],
    legs: ["Onto 100 or 694", "South toward the boulevard", "The last turn into the lot"],
  },
  sections: [
    {
      eyebrow: "A 694 sit, a boulevard day, or a marsh-path week",
      title: "The louder Brooklyn Center day should set the short list",
      paragraphs: [
        "From Brooklyn Center, a weekday often arrives as stiffness after I-694 or Highway 252. A Saturday is more likely to arrive after a loop at Palmer Lake Park or along Shingle Creek. An event turnover at 6155 Earle Brown Drive is a third pattern: local stop-and-start, not a clean run down Highway 100. We write the home work for the pattern that actually filled the month.",
        "When a path or a lot is clearly a foot issue, {custom foot orthotics|/custom-foot-orthotics} can be part of the conversation. When it is not, we do not raise it. {Therapeutic exercise|/therapeutic-exercise} explains the background if you want it; the only pair we send you home with is the pair already rehearsed in the room.",
      ],
    },
    {
      eyebrow: "Work that survives the ride back toward 694",
      title: "A ramp pause on 100, or a lot pause at Palmer Lake",
      paragraphs: [
        "If the freeway sit is what you feel, we often choose a small nod you can run through once you pull off 100, plus a mid-back press done in the seat. If the park or creek walk is louder, the pair is usually a hip fold practiced at the Palmer Lake lot before you start the path. Either way, you will already have done both here. When a return is justified, we look first for a morning that is not fighting the 694 afternoon.",
      ],
    },
  ],
  process: {
    title: "Setting a Brooklyn Center appointment so 694 does not swallow the morning",
    steps: [
      { title: "Hold the visit before the afternoon stacks up on 694", body: "From Brooklyn Center we usually recommend a morning on the clinic clock: 8:30 to 11:30 four weekdays, with Wednesday opening later at 10:00 and closing at noon. Monday and Thursday still keep a 2:30 to 5:30 afternoon if a morning cannot work. Saturday is only by appointment." },
      { title: "On the call, name Brooklyn Boulevard, Earle Brown Drive, or Palmer Lake Park", body: "Which of those actually filled the week, and whether you used Highway 100, I-694, or Highway 252, tells us more than the city label. Forms can go out by email so the clipboard is finished before you park." },
      { title: "We watch the motion you described, then we tell you what we saw", body: "Hands-on care, when it belongs, comes after that explanation. You will not leave with a printed routine you have not already rehearsed in this room." },
      { title: "You leave knowing whether another nine-mile trip is justified", body: "The two movements for a 100 ramp or a Palmer Lake lot are the two already rehearsed here. You will hear, before you rejoin 694, whether a second trip is worth making." },
    ],
  },
  comparison: {
    title: "Is a first exam from Brooklyn Center a fair use of nine miles?",
    columns: ["What filled the week", "Whether this suite is a reasonable first stop"],
    rows: [
      ["Stiffness after I-694 or Highway 100, or after Palmer Lake Park or an event day at 6155 Earle Brown Drive", "Yes — this is a reasonable place to start"],
      ["A fall already reported to your own physician, or an open bone-health file you are already following elsewhere", "Keep that clinician as the first stop"],
      ["Sudden weakness down one leg, or tightness in the chest with breathing that will not settle", "Go to emergency care. Do not treat the 694 drive to this suite as the first move."],
    ],
    note: "If none of the rows describes your week, ring 952-920-7535 from Brooklyn Center before you enter 694.",
  },
  whoFor: {
    title: "Brooklyn Center days this office already knows how to take a history on",
    fitsTitle: "Worth booking the nine miles",
    notFitsTitle: "Do not make 694 the first stop",
    fits: [
      "Stiffness in the neck or mid-back after I-694, Highway 100, or Highway 252",
      "A low back or hip that speaks up after Palmer Lake Park, Upper Twin Lake, or the city’s 20-mile trail system",
      "A shift or volunteer day at 6155 Earle Brown Drive when an event is turning over",
      "Someone willing to treat the trip from Brooklyn Boulevard as a booked morning, not a detour",
    ],
    notFits: [
      "A sudden change in bowel or bladder control",
      "A sore spine that showed up with a fever you cannot explain",
      "Pounds coming off over recent weeks with no reason you already know",
    ],
  },
  provider: {
    title: "The same doctor after the drive down 100",
    body: "Dr. Levitt is the only physician in the practice. The nine-mile trip from Brooklyn Center is not handed off to someone else on a later visit.",
  },
  faqs: {
    title: "Brooklyn Center questions we hear at the desk",
    items: [
      { q: "How far is the office from Brooklyn Center?", a: "Roughly nine miles. You are coming to 6200 Excelsior Blvd, Suite 201, Saint Louis Park, on the second floor. Highway 100 is the usual road; some people use I-694 and then turn toward that boulevard." },
      { q: "What is the exact address of the Heritage Center?", a: "The official site lists 6155 Earle Brown Drive, Brooklyn Center, MN 55430, telephone (763) 569-6300. If you park there on an event day, or you work or volunteer on those grounds, mention it when you book." },
      { q: "Which clinic hours should a Brooklyn Center driver aim for?", a: "Four weekday mornings run 8:30 to 11:30. Wednesday is the shorter morning, 10:00 to noon. Monday and Thursday add 2:30 to 5:30 in the afternoon. Saturday is only if a weekday cannot be arranged." },
      { q: "Do I have to be referred before I can schedule?", a: "No referral is required. Call 952-920-7535, say you are coming from Brooklyn Center, and we will look for a morning that still sits in front of the 694 afternoon." },
      { q: "If I come back, will I see someone else?", a: "No. A recommended return is with Dr. Levitt again, in the same suite." },
      { q: "Is Palmer Lake Park the same place as Upper Twin Lake?", a: "No. Palmer Lake Park is described as more than 200 acres along Shingle Creek; Upper Twin Lake is listed at 117 acres. Name the one you actually used." },
      { q: "What is North Mississippi Regional Park, and is it in Brooklyn Center?", a: "The commonly cited geography places it at 5700 Lyndale Avenue North, on the city’s eastern edge along the Mississippi River, and says it is managed by the Three Rivers Park District Board, with Brooklyn Center represented in District 3. If that park, rather than Palmer Lake Park, filled the week, say 5700 Lyndale when you book." },
      { q: "When was the village petition accepted, as opposed to the filing date?", a: "The city history lists January 16, 1911, as the day the Hennepin County Board of Commissioners accepted the incorporation petition, and February 18, 1911, as the day the documents were filed with the state. P.W. Reidhead was the first president, and the population then was 500." },
    ],
  },
  related: {
    title: "Pages Brooklyn Center readers often want next",
    links: [
      { href: "/custom-foot-orthotics", label: "Custom foot orthotics", note: "When a trail, marsh path, or lot week is clearly a foot issue" },
      { href: "/back-pain-treatments", label: "Back-pain care", note: "A longer page if the low back dominated the month" },
      { href: "/therapeutic-exercise", label: "Therapeutic exercise", note: "Background on choosing work you can reuse after a 694 sit" },
      { href: "/new-patient-center", label: "New patient center", note: "Arriving from Highway 100 or I-694" },
      { href: "/areas-we-serve/brooklyn-park", label: "Brooklyn Park", note: "Just north, where Brooklyn Boulevard continues" },
      { href: "/areas-we-serve/robbinsdale", label: "Robbinsdale", note: "Just south, toward Highway 100" },
    ],
  },
  sources: [SRC.brooklynCenterWiki, SRC.heritageCenter],
  cta: {
    title: "Book the nine miles from Brooklyn Center",
    body: "Telephone 952-920-7535 from Brooklyn Center. Name Brooklyn Boulevard, 6155 Earle Brown Drive, or Palmer Lake Park if that is what filled the week, and we will look for a morning that still sits ahead of the 694 afternoon.",
  },
};
