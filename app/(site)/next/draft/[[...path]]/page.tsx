import type { Metadata } from "next";
import type { ReactNode } from "react";
import { draftMode } from "next/headers";
import { notFound, redirect } from "next/navigation";

import { LivePreviewListener } from "@/components/cms/LivePreviewListener";
import { RenderRoutedContent } from "@/components/cms/RenderRoutedContent";
import { cmsOnlyDocIsRenderable } from "@/lib/cms/mergeDesigned";
import {
  designedPageMetadata,
  draftOffPath,
  renderDesignedPage,
} from "@/lib/cms/draftRoutes";
import { withDraftScope } from "@/lib/cms/draftScope";
import { queryRoutedContentByPath } from "@/lib/cms/queries";
import { isLivePublicPath } from "@/lib/liveRoutes";

/**
 * Preview-only route. The proxy rewrites public requests here while the draft
 * cookie is set, so this route reads the latest draft. Public pages never call
 * draftMode() and stay on the ISR cache.
 */
export const dynamic = "force-dynamic";

type Params = { path?: string[] };

function pathnameFrom(path: string[] | undefined): string {
  const joined = (path ?? []).filter(Boolean).join("/");
  return joined ? `/${joined}` : "/";
}

function previewablePath(pathname: string): boolean {
  if (isLivePublicPath(pathname)) return true;
  if (!pathname.startsWith("/blog/")) return false;
  const slug = pathname.slice("/blog/".length);
  return slug.length > 0 && !slug.includes("/");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { path } = await params;
  const pathname = pathnameFrom(path);
  const meta = (await withDraftScope(() => designedPageMetadata(pathname))) as Metadata | null;
  return {
    ...(meta ?? {}),
    robots: { index: false, follow: false },
  };
}

export default async function DraftPreviewPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { path } = await params;
  const pathname = pathnameFrom(path);

  const draft = await draftMode();
  if (!draft.isEnabled) redirect(draftOffPath(pathname));
  if (!previewablePath(pathname)) notFound();

  const designed = renderDesignedPage(pathname);
  if (designed) {
    const body = await withDraftScope(designed);
    return (
      <>
        <LivePreviewListener />
        {body as ReactNode}
      </>
    );
  }

  const routed = await withDraftScope(() => queryRoutedContentByPath(pathname));
  if (!cmsOnlyDocIsRenderable(routed)) redirect(draftOffPath(pathname));

  return (
    <>
      <LivePreviewListener />
      <RenderRoutedContent doc={routed} />
    </>
  );
}
