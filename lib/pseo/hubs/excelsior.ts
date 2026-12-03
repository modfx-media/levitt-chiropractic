import type { PseoHub } from "../types";
import { SRC } from "../sources";

export const excelsior: PseoHub = {
  slug: "excelsior",
  heroSubtitle:
    "Excelsior is the south-shore Lake Minnetonka town whose Water Street commercial district is on the National Register of Historic Places, with City Hall at 261 School Avenue and a public beach at The Commons. This suite is at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, a street that happens to share the town’s name, about thirteen miles from Water Street. Come by appointment, not on the way back from lunch.",
  keyFacts: [
    { label: "Distance", value: "About 13 miles to this suite; the town sits about 16 miles southwest of downtown Minneapolis", sourceId: "excelsior-wiki" },
    { label: "City Hall", value: "261 School Avenue, 952-474-5233", sourceId: "excelsior-visitors" },
    { label: "Beach at The Commons", value: "Memorial Day to Labor Day, 7 a.m. to 8 p.m., no lifeguards", sourceId: "excelsior-beaches" },
    { label: "Water Street parking", value: "Two free hours, plate registered, once a day", sourceId: "excelsior-parking" },
  ],
  intro: {
    eyebrow: "Excelsior, on the south shore of Lake Minnetonka",
    title: "A 0.88-square-mile lake town where a quarter of the map is water",
    paragraphs: [
      "Wikipedia puts Excelsior at 0.88 square miles, 0.63 of it land and 0.25 water, at 945 feet, with 2,355 people at the 2020 census, ZIP 55331, incorporated in 1878.[^excelsior-wiki] That is a small place to keep a life in, and most of the people who write to us from there describe it by a street or a shoreline rather than by a neighborhood. The same article says the Water Street commercial district is on the National Register of Historic Places and that the town is a destination for shoppers, boaters and restaurant-goers.[^excelsior-wiki]",
      "The city’s own visitor page lists City Hall at 261 School Avenue, P.O. Box 558, telephone 952-474-5233.[^excelsior-visitors] It also lists the things a lake town sends out-of-town guests to: charter boats, the Minnesota Streetcar Museum, the Minnehaha steamboat, the chamber, the historical society, parking, beaches, and pay-to-dock at the Port of Excelsior.[^excelsior-visitors] If your month was built around any of those, we want to know which.",
      "Wikipedia’s history paragraph says settlers from upstate New York founded the town in 1853, that streetcars served it until 1932 when the line was cut back to Hopkins, and that the old Danceland ballroom hosted the Beach Boys on May 3, 1963.[^excelsior-wiki] None of that is a reason to see us. It is a reason we do not ask you to explain what a Saturday on Water Street feels like.",
      "The office is some thirteen miles away at 6200 Excelsior Blvd, Suite 201, Saint Louis Park. Plan the trip around an appointment you have already made. Water Street parking rules, below, are worth reading before you decide you will fit us in around a morning errand.",
    ],
  },
  atAGlance: {
    title: "Excelsior numbers the town prints for itself",
    items: [
      { label: "City Hall", value: "261 School Avenue, telephone 952-474-5233", sourceId: "excelsior-visitors" },
      { label: "Beach", value: "The Commons, open to the public Memorial Day to Labor Day", sourceId: "excelsior-beaches" },
      { label: "Dock waitlist", value: "Typically about five residential spaces open each year", sourceId: "excelsior-moorings" },
    ],
  },
  figure: {
    src: "/images/chronic-lower-back-pain.jpg",
    alt: "Chiropractic assessment of a patient with lower back pain",
    caption: "A month of loading a boat, standing on Water Street, or sitting in a parked car is easier to work with when you can name it.",
    width: 768,
    height: 512,
  },
  localFacts: {
    title: "Three things Excelsior says about itself that change an exam",
    intro: "Each comes from a page the city or the encyclopedia article published and that answered HTTP 200 on December 2, 2026.",
    cards: [
      {
        title: "Water Street gives two free hours, once a day, and wants your plate",
        body: "The parking page says Water Street is a two-hour free maximum, that you must register your license plate to start the session, that you cannot re-park the same day, and that overnight parking is not allowed from 1 a.m. to 7 a.m.[^excelsior-parking] Second Street gives the first hour free Monday through Friday, 7 a.m. to 5 p.m.; paid parking elsewhere runs seven days a week from 7 a.m. to 1 a.m.[^excelsior-parking] The East Lot and West Parking Ramp are free, with the ramp closed to overnight parking from 2 a.m. to 7 a.m.[^excelsior-parking] A long day on those blocks, stopping and starting between car and curb, is a posture history we listen for.",
        sourceId: "excelsior-parking",
      },
      {
        title: "The public beach is a roped-in strip with no lifeguard",
        body: "The beach is at The Commons, open Memorial Day to Labor Day from 7 a.m. to 8 p.m., swim at your own risk, with no lifeguards, portable restrooms at the end of First Street, and swimming only inside the buoys and ropes.[^excelsior-beaches] The page prohibits glass, inflatable toys, fires, animals and boats in the beach area, and lists Hennepin County water sampling and the Lake Minnetonka Conservation District’s algae monitoring.[^excelsior-beaches] If your summer back pain began carrying a cooler and a folding chair across that grass, say so.",
        sourceId: "excelsior-beaches",
      },
      {
        title: "A residential dock is a waiting list, not a purchase",
        body: "The moorings page says the city has residential docks, buoys, slides and canoe or kayak racks, assigned first to renewals and then to residents in order of application.[^excelsior-moorings] The wait list is described as typically about five spaces opening a year.[^excelsior-moorings] The Lake Minnetonka Conservation District, created under enabling legislation in 1967, has jurisdiction over the lake, with one board member appointed by each of the 14 surrounding cities.[^excelsior-moorings] Hauling a dock in and out each season is its own kind of workload.",
        sourceId: "excelsior-moorings",
      },
    ],
  },
  diagram: {
    title: "Roughly thirteen miles in",
    caption: "A sketch from the Water Street end of town, not a navigation feed.",
    stops: [
      { label: "Water Street, Excelsior", mi: 0, note: "Where the historic district sits" },
      { label: "Lake Minnetonka’s south shore, heading east", mi: 5, note: "Leaving the lake behind" },
      { label: "The mid-metro approach", mi: 11 },
      { label: "6200 Excelsior Blvd, Suite 201, Saint Louis Park", mi: 13, note: "The office, on the street with the town’s name" },
    ],
    legs: ["Off Water Street or School Avenue", "East from the lake", "Into the parking area at the suite"],
  },
  sections: [
    {
      eyebrow: "Boats, lots and the commons",
      title: "What a lake-town week does to a spine",
      paragraphs: [
        "The Excelsior charter boat page says the city is the port of call for commercial charter boat operations, and it lists nine of them, from Al and Alma’s Charter and Lady of the Lake to Paddletap Charter and a kids’ fishing camp.[^excelsior-charter] If you work a boat, or crew for one in July, tell us the lifting, the stance, and the long stretches on one leg.",
        "The pay-to-dock page invites visitors arriving by water to use the public dock at the Port of Excelsior.[^excelsior-dock] A boat day usually ends in a car seat, so we ask how you sit on the drive home as much as what happened on the water.",
      ],
    },
    {
      eyebrow: "Visiting hours, our side",
      title: "The clinic week, read plainly",
      paragraphs: [
        "On Mondays and Thursdays there is a morning block from half past eight to half past eleven and an afternoon block from half past two to half past five. Tuesdays and Fridays are mornings only. Wednesday runs ten to noon. Saturday is by appointment, and Sunday is closed. The number is 952-920-7535.",
        "Because Excelsior’s parking page stops free parking early in some places and runs paid parking until 1 a.m. in others,[^excelsior-parking] we suggest you settle the clinic slot first and then arrange the rest of the day around it.",
      ],
    },
  ],
  process: {
    title: "What happens when a lake-town week comes in the door",
    intro: "No one wants a speech about thirteen miles. A plain list does more.",
    steps: [
      { title: "You tell us what the shoreline asked of you", body: "Dock hauling, a charter shift, a Water Street day, a summer on the beach blanket. Whichever it was, we write it down in your words." },
      { title: "A hands-on exam comes before any device", body: "Dr. Levitt checks how you stand, bend and turn. Only then does he decide whether to adjust, and which of the tools in the suite are worth using." },
      { title: "You leave with a short plan you can keep in a boat house", body: "Two or three movements, a note about how you sit in the car, and a clear sense of what to avoid until the next visit." },
      { title: "The next visit is written down before you walk out", body: "The trip back is easier when the time is already chosen." },
    ],
  },
  comparison: {
    title: "A Water Street errand and a first visit are different jobs",
    intro: "Four lines, drawn from official Excelsior pages, set against how we use them.",
    columns: ["What the town prints", "What it means for the exam"],
    rows: [
      ["Water Street is a two-hour free maximum, plate registered, once a day", "A reason to book a time instead of squeezing us into a parking window."],
      ["The Commons beach has no lifeguard, with swimming inside the buoys", "A story about summer lifting or carrying, not a treatment setting."],
      ["About five dock spaces open a year, per the wait list page", "Boat and dock work is seasonal for most residents; we ask which season."],
      ["City Hall at 261 School Avenue, 952-474-5233", "The civic number. This clinic is 952-920-7535."],
    ],
  },
  whoFor: {
    title: "Who tends to write in from the south shore",
    fitsTitle: "A good match when",
    fits: [
      "Your weeks run through Water Street, The Commons or a boat slip, and the back or neck complaint is following you around.",
      "You can set aside a morning, or a Monday or Thursday after half past two, for the thirteen-mile trip.",
      "You would like one clinician to remember the whole picture each time you come back.",
    ],
    notFitsTitle: "Look elsewhere first when",
    notFits: [
      "You have a fever together with spine pain, weakness that keeps getting worse, or a sudden change in feeling. That needs a medical visit, not a chiropractic one.",
      "You expect a walk-in from a lake errand. Visits here are scheduled.",
      "You need someone to come to the shoreline. The treatment room is in Saint Louis Park.",
    ],
  },
  provider: {
    title: "Dr. Alan Levitt, whether the trip starts on a boat dock or a back street",
    body: "He started practice in 1987 and has been at this Saint Louis Park address since 1999. The history he would rather hear is yours: when the ache arrives, what you were lifting, and whether the lake has anything to do with it.",
  },
  faqs: {
    title: "Questions that come from the Lake Minnetonka south shore",
    items: [
      {
        q: "Is the office in Excelsior?",
        a: "No. The office is at 6200 Excelsior Blvd, Suite 201, Saint Louis Park. The street shares the town’s name, so check the address before you set out. The drive is about thirteen miles.",
      },
      {
        q: "Can I park on Water Street and walk in?",
        a: "Not for this clinic. Water Street is in the lake town and our suite is in Saint Louis Park. The town’s page limits Water Street to two free hours with a registered plate, which is useful to know before you plan the rest of the day.",
      },
      {
        q: "Will the same-day boat or dock work matter?",
        a: "Yes, we ask. Hauling a slip, lifting a boat cover, or steering a charter all get written into the first visit notes, along with how you stand while doing them.",
      },
      {
        q: "What are the clinic days again?",
        a: "Monday and Thursday have mornings and afternoons, Tuesday and Friday are mornings, Wednesday is ten to noon, Saturday is by appointment, and Sunday is closed. Please call 952-920-7535 to confirm a slot.",
      },
      {
        q: "Does anyone from Excelsior’s city hall refer people here?",
        a: "No. City Hall at 261 School Avenue provides civic services. We list its number only so you can tell the two apart.",
      },
    ],
  },
  related: {
    title: "Where Excelsior readers go next",
    links: [
      { href: "/back-pain-treatments", label: "Back pain care", note: "If a dock season or a long drive started it" },
      { href: "/neck-pain", label: "Neck pain care", note: "For a month of looking over a shoulder at a boat or a screen" },
      { href: "/therapeutic-exercise", label: "Therapeutic exercise", note: "Movements that fit a small lake town week" },
      { href: "/new-patient-center", label: "New patient center", note: "What to bring for the first visit" },
      { href: "/areas-we-serve/wayzata", label: "Wayzata", note: "A neighboring Lake Minnetonka city we serve" },
      { href: "/areas-we-serve/shorewood", label: "Shorewood", note: "The next shoreline over" },
    ],
  },
  sources: [
    SRC.excelsiorWiki,
    SRC.excelsiorVisitors,
    SRC.excelsiorParking,
    SRC.excelsiorBeaches,
    SRC.excelsiorMoorings,
    SRC.excelsiorCharter,
    SRC.excelsiorDock,
  ],
  cta: {
    title: "Pick a slot for the drive from Water Street",
    body: "Call 952-920-7535 and tell the front desk which part of your Excelsior week hurts: the dock, the beach, the parking walk or the drive itself. We will find a time that suits your calendar.",
  },
};
