/**
 * City-by-service URLs that stay as 200 pages.
 *
 * Rule: keep only combos with a real DataForSEO search_volume (US,
 * location_code 2840) for a city + service query that maps to a live
 * service slug. City-only queries such as "chiropractor minneapolis"
 * belong on the city hub. Generic "near me" queries are not a
 * city-by-service keep. Leftover Google Search Console impressions on
 * thin templates were not used as a keep rule.
 *
 * Volumes were read from /workspace/four-client-audit/vol.json
 * (dfs/vol_levitt.txt) on 2026-12-02.
 */

export type DemandKeyword = {
  keyword: string;
  search_volume: number;
  cpc: number | null;
  competition: string | null;
};

export type KeptCityService = {
  citySlug: string;
  serviceSlug: string;
  path: string;
  keywords: DemandKeyword[];
};

export const KEPT_CITY_SERVICES: readonly KeptCityService[] = [
  {
    citySlug: "minneapolis",
    serviceSlug: "functional-medicine",
    path: "/areas-we-serve/minneapolis/functional-medicine",
    keywords: [
      {
        keyword: "functional medicine minneapolis",
        search_volume: 210,
        cpc: 5.65,
        competition: "MEDIUM",
      },
    ],
  },
  {
    citySlug: "minneapolis",
    serviceSlug: "cryotherapy",
    path: "/areas-we-serve/minneapolis/cryotherapy",
    keywords: [
      {
        keyword: "cryotherapy minneapolis",
        search_volume: 40,
        cpc: 1.86,
        competition: "LOW",
      },
    ],
  },
  {
    citySlug: "minneapolis",
    serviceSlug: "cold-laser-therapy",
    path: "/areas-we-serve/minneapolis/cold-laser-therapy",
    keywords: [
      {
        keyword: "cold laser therapy minneapolis",
        search_volume: 10,
        cpc: null,
        competition: "LOW",
      },
    ],
  },
  {
    citySlug: "minneapolis",
    serviceSlug: "custom-foot-orthotics",
    path: "/areas-we-serve/minneapolis/custom-foot-orthotics",
    keywords: [
      {
        keyword: "custom orthotics minneapolis",
        search_volume: 10,
        cpc: 13.42,
        competition: "HIGH",
      },
    ],
  },
  {
    citySlug: "minneapolis",
    serviceSlug: "back-pain-treatments",
    path: "/areas-we-serve/minneapolis/back-pain-treatments",
    keywords: [
      {
        keyword: "sciatica treatment minneapolis",
        search_volume: 10,
        cpc: null,
        competition: "LOW",
      },
      {
        keyword: "herniated disc treatment minneapolis",
        search_volume: 10,
        cpc: null,
        competition: null,
      },
    ],
  },
] as const;

const keptKeys = new Set(
  KEPT_CITY_SERVICES.map((entry) => `${entry.citySlug}/${entry.serviceSlug}`),
);

export function isKeptCityService(citySlug: string, serviceSlug: string): boolean {
  return keptKeys.has(`${citySlug}/${serviceSlug}`);
}

export function keptCityServiceParams(): { city: string; service: string }[] {
  return KEPT_CITY_SERVICES.map((entry) => ({
    city: entry.citySlug,
    service: entry.serviceSlug,
  }));
}

/**
 * Public href for a city + service mention. Kept combos stay on their
 * unique page. Everything else points at the main service page so
 * visitors never click through a 301.
 */
export function cityServicePublicHref(citySlug: string, serviceSlug: string): string {
  if (isKeptCityService(citySlug, serviceSlug)) {
    return `/areas-we-serve/${citySlug}/${serviceSlug}`;
  }
  return `/${serviceSlug}`;
}
