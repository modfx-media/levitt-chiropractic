import type { ServedCity } from "@/lib/areasData";
import type { PseoService } from "@/lib/pseoServices";

export type KeptFaq = { q: string; a: string };

export type KeptCityServiceCopy = {
  introEyebrow: string;
  introTitle: string;
  introLead: string;
  introSupport: string;
  introLocal: string;
  whoBody: string;
  visitRunBody: string;
  notForBody: string;
  faqs: KeptFaq[];
};

const MINNEAPOLIS: Record<string, KeptCityServiceCopy> = {
  "functional-medicine": {
    introEyebrow: "Minneapolis · a lab-informed plan, not a stack of pills",
    introTitle: "Functional medicine for Minneapolis patients who want the 'why'",
    introLead:
      "Minneapolis patients often arrive with a long list of normal labs and a week that still does not feel normal. Functional medicine, in this clinic, is a structured look at the chemistry and habits sitting underneath a stubborn musculoskeletal complaint — sleep, meals grabbed between meetings, and the pattern of flares — not a substitute for your internist.",
    introSupport:
      "Dr. Alan Levitt uses that work to decide whether nutrition, a supplement, or a change in daily load should sit beside the hands-on plan. It is offered when the exam suggests chemistry is part of the story. It is not a second waiting room for every Minneapolis resident who searched the term.",
    introLocal:
      "The office is at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, about five miles west of downtown Minneapolis. People who work near the lakes or in a downtown tower usually pick a mid-morning or early-afternoon slot so the drive on I-394 or 94 is predictable. Call 952-920-7535 if you want to know whether this visit type is even the right first step.",
    whoBody:
      "A fit when fatigue, gut irregularity, or a recovery that stalls after ordinary adjustments keeps showing up in the same Minneapolis week. Also a fit when you already have labs and want them read against how you actually eat and sleep, not against a generic protocol.",
    visitRunBody:
      "We start with the history and the musculoskeletal exam, then decide whether labs or a nutrition plan would change care. You leave knowing what is chiropractic, what is chemistry, and what still belongs with your primary physician.",
    notForBody:
      "This is not an emergency room, an endocrine clinic, or a place to abandon a medication your physician prescribed. Unexplained weight loss, night sweats, or a new neurologic change need a medical workup first.",
    faqs: [
      {
        q: "Is functional medicine in Minneapolis a replacement for my regular doctor?",
        a: "No. At Levitt Chiropractic it is a conservative, exam-led look at habits and chemistry that may be feeding a spine or joint problem. Your internist or specialist stays in the picture, especially for prescriptions and disease management.",
      },
      {
        q: "Do I need to live in Minneapolis to book this?",
        a: "No. The clinic is in Saint Louis Park. We see Minneapolis residents because the drive is short, not because the service is limited to a city line. If you already have a city hub page, start there and mention the chemistry questions at the visit.",
      },
      {
        q: "Will I be sold a large supplement package on the first visit?",
        a: "No. If a supplement would change the plan, we say why and we start small. If the exam does not support it, we leave it alone.",
      },
      {
        q: "How is this different from the main functional medicine page?",
        a: "The main service page explains the method. This page is for Minneapolis patients who want the local logistics — the drive, the appointment timing, and how the visit is framed around a Twin Cities week.",
      },
    ],
  },
  cryotherapy: {
    introEyebrow: "Minneapolis · targeted cold, not a freeze chamber",
    introTitle: "Cryotherapy for Minneapolis strains and flares",
    introLead:
      "When a Minneapolis patient walks in with a hot, swollen joint after a long lakes-path weekend or a sudden lift at home, targeted cold is often part of the first visit. In this clinic, cryotherapy means a well-placed ice pack for a measured 15–20 minutes — not a social-media whole-body chamber.",
    introSupport:
      "Dr. Levitt uses cold on the tissue that is actually irritated, often on the same day as an adjustment or cold laser, then sends you home with a protocol that will not damage skin. Heat is not automatically “better after 48 hours”; the exam decides.",
    introLocal:
      "From most Minneapolis neighborhoods the clinic is a short hop west to 6200 Excelsior Blvd, Suite 201, Saint Louis Park. If the flare started after a walk around Bde Maka Ska or Cedar Lake, say so — the surface, the distance, and when it tightened all change what we ice and for how long. Phone 952-920-7535.",
    whoBody:
      "New, angry tissue in the first days after a strain, or a flare on top of a longer back or knee problem. A poor fit if you came in hoping for a spa freeze and no exam.",
    visitRunBody:
      "We confirm the region, apply cold for a limited time, and pair it with whatever else the exam supports that day. You leave with timing, padding, and a clear stop rule if the skin goes numb.",
    notForBody:
      "Cold is the wrong tool over poor circulation, over skin you cannot feel, or on an area we have not examined. Redness with fever is not a “ice it at home” story.",
    faqs: [
      {
        q: "Do you have a whole-body cryotherapy chamber in Minneapolis?",
        a: "No. Levitt Chiropractic uses targeted ice-pack cryotherapy in the Saint Louis Park office. The goal is to calm a specific region, not to cool the entire body for a trend.",
      },
      {
        q: "Can I just ice at home after a Minneapolis lakes walk?",
        a: "Often yes, once we have shown you where and for how long. If the pain is new, you cannot bear weight, or the joint looks infected, get an exam first.",
      },
      {
        q: "Is this the same as the ice-pack cryotherapy page?",
        a: "They are related tools. This page is the Minneapolis-specific guide for people who searched cryotherapy by name. The ice-pack page stays on the main service site; we will not keep a second thin city copy of it.",
      },
      {
        q: "How far is the clinic from downtown Minneapolis?",
        a: "About five miles to 6200 Excelsior Blvd, Suite 201, Saint Louis Park. Most people use I-394 or surface streets through the west-side neighborhoods. Call 952-920-7535 if you want help picking a time that avoids the worst of the commute.",
      },
    ],
  },
  "cold-laser-therapy": {
    introEyebrow: "Minneapolis · a quiet tool inside a plan",
    introTitle: "Cold laser therapy for Minneapolis desk and tendon problems",
    introLead:
      "Cold laser, in this office, is a low-level light session aimed at stubborn tendon or joint irritation. Minneapolis patients who sit through a downtown or campus day often ask for it after an adjustment helped for a day and then faded. You may feel little during the session; the test is whether guarding and range change afterward.",
    introSupport:
      "Dr. Levitt does not sell laser as a standalone miracle. Acute problems sometimes get a short cluster of visits. Longer cases take longer. We stop if the exam is not moving.",
    introLocal:
      "Sessions happen at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, a short drive west of Minneapolis. If your aggravator is a laptop on a kitchen table or a standing shift in a skyway-adjacent office, bring that detail — it changes how we use the laser and what you do between visits. 952-920-7535.",
    whoBody:
      "Stubborn tendon, joint, or spinal irritation where a non-drug, non-heat stimulus makes sense, especially when the Minneapolis workday keeps reloading the same tissue.",
    visitRunBody:
      "Laser is scheduled as part of a visit, not a separate product line. We treat the region the exam identified, then recheck motion. Home advice is specific — not a generic “move more.”",
    notForBody:
      "Not over the eyes, not over a known cancer in the field, and not a substitute for imaging when red flags are present. We will say no if the story is not a laser case.",
    faqs: [
      {
        q: "Does cold laser hurt?",
        a: "Most people feel little or nothing during the session. The decision to continue is based on the follow-up exam, not on a sensation in the room.",
      },
      {
        q: "Can I get cold laser therapy in Minneapolis itself?",
        a: "The clinic is in Saint Louis Park, about five miles west of downtown Minneapolis. This page exists because people search the Minneapolis term; the visits still happen at 6200 Excelsior Blvd, Suite 201.",
      },
      {
        q: "How many sessions will I need?",
        a: "It depends on whether the problem is recent or has been reloading for months. We would rather stop early than keep a plan that is not changing the exam.",
      },
      {
        q: "Is this the same as a hot laser used in surgery?",
        a: "No. This is a low-level, non-surgical light therapy used as one tool in a conservative plan. It does not cut or cauterize tissue.",
      },
    ],
  },
  "custom-foot-orthotics": {
    introEyebrow: "Minneapolis · from the ground up, only when the exam says so",
    introTitle: "Custom foot orthotics for Minneapolis walkers and standing workers",
    introLead:
      "Minneapolis is a walking city in the months the sidewalks allow it, and a standing-or-skyway city when they do not. Custom foot orthotics come up when heel pain, a plantar-fascia pull, or a low-back pattern keeps returning in the same gait — not because every sore foot needs a device.",
    introSupport:
      "Dr. Levitt looks at stance, shoes, and how the spine is compensating. If a custom device is the right lever, it is made for your foot, not pulled from a rack. An over-the-counter insert is cheaper and often the wrong shape.",
    introLocal:
      "Fitting and the related exam happen at 6200 Excelsior Blvd, Suite 201, Saint Louis Park. If most of your miles are around the Chain of Lakes, on a warehouse floor, or in dress shoes through a downtown week, say which one — the device and the shoe advice change with the surface. Call 952-920-7535.",
    whoBody:
      "Heel pain, fascia irritation, knee tracking that started in the feet, or a low-back complaint that returns in the same walk. Curious about heel spurs: we can often calm the tissue and the mechanics; we cannot sand a spur off the bone.",
    visitRunBody:
      "Stance and gait first, then a decision. If we prescribe a custom pair, you will know why a stock insert was not enough and what to expect while you adapt.",
    notForBody:
      "A suspected fracture, an active infection, or a foot that needs a surgeon first. Orthotics also will not fix a hip problem that is not coming from the ground up.",
    faqs: [
      {
        q: "Can I just buy inserts in Minneapolis and skip the exam?",
        a: "You can buy them. They are often the wrong shape for the problem we actually see. The useful step is an exam that decides whether a custom device would change the load.",
      },
      {
        q: "Do custom orthotics help heel spurs?",
        a: "They can reduce the irritation around a spur by changing how the foot loads. They do not remove the spur. New, hot, or non-weight-bearing heel pain needs an exam, not a promise.",
      },
      {
        q: "Will I have to wear them on every lakes walk?",
        a: "Wear instructions depend on the shoe and the surface. We would rather have you use them in the shoes that actually aggravate you than in a pair you never wear.",
      },
      {
        q: "Where are they fitted?",
        a: "At Levitt Chiropractic in Saint Louis Park, 6200 Excelsior Blvd, Suite 201. This page is the Minneapolis-specific guide for people who searched “custom orthotics minneapolis.”",
      },
    ],
  },
  "back-pain-treatments": {
    introEyebrow: "Minneapolis · the desk-plus-commute lumbar pattern",
    introTitle: "Back pain treatment for Minneapolis commuters and lifters",
    introLead:
      "The Minneapolis back-pain pattern we see most often is not a single dramatic injury. It is a week of sitting, a tight drive on 94 or 35W, and a weekend lift that finally “goes.” Sciatica and a suspected disc bulge show up in that same story. This page is the local guide for that pattern; the full method lives on the main back-pain treatments page.",
    introSupport:
      "Dr. Levitt’s first job is to decide whether the driver is a joint, a disc, a hip, or simple deconditioning, and whether this is even a chiropractic case. Imaging is used when it would change the plan, not as a default souvenir.",
    introLocal:
      "Care is delivered at 6200 Excelsior Blvd, Suite 201, Saint Louis Park, about five miles west of downtown Minneapolis. Tell us whether your aggravator is a standing desk that you do not actually use, a long I-94 sit, or a one-time lift — the first-visit plan changes with that detail. 952-920-7535.",
    whoBody:
      "Desk-plus-commute lumbar pain, a weekend lift that tightened, or radiating pain that sounds like sciatica and still belongs in a conservative exam. Acute or chronic; the exam chooses the mix.",
    visitRunBody:
      "History and a hands-on exam, a clear statement of what we think the driver is, and two or three things to do before the next visit. You should leave knowing what would make us change our mind.",
    notForBody:
      "Progressive weakness, saddle numbness, or a change in bowel or bladder function is an emergency, not an adjustment. Fever plus back pain is not “just a strain.”",
    faqs: [
      {
        q: "Can a chiropractor in your clinic help sciatica from Minneapolis?",
        a: "Often, when the story and exam point to a mechanical cause we can treat conservatively. Numbness, progressive weakness, or bowel or bladder change is a different pathway and may need urgent medical care first.",
      },
      {
        q: "I think I herniated a disc. Should I still come in?",
        a: "Many disc-related complaints are still treated conservatively after a careful exam. If you have red-flag symptoms, start with urgent medical care. If you do not, we can often look at the case and tell you honestly whether we are the right first step.",
      },
      {
        q: "Do I need an MRI before the first visit?",
        a: "Not automatically. We image when the result would change what we do. A film you already have is useful; bring it.",
      },
      {
        q: "Is the clinic in Minneapolis?",
        a: "The office is in Saint Louis Park, a short drive west of Minneapolis, at 6200 Excelsior Blvd, Suite 201. This page exists because people search for back-pain, sciatica, and disc care with a Minneapolis term.",
      },
    ],
  },
};

export function getKeptCityServiceCopy(
  citySlug: string,
  serviceSlug: string,
): KeptCityServiceCopy | null {
  if (citySlug !== "minneapolis") return null;
  return MINNEAPOLIS[serviceSlug] ?? null;
}

export function keptCityServiceFaqs(
  city: ServedCity,
  service: PseoService,
): KeptFaq[] | null {
  return getKeptCityServiceCopy(city.slug, service.slug)?.faqs ?? null;
}
