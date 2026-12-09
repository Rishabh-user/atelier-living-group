import type { Metadata } from "next";
import { withSeo } from "@/lib/cms/seo";

import ConsultationBand from "@/components/ConsultationBand";
import JsonLd from "@/components/JsonLd";
import PageBanner from "@/components/PageBanner";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { defaults } from "@/content/cms/service-areas";
import { getContent } from "@/lib/cms/store";

export async function generateMetadata(): Promise<Metadata> {
  return withSeo("service-areas", pageMetadata({
  title: "Luxury Kitchen Design Atlanta, Buckhead & Alpharetta",
  description:
    "Luxury German kitchens across Atlanta, Buckhead, Midtown, Sandy Springs, Alpharetta, Marietta, Lake Oconee and selected residences across Georgia.",
  path: "/service-areas",
}));
}

export default async function ServiceAreasPage() {
  const c = await getContent("page.service-areas", defaults);
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: c.banner.crumb, path: "/service-areas" }])} />
      <PageBanner
        crumb={c.banner.crumb}
        title={c.banner.title}
        intro={c.banner.intro}
        tag={c.banner.tag}
        shots={c.banner.shots}
      />
      <section className="section-pad">
        <div className="shell areas-page">
          {c.groups.map((group, gi) => (
            <div key={`${group.label}-${gi}`}>
              <h2>{group.label}</h2>
              <ul>
                {group.areas
                  .split("\n")
                  .map((area) => area.trim())
                  .filter(Boolean)
                  .map((area, i) => (
                    <li key={`${area}-${i}`}>{area}</li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <ConsultationBand />
    </>
  );
}
