import { cmsCached } from "./cache";
import { inDraftScope } from "./draftScope";
import { getCMS } from "./payload";
import { withCMS } from "./safe";
import { normalizePath } from "./url";

export type RoutedDoc = {
  collection: "pages" | "posts";
  doc: Record<string, unknown>;
};

const PUBLISHED = { _status: { equals: "published" } } as const;
const CONTENT_TAGS = ["cms:pages", "cms:posts"];

type SitemapOverlay = {
  extra: Array<{ path: string; lastmod?: string }>;
  skip: string[];
};

async function loadRouted(normalized: string, draft: boolean): Promise<RoutedDoc | null> {
  const payload = await getCMS();

  if (normalized === "/blog" || normalized.startsWith("/blog/")) {
    const slug = normalized === "/blog" ? "" : normalized.slice("/blog/".length);
    if (slug) {
      const posts = await payload.find({
        collection: "posts",
        depth: 2,
        draft,
        overrideAccess: draft,
        limit: 1,
        where: draft
          ? { slug: { equals: slug } }
          : { and: [{ slug: { equals: slug } }, PUBLISHED] },
      });
      const post = posts.docs[0];
      if (post)
        return {
          collection: "posts",
          doc: post as unknown as Record<string, unknown>,
        };
    }
  }

  const pages = await payload.find({
    collection: "pages",
    depth: 2,
    draft,
    overrideAccess: draft,
    limit: 1,
    where: draft
      ? { path: { equals: normalized } }
      : { and: [{ path: { equals: normalized } }, PUBLISHED] },
  });
  const page = pages.docs[0];
  if (page)
    return {
      collection: "pages",
      doc: page as unknown as Record<string, unknown>,
    };
  return null;
}

const readPublishedRouted = cmsCached("routed", CONTENT_TAGS, (normalized: string) =>
  loadRouted(normalized, false),
);

/**
 * Published content for a public path. Inside the draft preview scope it
 * reads the latest draft uncached instead.
 */
export async function queryRoutedContentByPath(path: string): Promise<RoutedDoc | null> {
  return withCMS(async () => {
    const normalized = normalizePath(path);
    if (inDraftScope()) return loadRouted(normalized, true);
    return readPublishedRouted(normalized);
  }, null);
}

const readPublishedSitemapDocs = cmsCached("sitemap-docs", CONTENT_TAGS, async () => {
  const payload = await getCMS();
  const [pages, posts] = await Promise.all([
    payload.find({
      collection: "pages",
      depth: 0,
      draft: false,
      overrideAccess: false,
      limit: 1000,
      pagination: false,
      where: {
        and: [
          PUBLISHED,
          { "meta.excludeFromSitemap": { not_equals: true } },
          { "meta.noIndex": { not_equals: true } },
        ],
      },
    }),
    payload.find({
      collection: "posts",
      depth: 0,
      draft: false,
      overrideAccess: false,
      limit: 1000,
      pagination: false,
      where: {
        and: [
          PUBLISHED,
          { "meta.excludeFromSitemap": { not_equals: true } },
          { "meta.noIndex": { not_equals: true } },
        ],
      },
    }),
  ]);
  return { pages: pages.docs, posts: posts.docs };
});

export async function queryPublishedSitemapDocs() {
  return withCMS(() => readPublishedSitemapDocs(), { pages: [], posts: [] });
}

const readSitemapOverlay = cmsCached("sitemap-overlay", CONTENT_TAGS, async (): Promise<SitemapOverlay> => {
  const payload = await getCMS();
  const [pages, posts] = await Promise.all([
    payload.find({
      collection: "pages",
      depth: 0,
      draft: false,
      overrideAccess: false,
      limit: 1000,
      pagination: false,
      where: PUBLISHED,
    }),
    payload.find({
      collection: "posts",
      depth: 0,
      draft: false,
      overrideAccess: false,
      limit: 1000,
      pagination: false,
      where: PUBLISHED,
    }),
  ]);

  const skip: string[] = [];
  const extra: SitemapOverlay["extra"] = [];

  for (const doc of [...pages.docs, ...posts.docs]) {
    const path = typeof doc.path === "string" ? doc.path : "";
    if (!path.startsWith("/")) continue;
    const meta = (doc.meta ?? {}) as {
      noIndex?: boolean | null;
      excludeFromSitemap?: boolean | null;
    };
    const lastmod = typeof doc.updatedAt === "string" ? doc.updatedAt : undefined;
    if (meta.noIndex || meta.excludeFromSitemap) {
      skip.push(path);
      continue;
    }
    extra.push({ path, lastmod });
  }

  return { extra, skip };
});

/** The skip set is a Set in callers; the cache stores it as an array. */
export async function querySitemapOverlay(): Promise<{
  extra: Array<{ path: string; lastmod?: string }>;
  skip: Set<string>;
}> {
  return withCMS(
    async () => {
      const overlay = await readSitemapOverlay();
      return { extra: overlay.extra, skip: new Set(overlay.skip) };
    },
    { extra: [], skip: new Set<string>() },
  );
}
