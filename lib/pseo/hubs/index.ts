import type { PseoHub } from "../types";
import { edina } from "./edina";
import { hopkins } from "./hopkins";
import { mendotaHeights } from "./mendota-heights";
import { minnetonkaBeach } from "./minnetonka-beach";
import { northOaks } from "./north-oaks";
import { osseo } from "./osseo";
import { goldenValley } from "./golden-valley";
import { minneapolis } from "./minneapolis";
import { richfield } from "./richfield";
import { minnetonka } from "./minnetonka";
import { robbinsdale } from "./robbinsdale";
import { saintLouisPark } from "./saint-louis-park";
import { bloomington } from "./bloomington";
import { saintPaul } from "./saint-paul";
import { roseville } from "./roseville";
import { fridley } from "./fridley";
import { mapleGrove } from "./maple-grove";
import { springLakePark } from "./spring-lake-park";
import { wayzata } from "./wayzata";
import { maplewood } from "./maplewood";
import { falconHeights } from "./falcon-heights";
import { eagan } from "./eagan";
import { orono } from "./orono";
import { excelsior } from "./excelsior";
import { tonkaBay } from "./tonka-bay";
import { longLake } from "./long-lake";
import { burnsville } from "./burnsville";
import { lauderdale } from "./lauderdale";
import { columbiaHeights } from "./columbia-heights";
import { ardenHills } from "./arden-hills";
import { shoreview } from "./shoreview";
import { savage } from "./savage";
import { brooklynPark } from "./brooklyn-park";
import { chanhassen } from "./chanhassen";
import { edenPrairie } from "./eden-prairie";
import { plymouth } from "./plymouth";
import { brooklynCenter } from "./brooklyn-center";
import { crystal } from "./crystal";
import { newHope } from "./new-hope";
import { saintAnthony } from "./saint-anthony";
import { newBrighton } from "./new-brighton";
import { westSaintPaul } from "./west-saint-paul";
import { deephaven } from "./deephaven";
import { moundsView } from "./mounds-view";
import { shorewood } from "./shorewood";
import { southSaintPaul } from "./south-saint-paul";
import { vadnaisHeights } from "./vadnais-heights";
import { northSaintPaul } from "./north-saint-paul";

const HUBS: Record<string, PseoHub> = Object.fromEntries(
  [
    edina,
    hopkins,
    mendotaHeights,
    minnetonkaBeach,
    northOaks,
    osseo,
    goldenValley,
    minneapolis,
    richfield,
    minnetonka,
    robbinsdale,
    saintLouisPark,
    bloomington,
    saintPaul,
    roseville,
    fridley,
    mapleGrove,
    springLakePark,
    wayzata,
    maplewood,
    falconHeights,
    eagan,
    orono,
    excelsior,
    tonkaBay,
    longLake,
    burnsville,
    lauderdale,
    columbiaHeights,
    ardenHills,
    shoreview,
    savage,
    brooklynPark,
    chanhassen,
    edenPrairie,
    plymouth,
    brooklynCenter,
    crystal,
    newHope,
    saintAnthony,
    newBrighton,
    westSaintPaul,
    deephaven,
    moundsView,
    shorewood,
    southSaintPaul,
    vadnaisHeights,
    northSaintPaul,
  ].map((h) => [h.slug, h]),
);

/** Rewritten hubs only; every other city keeps its existing template. */
export function getPseoHub(slug: string): PseoHub | undefined {
  return HUBS[slug];
}

export const pseoHubSlugs = Object.keys(HUBS);

/** Strip inline link/citation syntax for JSON-LD. */
export function plainText(s: string): string {
  return s.replace(/\{([^|{}]+)\|[^{}]+\}/g, "$1").replace(/\[\^[a-z0-9-]+\]/g, "").replace(/\s+/g, " ").trim();
}
