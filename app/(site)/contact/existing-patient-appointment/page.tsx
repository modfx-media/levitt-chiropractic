import type { Metadata } from "next";

import { generateMeta } from "@/lib/metadata";
import { CMSRoute } from "@/components/cms/CMSRoute";
import { loadPageContent } from "@/lib/designed/loadPage";
import { withCMSMeta } from "@/lib/cms/generateMeta";
import AppointmentRequestContent from "@/components/contact/AppointmentRequestContent";

const fallbackMeta: Metadata = generateMeta({
  title: "Existing Patient Appointment",
  description:
    "Existing patients of Levitt Chiropractic in Saint Louis Park, MN can request their next appointment online. Our staff will be in touch shortly to confirm your visit.",
  slug: "contact/existing-patient-appointment",
});

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return withCMSMeta("/contact/existing-patient-appointment", fallbackMeta);
}

export default async function Page() {
  const content = await loadPageContent("/contact/existing-patient-appointment");
  return (
    <CMSRoute path="/contact/existing-patient-appointment">
      <AppointmentRequestContent content={content} variant="existing"  />
    </CMSRoute>
  );
}
