import { unstable_cache } from "next/cache";

export const CMS_REVALIDATE_SECONDS = 3600;

/**
 * Wraps a public Payload read in the Data Cache. Every entry carries the
 * "cms" tag, so a publish or global edit invalidates all of them at once.
 * Errors propagate out of the cache on purpose: a database outage must never
 * be stored as an empty result. Callers apply their designed fallback outside.
 */
export function cmsCached<Args extends unknown[], R>(
  key: string,
  tags: string[],
  load: (...args: Args) => Promise<R>,
): (...args: Args) => Promise<R> {
  return (...args: Args) =>
    unstable_cache(() => load(...args), [key, JSON.stringify(args)], {
      revalidate: CMS_REVALIDATE_SECONDS,
      tags: ["cms", ...tags],
    })();
}
