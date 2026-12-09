import Image from "next/image";
import type { Metadata } from "next";
import { withSeo } from "@/lib/cms/seo";
import { Download } from "lucide-react";

import CatalogueViewer from "@/components/CatalogueViewer";
import ConsultationBand from "@/components/ConsultationBand";
import JsonLd from "@/components/JsonLd";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { books } from "@/content/catalogue";
import { getContent } from "@/lib/cms/store";
import { defaults } from "@/content/cms/catalogue";
import { abs, breadcrumbLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return withSeo("catalogue", pageMetadata({
  title: "Poggenpohl Catalogue | Download or Read Online",
  description:
    "Read the Poggenpohl Kitchen Architecture catalogue online as a 3D book, or download it as a PDF. Presented by Atelier Living Group in Atlanta.",
  path: "/catalogue",
  image: "/products/segmento/segmento-p02.jpg",
  imageWidth: 1920,
  imageHeight: 1277,
  imageAlt: "A Poggenpohl kitchen island in a concrete house",
}));
}

const ld = [
  breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Catalogue", path: "/catalogue" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": abs("/catalogue"),
    name: "Poggenpohl Catalogue",
    url: abs("/catalogue"),
    publisher: { "@id": abs("/#business") },
  },
];

export default async function CataloguePage() {
  const c = await getContent("page.catalogue", defaults);
  const [main] = c.downloads.items;

  return (
    <>
      <JsonLd data={ld} />

      <PageBanner
        crumb="Catalogue"
        title={c.banner.title}
        intro={c.banner.intro}
        tag={c.banner.tag}
        shots={c.banner.photos}
        actions={
          <>
            <Button asChild variant="default" size="wide">
              <a href={main.pdf} download>
                <Download aria-hidden="true" />
                {c.banner.downloadLabel}
              </a>
            </Button>
            <a className="text-link" href="#viewer">
              {c.banner.readLabel}
            </a>
          </>
        }
      />

      <section className="cat-section" id="viewer" aria-label="Catalogue viewer">
        <div className="shell">
          <Reveal className="ed-head">
            <p className="eyebrow">{c.viewer.eyebrow}</p>
            <h2>{c.viewer.heading}</h2>
          </Reveal>
          <CatalogueViewer />
        </div>
      </section>

      <section className="section-pad cat-downloads" aria-label="Downloads">
        <div className="shell">
          <Reveal className="ed-head">
            <p className="eyebrow dark">{c.downloads.eyebrow}</p>
            <h2>{c.downloads.heading}</h2>
          </Reveal>
          <ul className="cat-cards">
            {c.downloads.items.map((book, bi) => (
              <Reveal as="li" key={books[bi]?.id ?? bi}>
                <div className="cat-card-cover">
                  <Image
                    src={book.cover}
                    alt={`${book.title} cover`}
                    width={books[bi]?.width ?? 1341}
                    height={books[bi]?.height ?? 1934}
                    sizes="(max-width: 700px) 60vw, 220px"
                    unoptimized
                  />
                </div>
                <div className="cat-card-body">
                  <p className="eyebrow dark">{book.kicker}</p>
                  <h3>{book.title}</h3>
                  <p>{book.description}</p>
                  <a className="cat-download dark" href={book.pdf} download>
                    <Download aria-hidden="true" />
                    {c.downloads.downloadLabel}
                    <span>{book.pdfSize}</span>
                  </a>
                </div>
              </Reveal>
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
