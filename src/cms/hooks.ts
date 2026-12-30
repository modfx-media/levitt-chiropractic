import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from "payload";

type RevalidateOptions = {
  collection?: string;
  paths?: unknown[];
  layout?: boolean;
};

type StatusDoc = {
  path?: unknown;
  _status?: unknown;
};

/** Paths whose cached HTML must be dropped after a publish, unpublish, move, or delete. */
export function pathsToRevalidate(doc?: StatusDoc | null, previousDoc?: StatusDoc | null): string[] {
  const path = typeof doc?.path === "string" ? doc.path : undefined;
  const prev = typeof previousDoc?.path === "string" ? previousDoc.path : undefined;
  const paths: string[] = [];
  if (doc?._status === "published" && path) paths.push(path);
  if (
    previousDoc?._status === "published" &&
    prev &&
    (prev !== path || doc?._status !== "published")
  ) {
    paths.push(prev);
  }
  return paths;
}

function publicPaths(values: unknown[]): string[] {
  const out = new Set<string>();
  for (const value of values) {
    if (typeof value !== "string" || !value.startsWith("/")) continue;
    out.add(value);
    if (value.startsWith("/blog/")) out.add("/blog");
  }
  return [...out];
}

/**
 * Drops cached CMS data (every `cms` entry, plus the collection tag) and the
 * HTML of the given paths. A cache miss must never fail a save, so errors are logged.
 */
export async function revalidateCms({ collection, paths = [], layout = false }: RevalidateOptions = {}): Promise<void> {
  try {
    const { revalidatePath, revalidateTag } = await import("next/cache");
    revalidateTag("cms", "max");
    if (collection) revalidateTag(`cms:${collection}`, "max");
    if (layout) revalidatePath("/", "layout");
    for (const path of publicPaths(paths)) revalidatePath(path);
  } catch (error) {
    console.error("[cms] revalidate failed", error);
  }
}

/** Header, footer, site settings, and catalog edits change the shell on every designed page. */
export async function revalidateDesignedShell(): Promise<void> {
  await revalidateCms({ collection: "globals", layout: true, paths: ["/blog", "/sitemap.xml"] });
}

export function cmsAfterChange(
  collection: string,
  options: { layout?: boolean } = {},
): CollectionAfterChangeHook {
  return async ({ doc, previousDoc, context }) => {
    if (!context?.disableRevalidate) {
      await revalidateCms({
        collection,
        layout: options.layout,
        paths: pathsToRevalidate(doc as StatusDoc, previousDoc as StatusDoc | undefined),
      });
    }
    return doc;
  };
}

export function cmsAfterDelete(
  collection: string,
  options: { layout?: boolean } = {},
): CollectionAfterDeleteHook {
  return async ({ doc, context }) => {
    if (!context?.disableRevalidate) {
      await revalidateCms({
        collection,
        layout: options.layout,
        paths: [typeof doc?.path === "string" ? doc.path : undefined],
      });
    }
    return doc;
  };
}
