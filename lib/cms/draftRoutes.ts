type PageProps = {
  params: Promise<Record<string, string>>;
  searchParams: Promise<Record<string, string>>;
};

type PageModule = {
  default: (props: never) => unknown;
  generateMetadata?: (props: never) => unknown;
};

type Loader = () => Promise<PageModule>;

/**
 * Every designed page the public site serves from code, keyed by path. The draft
 * route renders these with draft reads, so preview shows the same component as
 * the public page.
 */
const STATIC_PAGES: Record<string, Loader> = {
  "/": () => import("@/app/(site)/page"),
  "/about": () => import("@/app/(site)/about/page"),
  "/adjustments-and-manipulation": () => import("@/app/(site)/adjustments-and-manipulation/page"),
  "/alternative-medicine": () => import("@/app/(site)/alternative-medicine/page"),
  "/areas-we-serve": () => import("@/app/(site)/areas-we-serve/page"),
  "/back-pain-treatments": () => import("@/app/(site)/back-pain-treatments/page"),
  "/blog": () => import("@/app/(site)/blog/page"),
  "/cold-laser-therapy": () => import("@/app/(site)/cold-laser-therapy/page"),
  "/common-chiropractic-conditions": () => import("@/app/(site)/common-chiropractic-conditions/page"),
  "/contact": () => import("@/app/(site)/contact/page"),
  "/contact/existing-patient-appointment": () => import("@/app/(site)/contact/existing-patient-appointment/page"),
  "/contact/new-patient-appointment": () => import("@/app/(site)/contact/new-patient-appointment/page"),
  "/cryotherapy": () => import("@/app/(site)/cryotherapy/page"),
  "/custom-foot-orthotics": () => import("@/app/(site)/custom-foot-orthotics/page"),
  "/degenerative-disc-disease": () => import("@/app/(site)/degenerative-disc-disease/page"),
  "/functional-medicine": () => import("@/app/(site)/functional-medicine/page"),
  "/good-faith-estimate": () => import("@/app/(site)/good-faith-estimate/page"),
  "/hipaa-policy": () => import("@/app/(site)/hipaa-policy/page"),
  "/ice-pack-cryotherapy": () => import("@/app/(site)/ice-pack-cryotherapy/page"),
  "/meet-the-doctor": () => import("@/app/(site)/meet-the-doctor/page"),
  "/neck-pain": () => import("@/app/(site)/neck-pain/page"),
  "/new-patient-center": () => import("@/app/(site)/new-patient-center/page"),
  "/new-patient-center/what-to-expect": () => import("@/app/(site)/new-patient-center/what-to-expect/page"),
  "/privacy-policy": () => import("@/app/(site)/privacy-policy/page"),
  "/resources": () => import("@/app/(site)/resources/page"),
  "/resources/about-chiropractic": () => import("@/app/(site)/resources/about-chiropractic/page"),
  "/resources/qa": () => import("@/app/(site)/resources/qa/page"),
  "/resources/wellness-tips": () => import("@/app/(site)/resources/wellness-tips/page"),
  "/services": () => import("@/app/(site)/services/page"),
  "/site-map": () => import("@/app/(site)/site-map/page"),
  "/terms-of-use": () => import("@/app/(site)/terms-of-use/page"),
  "/testimonials": () => import("@/app/(site)/testimonials/page"),
  "/therapeutic-exercise": () => import("@/app/(site)/therapeutic-exercise/page"),
};

const PARAM_PAGES: Array<{ segments: string[]; load: Loader }> = [
  { segments: ["blog", ":slug"], load: () => import("@/app/(site)/blog/[slug]/page") },
  { segments: ["areas-we-serve", ":city"], load: () => import("@/app/(site)/areas-we-serve/[city]/page") },
  {
    segments: ["areas-we-serve", ":city", ":service"],
    load: () => import("@/app/(site)/areas-we-serve/[city]/[service]/page"),
  },
];

function matchDesignedPage(
  pathname: string,
): { load: Loader; params: Record<string, string> } | null {
  const staticLoad = STATIC_PAGES[pathname];
  if (staticLoad) return { load: staticLoad, params: {} };

  const segments = pathname.split("/").filter(Boolean);
  for (const route of PARAM_PAGES) {
    if (route.segments.length !== segments.length) continue;
    const params: Record<string, string> = {};
    const matches = route.segments.every((part, index) => {
      if (part.startsWith(":")) {
        params[part.slice(1)] = segments[index];
        return true;
      }
      return part === segments[index];
    });
    if (matches) return { load: route.load, params };
  }
  return null;
}

function pageProps(params: Record<string, string>): PageProps {
  return { params: Promise.resolve(params), searchParams: Promise.resolve({}) };
}

async function renderPage(load: Loader, params: Record<string, string>): Promise<unknown> {
  const mod = await load();
  const page = mod.default as (props: PageProps) => unknown;
  return page(pageProps(params));
}

async function metadataFor(load: Loader, params: Record<string, string>): Promise<unknown> {
  const mod = await load();
  if (!mod.generateMetadata) return null;
  const generateMetadata = mod.generateMetadata as (props: PageProps) => unknown;
  return generateMetadata(pageProps(params));
}

/** Designed-page metadata for a public path, or null when the path has no designed page. */
export async function designedPageMetadata(pathname: string): Promise<unknown> {
  const match = matchDesignedPage(pathname);
  if (!match) return null;
  return metadataFor(match.load, match.params);
}

/** Renders the designed component for a public path, or null when the path has none. */
export function renderDesignedPage(pathname: string): (() => Promise<unknown>) | null {
  const match = matchDesignedPage(pathname);
  if (!match) return null;
  return () => renderPage(match.load, match.params);
}

/** Public URL a preview visitor lands on when no draft exists, so the published page renders. */
export function draftOffPath(pathname: string): string {
  return `${pathname}?cms_draft=off`;
}
