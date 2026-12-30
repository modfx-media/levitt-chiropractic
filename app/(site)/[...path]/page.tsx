import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CMSRoute } from "@/components/cms/CMSRoute";
import { cmsMetaOrThrow } from "@/lib/cms/generateMeta";
import { cmsOnlyDocIsRenderable } from "@/lib/cms/mergeDesigned";
import { queryRoutedContentByPath } from "@/lib/cms/queries";
import { isProductionBuild, uncachedFallback } from "@/lib/cms/safe";
import { isLivePublicPath } from "@/lib/liveRoutes";

type Params = { path: string[] };

function pathnameFrom(segments: string[]) {
  return `/${segments.filter(Boolean).join("/")}`.replace(/\/+/g, "/") || "/";
}

export const revalidate = 3600;

/** Nothing is prebuilt here. CMS-only paths render on first request and revalidate hourly. */
export function generateStaticParams(): Array<{ path: string[] }> {
  return [];
}

async function routedOrNotFound(pathname: string) {
  try {
    return await queryRoutedContentByPath(pathname);
  } catch (error) {
    // Build can finish without the database. A runtime error must not become a cached 404.
    if (isProductionBuild()) return uncachedFallback(null);
    throw error;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { path } = await params;
  const pathname = pathnameFrom(path);
  if (!isLivePublicPath(pathname)) {
    return { robots: { index: false, follow: true } };
  }
  const routed = await routedOrNotFound(pathname);
  if (!cmsOnlyDocIsRenderable(routed)) {
    return { robots: { index: false, follow: true } };
  }
  if (isProductionBuild()) {
    try {
      return await cmsMetaOrThrow(pathname, { title: "Page" });
    } catch {
      return { title: "Page" };
    }
  }
  return cmsMetaOrThrow(pathname, { title: "Page" });
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { path } = await params;
  const pathname = pathnameFrom(path);
  if (!isLivePublicPath(pathname)) notFound();
  const routed = await routedOrNotFound(pathname);
  if (!cmsOnlyDocIsRenderable(routed)) notFound();

  return <CMSRoute path={pathname}>{null}</CMSRoute>;
}
