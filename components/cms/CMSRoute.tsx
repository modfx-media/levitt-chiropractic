import type { ReactNode } from "react";

import { RenderRoutedContent } from "@/components/cms/RenderRoutedContent";
import {
  childrenAreDesigned,
  pickRoutedNode,
  selectRoutedBody,
} from "@/lib/cms/mergeDesigned";
import { queryRoutedContentByPath } from "@/lib/cms/queries";
import { uncachedFallback } from "@/lib/cms/safe";

export async function CMSRoute({
  path,
  children,
}: {
  path: string;
  children: ReactNode;
}) {
  const designed = childrenAreDesigned(children);
  let routed = null;
  try {
    routed = await queryRoutedContentByPath(path);
  } catch (error) {
    // A designed page can still render its own fallback. A CMS-only path must
    // not turn a database error into a cached 404.
    if (!designed) throw error;
    console.error("[cms]", error);
    routed = await uncachedFallback(null);
  }

  // Designed routes always render `children`. A published CMS doc contributes
  // SEO and schema only. The generic block renderer is for CMS-only paths
  // whose layout actually has content. Drafts render at /next/draft.
  const body = selectRoutedBody({
    hasDesignedPage: designed,
    doc: routed,
  });
  const generic =
    routed && (body === "generic" || body === "post") ? (
      <RenderRoutedContent doc={routed} />
    ) : null;

  return <>{pickRoutedNode(body, children, generic)}</>;
}
