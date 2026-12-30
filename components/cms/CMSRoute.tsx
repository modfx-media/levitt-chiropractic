import type { ReactNode } from "react";

import { RenderRoutedContent } from "@/components/cms/RenderRoutedContent";
import {
  childrenAreDesigned,
  pickRoutedNode,
  selectRoutedBody,
} from "@/lib/cms/mergeDesigned";
import { queryRoutedContentByPath } from "@/lib/cms/queries";

export async function CMSRoute({
  path,
  children,
}: {
  path: string;
  children: ReactNode;
}) {
  const routed = await queryRoutedContentByPath(path);

  // Designed routes always render `children`. A published CMS doc contributes
  // SEO and schema only. The generic block renderer is for CMS-only paths
  // whose layout actually has content. Drafts render at /next/draft.
  const body = selectRoutedBody({
    hasDesignedPage: childrenAreDesigned(children),
    doc: routed,
  });
  const generic =
    routed && (body === "generic" || body === "post") ? (
      <RenderRoutedContent doc={routed} />
    ) : null;

  return <>{pickRoutedNode(body, children, generic)}</>;
}
