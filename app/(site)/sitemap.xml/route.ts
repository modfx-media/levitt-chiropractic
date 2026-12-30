import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/siteConfig";
import { sitemapEntries, type SitemapEntry } from "@/lib/sitemapEntries";
import { HIDDEN_CMS_POST_SLUGS } from "@/lib/cms/posts";

/** Paths that must never appear in sitemap.xml (page itself can stay live). */
const SITEMAP_EXCLUSIONS = new Set([
  "/site-map",
  ...[...HIDDEN_CMS_POST_SLUGS].map((slug) => `/blog/${slug}`),
]);
import { getServedCities, citySitemapPriority } from "@/lib/areasData";
import { isRetiredAreaPath } from "@/lib/areaRetirement";
import { pseoServices } from "@/lib/pseoServices";
import { isKeptCityService } from "@/lib/cityServiceRetention";
import { getAllPosts } from "@/lib/blog";
import { getLiveRankedBlogPosts } from "@/lib/ranked/posts";
import { querySitemapOverlay } from "@/lib/cms/queries";
import { isProductionBuild } from "@/lib/cms/safe";
import { acceptSitemapExtra, isConsolidatedCityServicePath } from "@/lib/sitemapOverlay";
import { PSEO_HUB_CONTENT_LASTMOD } from "@/lib/pseo/hubContentDates";

export const revalidate = 3600;

export async function GET() {
  const lastmod = new Date().toISOString();
  const servedCities = getServedCities();

  // Programmatic /areas-we-serve URLs (hub + city + city/service)
  const pseoEntries: SitemapEntry[] = [
    { path: "/areas-we-serve", priority: 0.8, changefreq: "monthly" },
    ...servedCities.map<SitemapEntry>((c) => ({
      path: `/areas-we-serve/${c.slug}`,
      priority: citySitemapPriority(c),
      changefreq: "monthly",
    })),
    ...servedCities.flatMap<SitemapEntry>((c) =>
      pseoServices
        .filter((s) => isKeptCityService(c.slug, s.slug))
        .map<SitemapEntry>((s) => ({
          path: `/areas-we-serve/${c.slug}/${s.slug}`,
          priority: Math.max(0.4, citySitemapPriority(c) - 0.15),
          changefreq: "monthly",
        })),
    ),
  ];

  // Blog post URLs (local + Ranked)
  const localBlogEntries: SitemapEntry[] = getAllPosts().map<SitemapEntry>((p) => ({
    path: `/blog/${p.slug}`,
    priority: 0.7,
    changefreq: "monthly",
  }));
  const localBlogSlugs = new Set(getAllPosts().map((p) => p.slug));
  let rankedPosts: Awaited<ReturnType<typeof getLiveRankedBlogPosts>> = [];
  try {
    rankedPosts = await getLiveRankedBlogPosts();
  } catch (error) {
    // A runtime failure must throw so the previous sitemap stays cached.
    if (!isProductionBuild()) throw error;
    console.error("[ranked]", error);
  }
  const rankedBlogEntries: SitemapEntry[] = rankedPosts
    .filter((p) => !localBlogSlugs.has(p.slug))
    .map<SitemapEntry>((p) => ({
      path: `/blog/${p.slug}`,
      priority: 0.7,
      changefreq: "monthly",
    }));
  const blogEntries = [...localBlogEntries, ...rankedBlogEntries];
  let overlay: Awaited<ReturnType<typeof querySitemapOverlay>>;
  try {
    overlay = await querySitemapOverlay();
  } catch (error) {
    if (!isProductionBuild()) throw error;
    console.error("[cms]", error);
    overlay = { extra: [], skip: new Set<string>() };
  }

  const allEntries = [
    ...sitemapEntries,
    ...pseoEntries,
    ...blogEntries,
  ].filter(
    (e) =>
      !overlay.skip.has(e.path) && !SITEMAP_EXCLUSIONS.has(e.path) && !isRetiredAreaPath(e.path) && !isConsolidatedCityServicePath(e.path),
  );

  const existing = new Set(allEntries.map((e) => e.path));
  const lastmodByPath = new Map(
    overlay.extra
      .filter((e) => e.lastmod)
      .map((e) => [e.path, e.lastmod as string]),
  );
  for (const extra of overlay.extra) {
    if (
      !acceptSitemapExtra(extra.path, {
        existing,
        skip: overlay.skip,
        exclusions: SITEMAP_EXCLUSIONS,
        retired: isRetiredAreaPath(extra.path),
      })
    )
      continue;
    allEntries.push({
      path: extra.path,
      priority: extra.path.startsWith("/blog/") ? 0.7 : 0.6,
      changefreq: "weekly",
    });
    existing.add(extra.path);
  }

  const urls = allEntries
    .map((e) => {
      const loc = new URL(e.path, siteConfig.url).toString();
      const entryLastmod =
        PSEO_HUB_CONTENT_LASTMOD[e.path] || lastmodByPath.get(e.path) || lastmod;
      return [
        "  <url>",
        `    <loc>${loc}</loc>`,
        `    <lastmod>${entryLastmod}</lastmod>`,
        `    <changefreq>${e.changefreq}</changefreq>`,
        `    <priority>${e.priority.toFixed(1)}</priority>`,
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
