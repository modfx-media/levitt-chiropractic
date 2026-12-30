import type { Metadata } from "next";
import { generateMeta } from "@/lib/metadata";
import { CMSRoute } from "@/components/cms/CMSRoute";
import { loadPageContent } from "@/lib/designed/loadPage";
import { withCMSMeta } from "@/lib/cms/generateMeta";
import CustomFootOrthoticsContent from "@/components/services/CustomFootOrthoticsContent";
import { ServiceSchema } from "@/components/seo/ServiceSchema";

const fallbackMeta: Metadata = generateMeta({
  title: "Custom Foot Orthotics",
  description:
    "Prescription custom foot orthotics in Saint Louis Park when stance is part of the pain. Not a drugstore insert, and not a spur removal.",
  slug: "custom-foot-orthotics",
  absoluteTitle: true,
});

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return withCMSMeta("/custom-foot-orthotics", fallbackMeta);
}

export default async function CustomFootOrthoticsPage() {
  const content = await loadPageContent("/custom-foot-orthotics");
  return (
    <CMSRoute path="/custom-foot-orthotics">
    <>
      <ServiceSchema
        name="Custom Foot Orthotics"
        slug="custom-foot-orthotics"
        description="Prescription custom foot orthotics for knee, foot, hip and back pain in Saint Louis Park, MN. Precision-fit, lasting 1+ year far better than over-the-counter inserts."
      />
      <CustomFootOrthoticsContent content={content}  />
    </>
  
    </CMSRoute>
  );
}
