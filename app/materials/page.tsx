import Image from "next/image";
import type { Metadata } from "next";
import { withSeo } from "@/lib/cms/seo";
import { Phone } from "lucide-react";

import ConsultationBand from "@/components/ConsultationBand";
import JsonLd from "@/components/JsonLd";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { abs, breadcrumbLd, pageMetadata } from "@/lib/seo";
import { getSite } from "@/lib/cms/site";
import { getContent } from "@/lib/cms/store";
import { defaults, MATERIAL_IMAGE_SIZES } from "@/content/cms/materials";

export async function generateMetadata(): Promise<Metadata> {
  return withSeo("materials", pageMetadata({
  title: "Colours & Materiality | Poggenpohl Atlanta",
  description:
    "Worktops, fronts and wood for Poggenpohl kitchens. See the finishes in real light at the Atelier Living Group showroom in Buckhead, Atlanta.",
  path: "/materials",
  image: "/materials/materials-hero.jpg",
  imageWidth: 2200,
  imageHeight: 1238,
  imageAlt: "A lit shelf of Poggenpohl material samples above a stone floor",
}));
}

const materialsLd = [
  breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Colours & Materiality", path: "/materials" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": abs("/materials"),
    name: "Colours & Materiality | Poggenpohl Atlanta",
    url: abs("/materials"),
    about: { "@id": abs("/#business") },
    primaryImageOfPage: abs("/materials/materials-hero.jpg"),
  },
];

export default async function MaterialsPage() {
  const [{ phone, phoneHref }, c] = await Promise.all([getSite(), getContent("page.materials", defaults)]);
  return (
    <>
      <JsonLd data={materialsLd} />

      <PageBanner
        crumb={c.banner.crumb}
        title={c.banner.title}
        intro={c.banner.intro}
        tag={c.banner.tag}
        shots={c.banner.photos}
        actions={
          <>
            <Button asChild variant="default" size="wide">
              <a href={c.banner.buttonHref}>
                {c.banner.buttonLabel}
              </a>
            </Button>
            <a className="text-link" href={phoneHref}>
              <Phone aria-hidden="true" />
              {phone}
            </a>
          </>
        }
      />

      {c.sections.map((section, i) => {
        const size = MATERIAL_IMAGE_SIZES[section.image] ?? { width: 1200, height: 1500 };
        return (
        <section
          className="mat-section"
          data-flip={i % 2 === 1}
          id={section.id}
          key={section.id}
        >
          <Reveal className="mat-media">
            <Image
              src={section.image}
              alt={section.alt}
              width={size.width}
              height={size.height}
              sizes="(max-width: 860px) 100vw, 50vw"
            />
          </Reveal>
          <Reveal className="mat-copy" delay={120}>
            <p className="eyebrow dark">
              {String(i + 1).padStart(2, "0")} · {section.label}
            </p>
            <h2>{section.title}</h2>
            {section.copy.map((paragraph, pi) => (
              <p key={pi}>{paragraph.text}</p>
            ))}
            <ul className="mat-notes">
              {section.notes.map((note, ni) => (
                <li key={ni}>{note.text}</li>
              ))}
            </ul>
          </Reveal>
        </section>
        );
      })}

      <ConsultationBand
        eyebrow={c.consultation.eyebrow}
        title={c.consultation.title}
        copy={c.consultation.copy}
      />
    </>
  );
}
