import type { Metadata } from "next";

import { generateMeta } from "@/lib/metadata";
import { CMSRoute } from "@/components/cms/CMSRoute";
import { loadPageContent } from "@/lib/designed/loadPage";
import { withCMSMeta } from "@/lib/cms/generateMeta";
import { getAllPosts } from "@/lib/blog";
import { mergePublishedCmsPosts } from "@/lib/cms/posts";
import { BlogIndexContent } from "@/components/blog/BlogIndexContent";
import { getLiveRankedBlogPosts } from "@/lib/ranked/posts";
import { rankedToBlogPost } from "@/lib/ranked/adapter";
import { uncachedFallback } from "@/lib/cms/safe";

export const revalidate = 3600;

const fallbackMeta: Metadata = generateMeta({
  title: "Blog & Insights",
  description:
    "Plain-language articles on chiropractic care, recovery, posture, and spinal health from Dr. Alan Levitt at Levitt Chiropractic in Saint Louis Park, MN.",
  slug: "blog",
});

export async function generateMetadata(): Promise<Metadata> {
  return withCMSMeta("/blog", fallbackMeta);
}

export default async function Page() {
  const content = await loadPageContent("/blog");
  const localPosts = getAllPosts();
  let rankedPosts: Awaited<ReturnType<typeof getLiveRankedBlogPosts>> = [];
  try {
    rankedPosts = await getLiveRankedBlogPosts();
  } catch (error) {
    console.error("[ranked]", error);
    rankedPosts = await uncachedFallback([]);
  }
  const localSlugs = new Set(localPosts.map((p) => p.slug));
  const converted = rankedPosts
    .filter((p) => !localSlugs.has(p.slug))
    .map(rankedToBlogPost);
  const hardcoded = [...localPosts, ...converted].sort(
    (a, b) => b.publishedAt.localeCompare(a.publishedAt),
  );
  const posts = await mergePublishedCmsPosts(hardcoded);
  return (
    <CMSRoute path="/blog">
      <BlogIndexContent content={content} posts={posts}  />
    </CMSRoute>
  );
}
