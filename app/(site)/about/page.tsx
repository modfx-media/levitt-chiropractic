import type { Metadata } from "next";
import { generateMeta } from "@/lib/metadata";
import { CMSRoute } from "@/components/cms/CMSRoute";
import { loadPageContent } from "@/lib/designed/loadPage";
import { withCMSMeta } from "@/lib/cms/generateMeta";
import AboutContent from "@/components/about/AboutContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageTypeJsonLd } from "@/lib/jsonLd";

const fallbackMeta: Metadata = generateMeta({
  title: "About Our Practice in Saint Louis Park, MN",
  description:
    "Inside Levitt Chiropractic Center in Saint Louis Park, MN our approach, payment options, and the conditions Dr. Alan Levitt treats every day.",
  slug: "about",
});

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return withCMSMeta("/about", fallbackMeta);
}

export default async function Page() {
  const content = await loadPageContent("/about");
  return (
    <CMSRoute path="/about">
      <>
        <JsonLd
          id="ld-about-page"
          data={pageTypeJsonLd({
            type: "AboutPage",
            path: "/about",
            name: "About Levitt Chiropractic Center",
            description:
              "About Levitt Chiropractic Center in Saint Louis Park, MN: appointments, payment and cancellation policies, and the conditions we treat.",
          })}
        />
        <AboutContent content={content}  />
      </>
    </CMSRoute>
  );
}
