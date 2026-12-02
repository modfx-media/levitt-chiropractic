import { retiredCityTarget } from "@/lib/areaRetirement";
import { isKeptCityService } from "@/lib/cityServiceRetention";
import { getServiceBySlug } from "@/lib/pseoServices";

/** City service slugs that already fold into the city hub. */
export const REMOVED_CITY_SERVICES = new Set(["injuries", "personal-injury"]);

/**
 * If this /areas-we-serve path should 301, return the destination path.
 * Otherwise return null and the existing page should answer 200.
 *
 * Rules:
 * - 301 only, one hop, never to another redirecting URL.
 * - Retired city hubs and retired city-by-service URLs go straight to
 *   the kept city hub (not to a kept-city service page).
 * - Kept-city service pages go to that city's hub, except the small
 *   DataForSEO-demand set in cityServiceRetention.ts, which stay 200.
 * - Removed injury slugs under a city also go to the (kept) city hub.
 */
export function areaPathDestination(pathname: string): string | null {
  const trimmed = pathname.replace(/\/+$/, "") || "/";
  const parts = trimmed.split("/");
  // "", "areas-we-serve", city, service?
  if (parts[1] !== "areas-we-serve" || !parts[2] || parts.length > 4) {
    return null;
  }
  const citySlug = parts[2];
  const serviceSlug = parts[3] || "";
  const target = retiredCityTarget(citySlug);
  const city = target ?? citySlug;

  if (serviceSlug && REMOVED_CITY_SERVICES.has(serviceSlug)) {
    return `/areas-we-serve/${city}`;
  }

  if (target) {
    // Always the kept hub, including when the request had a service slug.
    return `/areas-we-serve/${target}`;
  }

  if (serviceSlug && (getServiceBySlug(serviceSlug) || REMOVED_CITY_SERVICES.has(serviceSlug))) {
    if (isKeptCityService(citySlug, serviceSlug)) return null;
    return `/areas-we-serve/${citySlug}`;
  }

  return null;
}
