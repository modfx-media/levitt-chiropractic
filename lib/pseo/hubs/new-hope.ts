import type { PseoHub } from "../types";
import { SRC } from "../sources";

export const newHope: PseoHub = {
  slug: "new-hope",
  heroSubtitle:
    "New Hope’s civic campus sits on Xylon Avenue: City Hall at 4401, the Aquatic Park at 4411, and a skate park just west of the pool. The ice arena is a few blocks away at 4949 Louisiana Avenue North, and the village golf course is at 8130 Bass Lake Road, a half mile east of Highway 169. From mid-town it is about nine miles to 6200 Excelsior Blvd, Suite 201, Saint Louis Park.",
  keyFacts: [
    { label: "Trip from mid-town", value: "About 9 miles, often from Xylon Avenue toward Highway 169", sourceId: "nh-welcome" },
    { label: "2020 census", value: "21,986 people, 8,984 households", sourceId: "nh-census" },
    { label: "City Hall", value: "4401 Xylon Ave N, weekdays 8 a.m.–4:30 p.m.", sourceId: "nh-welcome" },
    { label: "Ice arena", value: "4949 Louisiana Ave N, two 200-by-85-foot rinks", sourceId: "nh-ice" },
  ],
  intro: {
    eyebrow: "New Hope, on Xylon Avenue",
    title: "A city whose campus is Xylon Avenue, and whose week may also be an ice sheet or a nine-hole round on Bass Lake Road",
    paragraphs: [
      "The City of New Hope’s 2020 Census page says that as of April 1, 2020, 21,986 people lived in New Hope, of whom 821 lived in group-quarters facilities, up 8.1% from 20,339 in 2010[^nh-census]. The same page lists 9,364 housing units and 8,984 households, with an average household size of 2.36, and a census self-response rate of 80.8% in 2020[^nh-census]. The trip here is about nine miles and ends at 6200 Excelsior Blvd, Suite 201, Saint Louis Park.",
      "City Hall is at 4401 Xylon Ave N, New Hope, MN 55428, telephone 763-531-5100, with hours 8 a.m. to 4:30 p.m., Monday through Friday[^nh-welcome]. The New Hope Aquatic Park is next door at 4411 Xylon Ave N[^nh-aquatic]. A tier-one skate park sits just west of the Aquatic Park in Civic Center Park, at 4401 Xylon Ave N, on a 7,800-square-foot concrete pad, open from 8 a.m. to sunset[^nh-facilities]. Those three doors share a campus. They are not the same sit.",
      "The New Hope Ice Arena is at 4949 Louisiana Ave N[^nh-ice]. It has two rinks, both 200 feet by 85 feet; the north rink has stadium seating for 2,200 and the south rink seats 1,000, and each rink has four public locker rooms[^nh-ice]. A practice night or a Friday open skate is a different week than a desk morning at 4401 Xylon, and we want that named.",
      "New Hope Village Golf Course is a public nine-hole, par-three course a half mile east of Highway 169 at 8130 Bass Lake Road[^nh-golf]. The city says a round typically takes about 90 minutes, and that seven holes have bunkers, with a collection of water hazards[^nh-golf]. A standing, walking, and twisting afternoon on that course should not be averaged with a 169 commute.",
    ],
  },
  atAGlance: {
    title: "New Hope places that change the first visit",
    items: [
      { label: "Civic campus", value: "City Hall 4401 Xylon Ave N; Aquatic Park 4411 Xylon Ave N; skate park just west of the pool", sourceId: "nh-facilities" },
      { label: "Ice Arena", value: "4949 Louisiana Ave N; two 200-by-85-foot rinks, north seating 2,200", sourceId: "nh-ice" },
      { label: "Village Golf Course", value: "8130 Bass Lake Road, a nine-hole par-three about 90 minutes a round", sourceId: "nh-golf" },
    ],
  },
  figure: {
    src: "/images/3d-spine-simulator.jpg",
    alt: "A 3D spine model used to explain movement in the exam room",
    caption: "A New Hope week may be a morning at 4401 Xylon, a skate session west of the Aquatic Park, an ice time at 4949 Louisiana, or a short round at 8130 Bass Lake Road. The short list at the end of the visit is written for the one that is actually louder.",
    width: 768,
    height: 512,
  },
  localFacts: {
    title: "New Hope details we want in the history",
    cards: [
      {
        title: "The name New Hope dates to a 1936 split from Crystal",
        body: "The city’s history page says the area was settled as part of Crystal Lake Township and was still a farming community in the early 1900s[^nh-history]. In 1936, when Crystal was incorporated, rural residents in the western half broke away rather than pay taxes for street lighting and sanitary sewer, and they named the new township New Hope[^nh-history]. The township had three distinct boundaries: 62nd Avenue North, Medicine Lake Road, and Highway 169. The eastern line with Crystal was less distinct, and pockets of New Hope formed along it[^nh-history].",
        sourceId: "nh-history",
      },
      {
        title: "New Hope incorporated as a city in 1953 to stop further annexation",
        body: "In 1953, the rapidly developing township incorporated as a city to prevent losing more land and residents to Crystal[^nh-history]. The farming community opposed that move, but housing between 1936 and 1953 had made farmers a minority[^nh-history]. When the township was incorporated it had 600 residents; by 1958 there were over 2,500, and by 1971 there were 24,000. The city says the population has declined slightly since 1971[^nh-history]. The 2020 count of 21,986 sits under that 1971 peak[^nh-census].",
        sourceId: "nh-history",
      },
      {
        title: "Eighteen parks and more than 200 acres are open from sunrise to 10 p.m.",
        body: "The parks and trails page says New Hope maintains a total of 18 city parks and over 200 acres of green space, available to the public year round, and that parks are open sunrise to 10 p.m.[^nh-trails]. Northwood Park, at 3815 Boone Ave N, is listed with two softball fields and a soccer field[^nh-facilities]. Name the park you actually used, not only “the parks.”",
        sourceId: "nh-trails",
      },
      {
        title: "The ice arena’s open skate and walking track have their own clocks",
        body: "Open skating is held September through March on most Fridays from 6:30 to 8 p.m. and Sundays from 4 to 6 p.m., at $6 per person[^nh-ice]. Skate rental is $4 a pair, Youth 8 to Adult 13, in both hockey and figure skates[^nh-ice]. An indoor walking track is open September through mid-March, Monday through Friday, 8 a.m. to 1 p.m., except holidays and tournaments, with no charge, adults only, everyone walking in the same direction[^nh-ice]. A track morning and a Friday open skate are not the same load.",
        sourceId: "nh-ice",
      },
      {
        title: "The Aquatic Park is listed as closed for the season, at 4411 Xylon",
        body: "The official Aquatic Park page is headed “Closed for the Season ~ See you next Summer!” and lists the address as 4411 Xylon Ave N[^nh-aquatic]. Features include a shallow-water recreation area with zero-depth entry, fast and slow body slides, a current channel, a vortex pool, and a tot slide, plus a fifty-meter pool with eight lanes, one- and three-meter diving boards, a drop slide, and a Wibit[^nh-aquatic]. If last summer’s pool week is still what you feel, say so. It is not a winter ice-arena week.",
        sourceId: "nh-aquatic",
      },
      {
        title: "The skate park is 7,800 square feet, with eight obstacles, open 8 a.m. to sunset",
        body: "The city places a tier-one skate park just west of the Aquatic Park in Civic Center Park, 4401 Xylon Ave N[^nh-facilities]. The pad is 7,800 square feet, with eight obstacles — ramps, grind rails, ledges, and boxes, the tallest four feet high — modular stainless steel equipment, free, and available from 8 a.m. to sunset for skateboarders and bicyclists[^nh-facilities]. A session on that pad is a different week than a quiet morning in City Hall next door.",
        sourceId: "nh-facilities",
      },
      {
        title: "Outdoor rinks this winter are listed December 27, 2026 through February 15, 2027",
        body: "Outdoor ice is listed at Hidden Valley Park, 8800 32nd Ave N; Liberty Park, 9015 60th Ave N; and Lions Park, 3810 Oregon Ave N, weather permitting, December 27, 2026 through February 15, 2027[^nh-facilities]. Each park has a hockey rink; Liberty and Lions also have general skating rinks. Hockey sticks and pucks stay in the hockey rinks. Rinks are lighted from 5 to 9 p.m. daily. Warming houses are listed Fridays 5–8 p.m., Saturdays 11 a.m.–8 p.m., Sundays 1–5 p.m., and non-school days 1–8 p.m.[^nh-facilities]. Off-leash dog parks, by contrast, are open April to October during daylight hours only, in the hockey enclosures at Lions and Liberty[^nh-facilities].",
        sourceId: "nh-facilities",
      },
      {
        title: "42nd Avenue still divides the city’s weekly clock",
        body: "The welcome page says licensed garbage haulers collect trash on Tuesdays for homes south of 42nd Avenue and on Wednesdays for homes north of 42nd Avenue, with recycling on the same day, every other week[^nh-welcome]. On-street parking is prohibited from 2 to 6 a.m., limited to ten consecutive hours at any other time, and after a snowfall of 1-1/2 inches or more there is no on-street parking until the street has been plowed[^nh-welcome]. Those rules shape early-morning departures from New Hope; mention them if they change how you time the nine-mile trip.",
        sourceId: "nh-welcome",
      },
      {
        title: "Sunnyside Park has a free nine-hole disc-golf course at 4751 Quebec Avenue North",
        body: "The city’s facilities page lists a free, nine-hole disc-golf course at Sunnyside Park, 4751 Quebec Ave N[^nh-facilities]. That is a different stop from the ice arena on Louisiana Avenue or the Village Golf Course on Bass Lake Road. If a disc-golf morning is what filled the week, name Sunnyside, not a generic “park day.”",
        sourceId: "nh-facilities",
      },
      {
        title: "The Performance Center sits just west of the aquatic park and shows movies on a jumbo screen",
        body: "The same facilities listing places the New Hope Performance Center at 4401 Xylon Avenue North, just west of the aquatic park, and notes movies shown on a jumbo screen with natural seating[^nh-facilities]. An evening there is not the same sit as a lap morning at 4411 Xylon, and it is not the ice arena. Name the building you actually used.",
        sourceId: "nh-facilities",
      },
      {
        title: "The golf clubhouse can be reserved in the off-season, and a 2008 endowment supports the ice arena",
        body: "The city lists the Village Golf Course clubhouse as available for groups of up to 75 people from November 1 through March 31, and it records an Ice Arena Endowment Fund established by the City Council in 2008[^nh-facilities][^nh-ice]. Those are civic details for a New Hope week; they do not move the chiropractic visit off Excelsior Boulevard.",
        sourceId: "nh-facilities",
      },
      {
        title: "A lighted football and baseball field sits at 8810 49th Avenue North",
        body: "The facilities page lists a lighted football and baseball field at 8810 49th Ave N, separate from the ice arena at 4949 Louisiana and from Civic Center Park on Xylon[^nh-facilities]. If a practice or game night at that field filled the week, name the 49th Avenue address rather than a generic “park day.”",
        sourceId: "nh-facilities",
      },
      {
        title: "Tennis and pickleball sit at Civic Center and Hidden Valley, not at the ice arena",
        body: "The city lists tennis and pickleball courts at Civic Center Park and at Hidden Valley, and it notes a permanent pickleball setup at Meadow Lake Elementary[^nh-facilities]. Those courts are not the two 200-by-85-foot rinks on Louisiana Avenue. If a court morning is what filled the week, say Civic Center, Hidden Valley, or Meadow Lake Elementary by name.",
        sourceId: "nh-facilities",
      },
      {
        title: "Civic Center Park has a picnic pavilion, with gas grills, for groups of up to 75",
        body: "The facilities page lists a picnic pavilion at Civic Center Park, with gas grills, that can be reserved for groups of up to 75 people[^nh-facilities]. That pavilion is next to the civic campus on Xylon, not at the ice arena on Louisiana, and it is not the golf clubhouse on Bass Lake Road. If a pavilion reservation filled the week, name Civic Center Park.",
        sourceId: "nh-facilities",
      },
      {
        title: "Seasonal dog parks use the hockey enclosures at Lions and Liberty from April through October",
        body: "The city lists dog-park use of the hockey enclosures at Lions Park and Liberty Park from April through October[^nh-facilities]. Those enclosures are not the December-through-February outdoor rinks at Hidden Valley, Liberty, and Lions, and they are not the two indoor rinks at 4949 Louisiana. If a dog-park morning is what filled the week, name Lions or Liberty and the season.",
        sourceId: "nh-facilities",
      },
      {
        title: "Softball fields are listed at Begin, Holiday, and Victory parks, each with its own address",
        body: "The facilities page lists a softball field at Begin Park, 5407 Wisconsin Ave N; at Holiday Park, 9024 47th Ave N; and a lighted softball field at Victory Park, 5550 International Pkwy[^nh-facilities]. Meadow Lake Elementary School Park is listed separately at 8525 62nd Ave N. None of those is Civic Center Park on Xylon, and none of them is the lighted football and baseball field at 8810 49th Ave N. If a softball diamond filled the week, name Begin, Holiday, or Victory by its street address.",
        sourceId: "nh-facilities",
      },
      {
        title: "The Ice Arena Endowment Fund was established in 2008, and skate rentals run from Youth 8 to Adult 13",
        body: "The official ice-arena page records that in 2008 the New Hope City Council established the New Hope Ice Arena Endowment Fund to help pay for capital improvement needs at the arena, and it lists Troy Ciernia as Ice Arena Manager, with a telephone of 763-531-5181 at 4949 Louisiana Ave N[^nh-ice]. The same page says skate rental is available during open skating and skating school, with hockey and figure skates in sizes Youth 8 to Adult 13[^nh-ice]. The official golf page lists 763-531-5178 as the reservation number at 8130 Bass Lake Road, notes that the facility can comfortably accommodate groups of about 75 people, and adds a fee of $105 per hour for security if alcohol is being served[^nh-golf]. An endowment question, a rental-skate morning, or a reserved outing for about 75 people is a different New Hope start than a civic desk day at 4401 Xylon. Name the one you actually had.",
        sourceId: "nh-ice",
      },
    ],
  },
  diagram: {
    title: "From Xylon Avenue or 169 into the suite",
    caption: "A sketch. Many people leave the civic campus on Xylon Avenue, join Highway 169, and then head toward Excelsior Boulevard. About nine miles, with more minutes when 169 is slow or an ice-arena evening is ending at 4949 Louisiana.",
    stops: [
      { label: "4401 Xylon, 4949 Louisiana, or 8130 Bass Lake Road", note: "The start changes the clock" },
      { label: "Highway 169, then south and east", note: "The usual way toward Saint Louis Park" },
      { label: "Toward Excelsior Boulevard" },
      { label: "Suite 201 on the second floor", note: "Last turn off the boulevard" },
    ],
    legs: ["Off Xylon or Louisiana", "Onto 169 and south", "The last turn into the lot"],
  },
  sections: [
    {
      eyebrow: "Xylon in the morning, Louisiana at night, Bass Lake Road on a short round",
      title: "Let the louder New Hope venue set the work we send home",
      paragraphs: [
        "A New Hope weekday often arrives as stiffness after a morning on Xylon Avenue. A winter evening more often arrives after ice time at 4949 Louisiana Ave N, or after standing in a warming house at Liberty or Lions. A 90-minute par-three round at 8130 Bass Lake Road is a third pattern: walking, standing, and twisting on a short course. We choose the home work for the venue that actually filled the month, not for a blend of City Hall, the ice, and the golf course.",
        "If a skate-park session, a park path, or a golf walk is clearly a foot issue, {custom foot orthotics|/custom-foot-orthotics} can be part of the conversation. If it is not, we leave it off. {Therapeutic exercise|/therapeutic-exercise} is available if you want the longer background; the only pair we send you out with is the pair already rehearsed here.",
      ],
    },
    {
      eyebrow: "Reusable work for a Xylon lot or an arena door",
      title: "A pause at 4401, or a pause at 4949 Louisiana before you go in",
      paragraphs: [
        "When a civic morning at 4401 Xylon has been heavier, we often choose a seated nod in that lot and a standing mid-back opener. When an ice week at 4949 Louisiana has been heavier, the pair is usually a hip fold practiced in the arena lot, plus a small rotation already done in the room. If a return is justified, we look first for a morning that still sits inside City Hall’s weekday hours, when 169 is usually kinder than a late afternoon.",
      ],
    },
  ],
  process: {
    title: "Booking from New Hope without letting 169 or 42nd Avenue rewrite the morning",
    steps: [
      { title: "Choose a clinic clock that still works after a 42nd Avenue start", body: "On the clinic side, Monday and Thursday run 8:30–11:30 a.m. and again 2:30–5:30 p.m.; Tuesday and Friday are mornings only, 8:30–11:30; Wednesday is 10:00 a.m. to 12:00 p.m. If garbage day or the 2-to-6 a.m. parking rule changes when you can leave Xylon, say so. Saturday is by appointment when a weekday will not fit." },
      { title: "Name Xylon, Louisiana, or Bass Lake Road, not only “New Hope”", body: "City Hall at 4401 Xylon, the ice arena at 4949 Louisiana, or a round at 8130 Bass Lake Road is more useful than the city label. We can email the forms so the clipboard is done before you park on the second floor." },
      { title: "We look at the motion you described and explain what we saw, in that order", body: "Hands-on care, when it belongs, comes after the explanation. You will not be sent home with a new sequence you have not already done in this room." },
      { title: "Leave with a clear answer on whether another trip from New Hope is justified", body: "The two movements for a later Xylon morning, or for a week that included the ice arena, are the two already done here. You will hear whether a return is justified before you head back toward 169." },
    ],
  },
  comparison: {
    title: "When a first exam from New Hope is worth the drive down 169",
    columns: ["What filled the week in New Hope", "Whether this suite is a reasonable first stop"],
    rows: [
      ["Stiffness after City Hall or the aquatic park on Xylon, a skate at 4949 Louisiana, or a round at 8130 Bass Lake Road", "Yes — this is a reasonable first exam"],
      ["Bone-health follow-up already underway elsewhere, or a fall that already has a treating clinician", "Keep that clinician as the first stop"],
      ["A sudden change in strength, or chest pressure with breathing that will not ease", "Emergency care first. Do not make the 169 drive here the opening move."],
    ],
    note: "If your week is not in those rows, call 952-920-7535 from New Hope before you get on 169.",
  },
  whoFor: {
    title: "New Hope weeks this office is already prepared to take a history on",
    fitsTitle: "Worth booking the nine miles",
    notFitsTitle: "Do not make 169 the first stop",
    fits: [
      "Neck or mid-back stiffness after a weekday at 4401 Xylon Ave N",
      "A hip or low back that speaks up after ice time at 4949 Louisiana Ave N, or after the indoor walking track",
      "A shoulder or mid-back after a short round at 8130 Bass Lake Road",
      "Someone willing to treat the trip from the Xylon campus as a booked morning, not a leftover errand",
    ],
    notFits: [
      "New inability to control bowel or bladder",
      "A painful back that arrived with an unexplained temperature",
      "Weight you cannot account for, dropping over several weeks",
    ],
  },
  provider: {
    title: "The same physician after the drive in from Xylon or 169",
    body: "Dr. Levitt is the only physician in the practice. The nine-mile trip from New Hope is not handed to another clinician if you return.",
  },
  faqs: {
    title: "New Hope questions we answer before the first visit",
    items: [
      { q: "How far is the office from New Hope?", a: "About nine miles. You are coming to 6200 Excelsior Blvd, Suite 201, Saint Louis Park, on the second floor. Highway 169 to 394, then west, is the usual route; some people come down Highway 100 instead." },
      { q: "Where is City Hall, and when is it open?", a: "The city lists City Hall at 4401 Xylon Ave N, New Hope, MN 55428, 763-531-5100, open 8 a.m.–4:30 p.m. on weekdays. The aquatic park is next door at 4411 Xylon, and it is listed as closed for the season on the city’s page." },
      { q: "What should I mention if the ice arena is my week?", a: "It is at 4949 Louisiana Ave N, with two 200-by-85-foot rinks. Open skating is most Fridays 6:30–8 p.m. and Sundays 4–6 p.m., September through March. The indoor walking track is Monday through Friday, 8 a.m. to 1 p.m., September through mid-March, adults only." },
      { q: "Is the golf course a full 18 holes?", a: "No. The city describes New Hope Village Golf Course as a public nine-hole, par-three course at 8130 Bass Lake Road, a half mile east of Highway 169, with a typical round of about 90 minutes and bunkers on seven holes." },
      { q: "Can I book from New Hope without a referral?", a: "Yes. Call 952-920-7535, say New Hope, and tell us whether Xylon, Louisiana, or Bass Lake Road filled the week. We will look for a weekday morning when one is still open." },
      { q: "If I return, is it with the same doctor?", a: "Yes. A recommended return is with Dr. Levitt, in this same second-floor suite." },
      { q: "When are the outdoor rinks up this winter?", a: "The facilities page lists Hidden Valley, Liberty, and Lions, December 27, 2026 through February 15, 2027, weather permitting, with lights 5–9 p.m. daily. Liberty and Lions also have general skating rinks." },
      { q: "Why does 42nd Avenue matter for a morning appointment?", a: "Garbage and recycling days split at 42nd Avenue — Tuesday south of 42nd, Wednesday north of it — and overnight parking is prohibited from 2 to 6 a.m. After 1-1/2 inches of snow, there is no on-street parking until the street is plowed. If that changes your departure, mention it when you book." },
      { q: "Is there a picnic shelter I should name if that was my week?", a: "Yes. The city lists a picnic pavilion at Civic Center Park, with gas grills, for groups of up to 75. It is on the Xylon civic campus, not at 8130 Bass Lake Road and not at the ice arena. Name the pavilion if that is what filled the week." },
      { q: "When can the hockey enclosures be used as dog parks?", a: "The facilities listing puts dog-park use of the Lions and Liberty hockey enclosures from April through October. That window is not the winter outdoor-rink season of December 27, 2026 through February 15, 2027." },
    ],
  },
  related: {
    title: "Pages New Hope readers often want next",
    links: [
      { href: "/custom-foot-orthotics", label: "Custom foot orthotics", note: "When a skate-park, trail, or golf-course week is clearly a foot issue" },
      { href: "/back-pain-treatments", label: "Back-pain care", note: "A longer page if a Xylon morning or an ice week dominated the month" },
      { href: "/therapeutic-exercise", label: "Therapeutic exercise", note: "Background on choosing work you can reuse in a 4401 lot or at the arena" },
      { href: "/new-patient-center", label: "New patient center", note: "Arriving from Xylon Avenue or Highway 169" },
      { href: "/areas-we-serve/crystal", label: "Crystal", note: "Just east, the city New Hope split from in 1936" },
      { href: "/areas-we-serve/plymouth", label: "Plymouth", note: "Just west, toward 169 and Medicine Lake" },
    ],
  },
  sources: [SRC.newHopeHistory, SRC.newHopeCensus, SRC.newHopeFacilities, SRC.newHopeTrails, SRC.newHopeIce, SRC.newHopeAquatic, SRC.newHopeGolf, SRC.newHopeWelcome],
  cta: {
    title: "Put a New Hope morning on the clinic clock",
    body: "From New Hope, 952-920-7535 is the number. Tell us whether 4401 Xylon, the ice arena on Louisiana, or a round at 8130 Bass Lake Road was the heavier part of the week, and we will look for a weekday morning that still works after a 42nd Avenue start.",
  },
};
