import type { PseoHub } from "../types";
import { SRC } from "../sources";

export const saintAnthony: PseoHub = {
  slug: "saint-anthony",
  heroSubtitle:
    "Saint Anthony Village is officially a two-county city: two-thirds in Hennepin, one-third in Ramsey, with 37th Avenue as the dividing line. Silver Lake Road, Highway 88, and I-35W are the usual ways out. From mid-Village the suite is roughly eight miles away, at 6200 Excelsior Blvd, Suite 201, Saint Louis Park. We keep that drive as a reserved morning, not a quick add-on after a loop around Silver Lake.",
  keyFacts: [
    { label: "Trip from mid-Village", value: "About 8 miles, usually on I-35W, Highway 88, or Silver Lake Road", sourceId: "sa-about" },
    { label: "2020 census", value: "9,257 people", sourceId: "sa-about" },
    { label: "City Hall", value: "3301 Silver Lake Road", sourceId: "sa-profile" },
    { label: "Counties", value: "Two-thirds Hennepin, one-third Ramsey; 37th Avenue is the line", sourceId: "sa-about" },
  ],
  intro: {
    eyebrow: "Saint Anthony Village, on Silver Lake Road",
    title: "A compact Village that sits in two counties, five miles from downtown Minneapolis",
    paragraphs: [
      "The city’s own fun facts list a 2020 census population of 9,257, a land size of 2.35 square miles, and 24.5 miles of city streets[^sa-about]. The same page places the Village five miles northeast of downtown Minneapolis and eight miles northwest of downtown St. Paul, and it names I-35W, County Road D, Highway 88, Highway 280, I-94, Silver Lake Road, and I-694 and Highway 10 via Silver Lake Road as the usual ways in and out[^sa-about]. From mid-Village the suite sits roughly eight miles away, at 6200 Excelsior Blvd, Suite 201, Saint Louis Park.",
      "Wikipedia’s 2020 count matches that 9,257 figure and then splits it: 5,621 people in the Hennepin County part of the city and 3,654 in the Ramsey County part[^sa-wiki]. The official About page says the same split another way: two-thirds of the city is in Hennepin County and one-third is in Ramsey County, with 37th Avenue as the dividing line[^sa-about]. If your week lives on one side of 37th Avenue and not the other, say so. It belongs on the opening chart.",
      "City Hall is at 3301 Silver Lake Road, Saint Anthony Village, MN 55418, telephone 612-782-3301[^sa-profile]. On ordinary weekdays the civic desk is open from eight in the morning until half past four; once the Memorial Day holiday has passed, and until the Labor Day holiday, the hall opens at 7:00 a.m. Monday through Thursday and closes at noon on Fridays[^sa-profile]. Those are city-hall hours, not clinic hours. The suite here still keeps its own weekday windows.",
      "Communities that border the Village, on the official list, are Northeast Minneapolis to the south, Roseville to the east, Columbia Heights to the northwest, and New Brighton to the northeast[^sa-about]. Locals also call it “The Village”[^sa-about]. A day organized around Silver Lake Road is a different load from a day organized around I-35W, and we want that difference on the opening chart.",
    ],
  },
  atAGlance: {
    title: "Village landmarks that belong in the first history",
    items: [
      { label: "City Hall", value: "3301 Silver Lake Road; the civic address most people already know", sourceId: "sa-profile" },
      { label: "Central Park", value: "3503 Silver Lake Road, with a splash deck, skateboard park, and hockey rink", sourceId: "sa-central" },
      { label: "Silverwood Park", value: "2500 County Road E, a Three Rivers park on Silver Lake with a mile-long paved trail", sourceId: "silverwood" },
    ],
  },
  figure: {
    src: "/images/therapeutic-exercise.jpg",
    alt: "Guided therapeutic exercise in the treatment room",
    caption: "The work that leaves with you is chosen for the Village day that was actually loudest — Silver Lake Road, Central Park, or Silverwood — not for a blend of those three days.",
    width: 768,
    height: 512,
  },
  localFacts: {
    title: "Official Village facts we will keep straight",
    cards: [
      {
        title: "The Village voted itself into being on November 20, 1945",
        body: "The official city history records that residents of St. Anthony Township petitioned Hennepin’s board of county commissioners on October 16, 1945, to incorporate, and that an election on November 20, 1945, passed 167 to 57[^sa-history]. The State challenged the vote on the grounds that the township was too rural; the case reached the Minnesota Supreme Court, which upheld the petition on March 15, 1946, and the community became St. Anthony Village[^sa-history]. Those three dates — the petition, the vote, and the court decision — are one civic story, not three different towns.",
        sourceId: "sa-history",
      },
      {
        title: "The township was organized in 1858 and formalized its boundaries in 1861",
        body: "The same official history says the Township of St. Anthony was organized in 1858 and formalized its boundaries in 1861, and that much of that land later became Saint Anthony Village and Northeast Minneapolis[^sa-history]. In 1861 the township still extended to the Mississippi River. By 1887 annexation by Minneapolis had reduced what remained to about 1,087 acres, mostly vegetable production or hog farming[^sa-history]. The 1858 township, the 1887 leftover acreage, and the 1945 Village are three layers on the same map.",
        sourceId: "sa-history",
      },
      {
        title: "The official name on documents is the City of St. Anthony Village",
        body: "In 1973 the Minnesota Legislature required that all municipal designations be changed to “city,” and the official history says the name “City of St. Anthony Village” therefore appears on all official documents[^sa-history]. The city’s About page still uses Saint Anthony Village as the everyday name, and notes that locals also call it “The Village”[^sa-about]. We will use the official Village name in the chart. It does not add a second office.",
        sourceId: "sa-history",
      },
      {
        title: "Two-thirds of the city is in Hennepin County; one-third is in Ramsey",
        body: "The official About page states that two-thirds of the city is in Hennepin County and one-third is in Ramsey County, with 37th Avenue as the dividing line[^sa-about]. Wikipedia’s 2020 split is 5,621 people in the Hennepin part and 3,654 in the Ramsey part, inside the same citywide count of 9,257[^sa-wiki]. If your usual streets sit north or south of 37th Avenue, name that. It is more useful than treating the Village as a single block.",
        sourceId: "sa-about",
      },
      {
        title: "A Ramsey County annexation added about 600 acres, later used for Apache Plaza",
        body: "After incorporation, three sections of the original township that lay in Ramsey County were annexed, adding about 600 acres back to the new Village[^sa-history]. The official history says a large portion of that annexed land was developed into the Apache Plaza Shopping Center in 1961[^sa-history]. The city’s About page now names Silver Lake Village as the retail hub[^sa-about]. If a workday or an errand still lives in that retail stretch, say Silver Lake Village rather than a generic “shopping trip.”",
        sourceId: "sa-history",
      },
      {
        title: "Central Park is at 3503 Silver Lake Road, next to the civic cluster",
        body: "The city’s facility page lists Central Park at 3503 Silver Lake Road, Saint Anthony Village, MN 55418, with a half basketball court, a baseball or softball diamond, a hockey rink, ice skating, a pavilion, picnic areas, a playground, a skateboard park, and a splash deck[^sa-central]. Shelter reservations go through Community Services at 612-706-1166[^sa-central]. A splash-deck afternoon is not a 35W commute, and those two days should not be folded into one story.",
        sourceId: "sa-central",
      },
      {
        title: "Emerald Park sits at 3925 Macalaster Drive and keeps a soccer field",
        body: "Emerald Park is listed at 3925 Macalaster Drive, Saint Anthony Village, MN 55418[^sa-emerald]. Its published features overlap some of Central Park’s — a half basketball court, a baseball or softball diamond, a hockey rink, ice skating, picnic areas, a playground, and a splash deck — and then add a soccer field, without the skateboard park or pavilion called out on the Central Park page[^sa-emerald]. If you used Emerald Park, say Macalaster Drive. It is not a substitute for 3503 Silver Lake Road.",
        sourceId: "sa-emerald",
      },
      {
        title: "Silverwood Park is at 2500 County Road E, on Silver Lake",
        body: "The Three Rivers listing for Silverwood Park puts it at 2500 County Road E, St. Anthony, MN 55421, main number 763-694-7707[^silverwood]. Park hours are 5:00 a.m. to 10:00 p.m. daily; the visitor center is open 9:00 a.m. to 5:00 p.m. daily[^silverwood]. The park page describes a mile-long paved trail, an art gallery in the visitor center, a café, canoe and kayak rentals in the warmer months, two accessible fishing piers, and an outdoor performance space[^silverwood]. A trail or gallery hour at Silverwood is a different week than a sit on Highway 88.",
        sourceId: "silverwood",
      },
      {
        title: "The Village is a GreenStep City Level 5 and a Tree City USA",
        body: "The official Community Profile says the city has received the League of Minnesota Cities “City of Excellence Award,” is a GreenStep City Level 5 through a voluntary Minnesota Pollution Control Agency program, and is a Tree City USA[^sa-profile]. Those designations describe how the city presents itself. They do not change the exam, and they are not a reason to invent a “green commute” story if your week was actually I-35W.",
        sourceId: "sa-profile",
      },
      {
        title: "Salo, Finland, has been the sister city for more than thirty years",
        body: "The city’s sister-city page records an over-30-year relationship between St. Anthony, Minnesota, and Salo, Finland, including a Minneapolis reception at which a councilmember presented a proclamation that also congratulated Finland on 100 years of independence[^sa-sister]. Wikipedia adds that the Village dedicated Salo Park to that sister city on June 8, 2006, in the Silver Lake Village development[^sa-wiki]. If a walk or a gathering at Salo Park occupied the calendar, mention Salo Park rather than only the shopping streets around it.",
        sourceId: "sa-sister",
      },
      {
        title: "The independent K-12 district keeps its desk at 3303 33rd Avenue Northeast",
        body: "The St. Anthony-New Brighton Public Schools homepage puts the district desk at 3303 33rd Avenue Northeast, inside the Village, ZIP 55418, and prints the telephone as 612-706-1000, with the desk open from 7:30 in the morning until 4:00 in the afternoon[^isd282]. The schools named on that homepage are Wilshire Park Elementary, St. Anthony Middle School, and St. Anthony Village High School[^isd282]. A morning drop-off at that desk is a different Village day from a trail hour at Silverwood.",
        sourceId: "isd282",
      },
      {
        title: "The fire station is at 3505 Silver Lake Road, with a published 2-minute-28-second average response",
        body: "The Community Profile lists the St. Anthony Fire Department at 3505 Silver Lake Road, telephone 612-782-3400, and says the department averages a 2 minute 28 second response rate, with a 24-hour fire and rescue team of full and paid-on-call professionals[^sa-profile]. The police department is listed at 3301 Silver Lake Road, telephone 612-782-3350, and the same profile notes that the 24-hour police protection also serves Lauderdale and Falcon Heights[^sa-profile]. Those are civic facts, not a second clinic, and they explain why Silver Lake Road can feel busy even on a short Village trip.",
        sourceId: "sa-profile",
      },
      {
        title: "The city owns two municipal liquor stores, one of them in Silver Lake Village",
        body: "The Community Profile lists two city-owned off-sale liquor stores: the Marketplace Store at 2700 Highway 88, 612-782-3451, and the Silver Lake Village Store at 2602 39th Avenue NE, 612-782-3452, and says the stores fund large equipment purchases and reduce the tax burden[^sa-profile]. If an errand on Highway 88 or 39th Avenue is part of the week that left you stiff, name the store street rather than a vague “Village stop.”",
        sourceId: "sa-profile",
      },
      {
        title: "Francis A. Gross Public Golf Course is named on the official amenities list",
        body: "The city’s About page attributes the Village’s character in part to Silver Lake, Francis A. Gross Public Golf Course, Silver Lake Village, parks, bike trails, and a K-12 independent school district[^sa-about]. We mention the golf course only so a round or a walk there is described accurately. It is not a treatment location, and the exam itself is still in the Saint Louis Park suite.",
        sourceId: "sa-about",
      },
      {
        title: "Several township family names still appear on Village street signs",
        body: "Minutes from township meetings held between 1858 and 1945, the official history says, contain names of families prominent in the township, including Rankin, Kenzie, Pahl, Ramberg, McInnis, Partridge, Daniels, Lemke, and Hertog, and many of those families are remembered on Village street signs[^sa-history]. If the street you actually live or walk on is one of those names, say the street. It is a clearer starting map than “somewhere in the Village.”",
        sourceId: "sa-history",
      },
      {
        title: "The council is five members and meets the second and fourth Tuesdays at 7:00 p.m.",
        body: "The Community Profile describes Saint Anthony Village as a Statutory B city with a five-member City Council that sets policy and delegates administration to a city manager[^sa-profile]. The Mayor and City Council page says regular business meetings begin at 7:00 p.m. on the second and fourth Tuesday of each month in the City Hall Council Chambers at 3301 Silver Lake Road[^sa-council]. A late Tuesday council night is a different Village week than a Saturday at Central Park.",
        sourceId: "sa-council",
      },
      {
        title: "From 1946 to 1965 the Village grew quickly off the remaining farm acreage",
        body: "The official history says that from 1946 to 1965 the population of St. Anthony Village grew very quickly, with many residents leaving farming, and the earliest Village councils spent much of their energy on land-use planning, capital improvements for sewer and water lines, water-production facilities, and street construction[^sa-history]. That postwar burst explains how tightly the Village streets were laid out. It does not change the exam, and it is not a reason to treat 3301 Silver Lake Road as a second clinic.",
        sourceId: "sa-history",
      },
      {
        title: "The city is updating its 2050 Comprehensive Plan",
        body: "The official homepage currently leads with a 2050 Comprehensive Plan Development Update, and says the city is updating its 2050 Comprehensive Plan, which will guide how the community grows and evolves over the next 20 years[^sa-home]. If a planning meeting or a comment on that update occupied the calendar, mention the 2050 Comprehensive Plan update. It is a civic calendar mark, not a second clinic.",
        sourceId: "sa-home",
      },
      {
        title: "A three-year city-wide water-meter replacement is underway, starting north of 33rd Avenue NE",
        body: "The same homepage says a City-Wide Water Meter Replacement Project is underway, that all meters will be upgraded, and that the contractor is HydroCorp[^sa-home]. The three-year project begins with notifications sent to all commercial properties and residences north of 33rd Avenue NE[^sa-home]. A meter-appointment morning on that side of 33rd Avenue is a different Village day from a trail hour at Silverwood.",
        sourceId: "sa-home",
      },
      {
        title: "Water Tower Park and Trillium Park are named on the official homepage alongside Central Park",
        body: "The official homepage’s popular-links and park list names Water Tower Park and Trillium Park together with Central Park and City Hall Fountains[^sa-home]. If you walked Water Tower Park or Trillium Park, say that name. Those grounds are not interchangeable with Central Park at 3503 Silver Lake Road or with Silverwood at 2500 County Road E.",
        sourceId: "sa-home",
      },
      {
        title: "Al Forsythe’s annexation petition is what prompted the 1945 incorporation vote",
        body: "The official city history says that after World War II, Al Forsythe, a realtor and developer, found a property in the area of St. Anthony Boulevard and petitioned to have it annexed into the City of Minneapolis in order to gain city water and sewer service[^sa-history]. Instead, on October 16, 1945, residents of the township petitioned to incorporate, and the November 20 vote followed[^sa-history]. The Forsythe annexation attempt and the incorporation petition are two moves on the same 1945 map, not two different towns.",
        sourceId: "sa-history",
      },
      {
        title: "Apache Plaza opened in October 1961 as the tenth indoor shopping mall in the United States",
        body: "Wikipedia records that Saint Anthony was the home of Apache Plaza, the tenth indoor shopping mall in the United States, which opened in October 1961 and was demolished in 2004, later replaced by Silver Lake Village[^sa-wiki]. The official history already places Apache Plaza on the Ramsey County acreage annexed after incorporation[^sa-history]. If a workday or an errand now lives in Silver Lake Village, that 1961–2004 mall history is background, not a second address for the exam.",
        sourceId: "sa-wiki",
      },
      {
        title: "Wikipedia’s 2022 estimate is 10,124, and the Village motto is “A Village Within the City”",
        body: "Wikipedia lists a 2022 population estimate of 10,124 for Saint Anthony, above the official 2020 count of 9,257 already used on this page, and it records the city’s motto as “A Village Within the City”[^sa-wiki]. The same page names Wendy Webster as mayor and lists smaller city parks that include Silver Point Park, alongside Emerald Park and Trillium Park[^sa-wiki]. If an errand or a walk lived at Silver Point rather than at Central Park or Silverwood, name Silver Point. Those Wikipedia marks belong in a Village fact sheet; they do not add a second exam address.",
        sourceId: "sa-wiki",
      },
      {
        title: "St. Anthony Shopping Center was Minnesota’s first strip mall and was owned by the Batista family of Cuba",
        body: "Built in the 1950s, the St. Anthony Shopping Center was Minnesota’s first strip mall and was owned by the Batista family of Cuba[^sa-wiki]. That center is a separate place from Apache Plaza, the tenth indoor U.S. mall, which opened in October 1961, was demolished in 2004, and was later replaced by Silver Lake Village[^sa-wiki]. Wikipedia’s historical population table also lists 1,406 residents in 1950, 5,084 in 1960, 9,239 in 1970, 7,981 in 1980, 8,012 in 2000, and 8,226 in 2010, before the 2020 count of 9,257[^sa-wiki]. If a week lived at the older strip center rather than in Silver Lake Village, name the center you actually used.",
        sourceId: "sa-wiki",
      },
    ],
  },
  diagram: {
    title: "An eight-mile trip from the Village",
    caption: "Approximate, from mid-Village. Silver Lake Road, Highway 88, and I-35W are the routes the city itself names.",
    stops: [
      { label: "Mid-Village, near Silver Lake Road", mi: 0, note: "Two counties, one city" },
      { label: "I-35W, Highway 88, or Silver Lake Road", mi: 3, note: "The official access list" },
      { label: "Toward Excelsior Boulevard", mi: 7 },
      { label: "The second-floor suite", mi: 8, note: "6200 Excelsior Blvd, Suite 201" },
    ],
    legs: ["Out of the Village", "South or west toward the boulevard", "Last turn into the lot"],
  },
  sections: [
    {
      eyebrow: "Silver Lake Road, Central Park, or the trail at Silverwood",
      title: "Tell us which Village day was actually loudest",
      paragraphs: [
        "People who drive in from Saint Anthony Village often describe one of three patterns. One is a stiff neck after I-35W or Highway 88. Another is a hip or lumbar issue that shows up after a stop at Central Park at 3503 Silver Lake Road, Emerald Park on Macalaster Drive, or the mile-long paved path at Silverwood. A third is a cluster of short stops — a drop-off at 3303 33rd Avenue NE, or an errand in Silver Lake Village — rather than a single freeway run. We choose the two movements for the pattern you actually had, not an average of the three.",
        "If a path, a golf walk, or a parking-lot stride is clearly coming from the feet, we may talk about {custom foot orthotics|/custom-foot-orthotics}. If it is not, that subject stays closed. {Therapeutic exercise|/therapeutic-exercise} is background reading only. Whatever pair goes home with you is the pair you already practiced in the room.",
      ],
    },
    {
      eyebrow: "Something you can still do after you turn back onto Silver Lake Road",
      title: "A brief pause off I-35W, or one at the Silverwood entrance",
      paragraphs: [
        "For a freeway-heavy week we often teach a short cervical nod you can use after leaving I-35W, together with a thoracic press you can do while still buckled in. For a Silverwood or Central Park week the usual pair is a hip hinge done at the lot, before the path starts. You will already have performed both here. If another visit is warranted, we first look for an early window that does not collide with the later pickup on 33rd Avenue.",
      ],
    },
  ],
  process: {
    title: "How we schedule an eight-mile trip from the Village",
    steps: [
      { title: "Pick a morning on this office’s clock when you can", body: "Tuesday and Friday keep only the early block, 8:30 a.m. through 11:30 a.m. Wednesday is a two-hour mid-morning clock, 10:00 a.m. to 12:00 p.m. Monday and Thursday add a later window that opens at 2:30 p.m. and closes at 5:30 p.m. A Saturday slot is booked only when a weekday will not work. Sunday the office stays closed." },
      { title: "Tell us whether the week lived on Silver Lake Road, 37th Avenue, Central Park, or Silverwood", body: "Which side of 37th Avenue you start from, and whether the loud month was I-35W, Central Park at 3503 Silver Lake Road, or Silverwood at 2500 County Road E, is more useful than a Village-only label. We can email the intake forms so the paperwork is already finished when you arrive." },
      { title: "The exam begins by watching the motion you described", body: "After we tell you what that motion showed, hands-on care is used only if it belongs. Nothing printed goes home unless you have already performed it in this room." },
      { title: "Before you head back to the Village, you will know if a second trip is warranted", body: "The I-35W pause and the Silverwood-lot hinge are the two movements you already performed here. We will say, before you return to Silver Lake Road, whether coming back is justified." },
    ],
  },
  comparison: {
    title: "Does an eight-mile drive from the Village make sense as the first visit?",
    columns: ["The Village week you are describing", "Is this suite a sensible first stop?"],
    rows: [
      ["A stiff neck or mid-back after I-35W or Highway 88, or after Central Park, Emerald Park, or Silverwood", "Yes. Beginning here is a sensible use of those eight miles."],
      ["A fall already in the file of the clinician following it, or a bone-health record already open in a different office", "Stay with that clinician first."],
      ["One leg that suddenly loses strength, or a tight chest when air will not come easily", "That is emergency care. Do not use the Village-to-boulevard drive as the opening move."],
    ],
    note: "If your week matches none of those rows, call 952-920-7535 from the Village before you get on I-35W.",
  },
  whoFor: {
    title: "Village weeks we already know how to sort through",
    fitsTitle: "The eight miles are usually worth booking",
    notFitsTitle: "Skip the boulevard and go elsewhere first",
    fits: [
      "Neck stiffness or a mid-back ache after I-35W, Highway 88, or Silver Lake Road",
      "A hip or lumbar flare after time at Central Park, Emerald Park, or the mile-long trail at Silverwood",
      "A school-morning drop-off at 3303 33rd Avenue NE, or a cluster of errands in Silver Lake Village",
      "Someone who will put the drive from the Village on the calendar as its own morning, not a gap between 37th Avenue and County Road E",
    ],
    notFits: [
      "Loss of bladder or bowel control that started suddenly",
      "Back pain that arrived together with a fever that has no explanation you already know",
      "Unexplained weight loss over the past several weeks",
    ],
  },
  provider: {
    title: "One physician after you leave Silver Lake Road",
    body: "The practice has a single physician, Dr. Levitt. A later visit from Saint Anthony Village is with him again, not with a substitute in that same room.",
  },
  faqs: {
    title: "Questions Village drivers ask before they book",
    items: [
      { q: "How long does the drive from the Village usually take in miles?", a: "Roughly eight miles, arriving at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, on the second floor. The city’s own access list includes I-35W, Highway 88, and Silver Lake Road." },
      { q: "Which county is the Village in?", a: "Both. The official About page says two-thirds of the city is in Hennepin County and one-third is in Ramsey County, with 37th Avenue as the dividing line. Wikipedia’s 2020 split is 5,621 people in the Hennepin part and 3,654 in the Ramsey part." },
      { q: "Which clinic windows should a Village driver aim for?", a: "Tuesday and Friday keep only the early block, 8:30 a.m. through 11:30 a.m. Wednesday is a two-hour mid-morning clock, 10:00 a.m. to 12:00 p.m. Monday and Thursday add a later window that opens at 2:30 p.m. and closes at 5:30 p.m. A Saturday slot is booked only when a weekday will not work. Sunday the office stays closed." },
      { q: "Do I need a referral to make an appointment?", a: "You do not. Call 952-920-7535, mention Saint Anthony Village, and we will look for a morning that does not collide with the later pickup on 33rd Avenue." },
      { q: "Will a follow-up be with a different clinician?", a: "No. If we recommend a return, Dr. Levitt sees you again, in the room you already used." },
      { q: "Are Central Park and Emerald Park the same grounds?", a: "They are not. Central Park is at 3503 Silver Lake Road and includes a skateboard park and a pavilion. Emerald Park is at 3925 Macalaster Drive and includes a soccer field. Please name the one you actually used." },
      { q: "Is Silverwood a city park?", a: "No. Silverwood is a Three Rivers Park District park at 2500 County Road E, St. Anthony, MN 55421. It is open 5:00 a.m. to 10:00 p.m. daily, with a visitor center from 9:00 a.m. to 5:00 p.m., and it has a mile-long paved trail on Silver Lake. That is a different place from Central Park." },
      { q: "When did the Village legally become a village?", a: "Residents petitioned on October 16, 1945, voted 167 to 57 on November 20, 1945, and the Minnesota Supreme Court upheld the incorporation on March 15, 1946. In 1973 the official name on documents became the City of St. Anthony Village." },
    ],
  },
  related: {
    title: "Other pages Village readers often open next",
    links: [
      { href: "/custom-foot-orthotics", label: "Custom foot orthotics", note: "If a Silverwood path or a park-lot stride is clearly coming from the feet" },
      { href: "/back-pain-treatments", label: "Back-pain care", note: "A longer page when the low back ran most of the month" },
      { href: "/therapeutic-exercise", label: "Therapeutic exercise", note: "Background reading on movements you can reuse after an I-35W sit" },
      { href: "/new-patient-center", label: "New patient center", note: "Arrival notes if you are driving in from Silver Lake Road or I-35W" },
      { href: "/areas-we-serve/columbia-heights", label: "Columbia Heights", note: "Immediately northwest of the Village" },
      { href: "/areas-we-serve/lauderdale", label: "Lauderdale", note: "Also covered by the Village police department, per the official profile" },
    ],
  },
  sources: [SRC.saintAnthonyWiki, SRC.saHome, SRC.saHistory, SRC.saAbout, SRC.saProfile, SRC.saCouncil, SRC.saSister, SRC.saCentral, SRC.saEmerald, SRC.silverwood, SRC.isd282],
  cta: {
    title: "Reserve the eight-mile drive from Saint Anthony Village",
    body: "Call 952-920-7535 if you are driving from Saint Anthony Village. Name Silver Lake Road, 37th Avenue, Central Park, or Silverwood if that is what filled the month, and we will look for a morning that does not collide with the later Village school run.",
  },
};
