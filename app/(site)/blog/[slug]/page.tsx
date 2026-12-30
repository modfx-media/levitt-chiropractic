import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CMSRoute } from "@/components/cms/CMSRoute";
import { blogHeadMetadata, blogSchemaPost } from "@/lib/cms/blogHead";
import { cmsOnlyDocIsRenderable } from "@/lib/cms/mergeDesigned";
import { queryRoutedContentByPath } from "@/lib/cms/queries";
import {
  getAllSlugs,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/blog";
import { queryPublishedPostSlugs } from "@/lib/cms/posts";
import { BlogPostContent } from "@/components/blog/BlogPostContent";
import { getLiveRankedBlogPosts } from "@/lib/ranked/posts";
import { rankedToBlogPost } from "@/lib/ranked/adapter";
import { isProductionBuild, uncachedFallback } from "@/lib/cms/safe";

export const revalidate = 3600;

type RouteParams = { slug: string };

export const dynamicParams = true;

export async function generateStaticParams(): Promise<RouteParams[]> {
  const localSlugs = getAllSlugs();
  let rankedSlugs: string[] = [];
  try {
    rankedSlugs = (await getLiveRankedBlogPosts()).map((p) => p.slug);
  } catch (error) {
    if (!isProductionBuild()) throw error;
    console.error("[ranked]", error);
  }
  let cmsSlugs: string[] = [];
  try {
    cmsSlugs = await queryPublishedPostSlugs();
  } catch (error) {
    if (!isProductionBuild()) throw error;
    console.error("[cms]", error);
  }
  const all = [...new Set([...localSlugs, ...rankedSlugs, ...cmsSlugs])];
  return all.map((slug) => ({ slug }));
}

async function resolvePost(slug: string) {
  const local = getPostBySlug(slug);
  if (local) return local;
  const rankedPosts = await getLiveRankedBlogPosts();
  const ranked = rankedPosts.find((p) => p.slug === slug);
  if (ranked) return rankedToBlogPost(ranked);
  return undefined;
}

async function routedForSlug(path: string, allowFallback: boolean) {
  try {
    return await queryRoutedContentByPath(path);
  } catch (error) {
    if (!allowFallback && !isProductionBuild()) throw error;
    console.error("[cms]", error);
    return uncachedFallback(null);
  }
}

export async function generateMetadata(
  { params }: { params: Promise<RouteParams> },
): Promise<Metadata> {
  const { slug } = await params;
  const path = `/blog/${slug}`;
  const post = await resolvePost(slug);
  const routed = await routedForSlug(path, Boolean(post));
  return blogHeadMetadata({
    slug,
    local: post ?? null,
    doc: routed?.collection === "posts" ? routed.doc : null,
  });
}

export default async function Page(
  { params }: { params: Promise<RouteParams> },
) {
  const { slug } = await params;
  const path = `/blog/${slug}`;
  const post = await resolvePost(slug);
  const routed = await routedForSlug(path, Boolean(post));
  if (!post) {
    if (!cmsOnlyDocIsRenderable(routed)) notFound();
    return <CMSRoute path={path}>{null}</CMSRoute>;
  }

  const related = getRelatedPosts(post, 3);
  const schemaPost =
    routed?.collection === "posts" ? blogSchemaPost(post, routed.doc) : undefined;
  return (
    <CMSRoute path={path}>
      <BlogPostContent post={post} related={related} schemaPost={schemaPost} />
    </CMSRoute>
  );
}
