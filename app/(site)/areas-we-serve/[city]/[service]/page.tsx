import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { generateMeta } from "@/lib/metadata";
import { CMSRoute } from "@/components/cms/CMSRoute";
import { withCMSMeta } from "@/lib/cms/generateMeta";
import { loadPageContent } from "@/lib/designed/loadPage";
import { getCityBySlug, withLiveNeighbors } from "@/lib/areasData";
import { retiredCityTarget } from "@/lib/areaRetirement";
import { getServiceBySlug } from "@/lib/pseoServices";
import { isKeptCityService, keptCityServiceParams } from "@/lib/cityServiceRetention";
import { ServiceSchema } from "@/components/seo/ServiceSchema";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/jsonLd";
import { cityServiceFaqs, cityServiceMetaDescription } from "@/lib/areaPageCopy";
import { keptCityServiceFaqs } from "@/lib/pseo/keptCityServices/copy";
import AreaServicePageContent from "@/components/areas/AreaServicePageContent";

type Params = { city: string; service: string };

export const dynamicParams = false;
export const revalidate = 3600;

export function generateStaticParams(): Params[] {
  return keptCityServiceParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { city: citySlug, service: serviceSlug } = await params;
  const found = getCityBySlug(citySlug);
  const service = getServiceBySlug(serviceSlug);
  if (!found || !service) return {};
  const city = withLiveNeighbors(found);

  const title = `${service.name} in ${city.name}, MN`;
  const description = cityServiceMetaDescription(city, service);
  const path = `/areas-we-serve/${city.slug}/${service.slug}`;

  return withCMSMeta(
    path,
    generateMeta({
      title,
      description,
      slug: `areas-we-serve/${city.slug}/${service.slug}`,
    }),
  );
}

export default async function Page({
  params,
}: {
  params: Promise<Params>;
}) {
  const { city: citySlug, service: serviceSlug } = await params;
  const found = getCityBySlug(citySlug);
  const service = getServiceBySlug(serviceSlug);
  if (!found || !service) return notFound();
  if (retiredCityTarget(found.slug) || !isKeptCityService(found.slug, service.slug)) {
    // Proxy should have already sent a 301. These params are not generated.
    return notFound();
  }
  const city = withLiveNeighbors(found);
  const content = await loadPageContent(`/areas-we-serve/${city.slug}/${service.slug}`);

  return (
    <CMSRoute path={`/areas-we-serve/${city.slug}/${service.slug}`}>
    <>
      <ServiceSchema
        name={`${service.name} in ${city.name}, MN`}
        slug={`areas-we-serve/${city.slug}/${service.slug}`}
        description={cityServiceMetaDescription(city, service)}
        serviceType={service.serviceType ?? service.name}
        areaServed={city.name}
      />
      <JsonLd
        id={`ld-crumbs-${city.slug}-${service.slug}`}
        data={breadcrumbJsonLd({
          items: [
            { name: "Home", url: "/" },
            { name: "Areas We Serve", url: "/areas-we-serve" },
            { name: city.name, url: `/areas-we-serve/${city.slug}` },
            {
              name: service.name,
              url: `/areas-we-serve/${city.slug}/${service.slug}`,
            },
          ],
        })}
      />
      <JsonLd
        id={`ld-faq-${city.slug}-${service.slug}`}
        data={faqPageJsonLd({ faqs: keptCityServiceFaqs(city, service) ?? cityServiceFaqs(city, service) })}
      />
      <AreaServicePageContent content={content} city={city} service={service} />
    </>
    </CMSRoute>
  );
}
