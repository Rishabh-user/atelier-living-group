import Image from "next/image";
import type { Metadata } from "next";
import { withSeo } from "@/lib/cms/seo";
import { ArrowRight, Check } from "lucide-react";

import ConsultationBand from "@/components/ConsultationBand";
import JsonLd from "@/components/JsonLd";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { abs, breadcrumbLd, pageMetadata } from "@/lib/seo";
import { serviceAreas } from "@/content/site";
import { getSite } from "@/lib/cms/site";
import { getContent } from "@/lib/cms/store";
import { defaults, type ServicesContent } from "@/content/cms/services";

export async function generateMetadata(): Promise<Metadata> {
  return withSeo("services", pageMetadata({
  title: "Luxury Kitchen Services in Atlanta",
  description:
    "Custom cabinetry, German-made Poggenpohl cabinets, kitchen remodeling, luxury kitchens and appliance planning for Atlanta and Georgia.",
  path: "/services",
  image: "/services/banner-1.jpg",
  imageWidth: 1400,
  imageHeight: 933,
  imageAlt:
    "Poggenpohl kitchen with a long dark island seen through floor-to-ceiling glass",
}));
}

/**
 * One Service node per discipline, each tied back to the business so Google
 * reads them as offerings of this dealer rather than free-floating pages.
 */
const buildServicesLd = (disciplines: ServicesContent["disciplines"]) => [
  breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Luxury kitchen services in Atlanta",
    itemListElement: disciplines.map((service, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        "@id": abs(`/services#${service.slug}`),
        name: service.heading,
        description: service.copy,
        serviceType: service.title,
        image: abs(service.image),
        provider: { "@id": abs("/#business") },
        areaServed: serviceAreas.map((area) => ({
          "@type": "Place",
          name: `${area}, Georgia`,
        })),
      },
    })),
  },
];

export default async function ServicesPage() {
  const [{ phone, phoneHref }, c] = await Promise.all([getSite(), getContent("page.services", defaults)]);
  return (
    <>
      <JsonLd data={buildServicesLd(c.disciplines)} />

      <PageBanner
        crumb="Services"
        title={c.banner.title}
        intro={c.banner.intro}
        tag={c.banner.tag}
        shots={c.banner.photos}
        actions={
          <>
            <Button asChild variant="default" size="wide">
              <a href="#disciplines">{c.banner.primaryButtonLabel}</a>
            </Button>
            <Button asChild variant="outline" size="wide">
              <a href={phoneHref}>Call {phone}</a>
            </Button>
          </>
        }
      />

      {/* Jump list: five offerings is enough that scanning beats scrolling. */}
      <section className="service-nav-band" aria-label="Services index">
        <div className="shell">
          <Reveal>
            <p className="eyebrow dark">{c.jumpList.eyebrow}</p>
            <ol className="service-jumplist">
              {c.disciplines.map((service, i) => (
                <li key={service.slug}>
                  <a href={`#${service.slug}`}>
                    <span aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {service.title}
                  </a>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="section-pad" id="disciplines">
        <div className="shell">
          <ol className="service-index">
            {c.disciplines.map((service, i) => (
              <Reveal
                as="li"
                className="service-row"
                key={service.slug}
                id={service.slug}
              >
                <div className="service-row-media">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    width={1600}
                    height={1100}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>

                <div className="service-row-body">
                  <p className="service-row-eyebrow">
                    <span className="service-row-number" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="step-label">{service.title}</span>
                  </p>
                  <h2>{service.heading}</h2>
                  <p className="service-row-lede">{service.copy}</p>
                  <ul className="tick-list">
                    {service.points.map(({ text: point }, pi) => (
                      <li key={pi}>
                        <ArrowRight aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <a className="service-row-cta" href="#consultation">
                    Discuss {service.title.toLowerCase()}
                    <ArrowRight aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="capabilities-v2 section-pad" aria-label="Capabilities">
        <div className="shell capabilities-v2-grid">
          <div className="capabilities-v2-copy">
            <p className="eyebrow dark">{c.capabilities.eyebrow}</p>
            <h2>{c.capabilities.heading}</h2>
            <p>{c.capabilities.text}</p>
            <div className="capabilities-v2-actions">
              <Button asChild variant="default" size="wide">
                <a href="#consultation">{c.capabilities.buttonLabel}</a>
              </Button>
              <Button asChild variant="outline" size="wide">
                <a href={phoneHref}>Call {phone}</a>
              </Button>
            </div>
          </div>
          <ul className="capabilities-v2-list">
            {c.capabilities.items.map(({ text: service }, si) => (
              <li key={si}>
                <Check aria-hidden="true" />
                {service}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ConsultationBand
        eyebrow={c.consultation.eyebrow}
        title={c.consultation.title}
        copy={c.consultation.copy}
      />
    </>
  );
}
