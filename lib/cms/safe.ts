import { existsSync } from "node:fs";
import path from "node:path";

import { unstable_cache } from "next/cache";

const FALLBACK_REVALIDATE_SECONDS = 60;

export function isProductionBuild(): boolean {
  return process.env.NEXT_PHASE === "phase-production-build";
}

/** Fill a dynamic route pattern with the params for this render. */
export function pathnameFromRoute(
  route: string,
  params: Record<string, unknown> | undefined,
): string {
  let resolved = route.replace(/\/$/, "") || "/";
  if (params) {
    for (const [key, raw] of Object.entries(params)) {
      const value = Array.isArray(raw) ? raw.map(String).join("/") : String(raw ?? "");
      resolved = resolved
        .replace(`[[...${key}]]`, value)
        .replace(`[...${key}]`, value)
        .replace(`[${key}]`, value);
    }
  }
  const normalized = resolved.replace(/\/+/g, "/");
  return normalized.length > 1 ? normalized.replace(/\/$/, "") : "/";
}

function cachedHtmlExists(pathname: string): boolean {
  const relative = pathname === "/" ? "index.html" : `${pathname.replace(/^\//, "")}.html`;
  return existsSync(path.join(process.cwd(), ".next", "server", "app", relative));
}

/**
 * True when this static render is replacing a page that was already cached.
 * `revalidatePath` expires tags, so the cache lookup can return null even
 * while the previous HTML is still on disk.
 */
async function regeneratingCachedPage(): Promise<boolean> {
  const { workAsyncStorage } = await import(
    "next/dist/server/app-render/work-async-storage.external"
  );
  const { workUnitAsyncStorage } = await import(
    "next/dist/server/app-render/work-unit-async-storage.external"
  );
  const store = workAsyncStorage.getStore();
  if (!store?.isStaticGeneration) return false;
  if (store.isOnDemandRevalidate || store.incrementalCache?.isOnDemandRevalidate) {
    return true;
  }
  const unit = workUnitAsyncStorage.getStore() as
    | { rootParams?: Record<string, unknown> }
    | undefined;
  const pathname = pathnameFromRoute(store.route, unit?.rootParams);
  const entry = await store.incrementalCache?.get(pathname, {
    kind: "APP_PAGE" as never,
    isRoutePPREnabled: false,
    isFallback: false,
  });
  if (entry?.value) return true;
  return cachedHtmlExists(pathname);
}

const capFallbackCache = unstable_cache(
  async () => FALLBACK_REVALIDATE_SECONDS,
  ["isr-fallback-window"],
  { revalidate: FALLBACK_REVALIDATE_SECONDS },
);

/**
 * Serves a designed fallback for this request only.
 *
 * `next build` returns the fallback directly so an unreachable database still
 * produces a deployable build. Those pages keep `revalidate = 3600` and are
 * replaced by the existing on-demand revalidation hooks.
 *
 * During ISR regeneration, `connection()` fails the static render. Next then
 * keeps serving the last good page instead of storing the fallback.
 *
 * Next.js 16 cannot switch a page that was static at build time over to a
 * dynamic render on a later cache miss. Calling `connection()` there returns
 * 500. A cache miss with no previous page therefore renders the fallback and
 * caps that page at 60 seconds, so the fallback cannot sit in the hourly ISR
 * cache.
 */
export async function uncachedFallback<T>(fallback: T): Promise<T> {
  if (isProductionBuild()) return fallback;

  const { workAsyncStorage } = await import(
    "next/dist/server/app-render/work-async-storage.external"
  );
  const store = workAsyncStorage.getStore();
  const staticRender = store?.isStaticGeneration === true;

  if (!staticRender || (await regeneratingCachedPage())) {
    const { connection } = await import("next/server");
    await connection();
    return fallback;
  }

  await capFallbackCache();
  return fallback;
}

export async function withCMS<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    console.error("[cms]", error);
    return uncachedFallback(fallback);
  }
}
