import type { Metadata } from "next";
import { withSeo } from "@/lib/cms/seo";

import ConsultationBand from "@/components/ConsultationBand";
import FilmSection from "@/components/FilmSection";
import GalleryGrid from "@/components/GalleryGrid";
import JsonLd from "@/components/JsonLd";
import PageBanner from "@/components/PageBanner";
import { galleryItems } from "@/content/gallery";
import { films } from "@/content/media";
import { defaults } from "@/content/cms/media";
import { getContent } from "@/lib/cms/store";
import { abs, breadcrumbLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return withSeo("media", pageMetadata({
  title: "Media | Poggenpohl Atlanta",
  description:
    "Spaces designed with Atelier Living Group, and Poggenpohl kitchen photography from the six collections and reference projects around the world.",
  path: "/media",
  image: "/products/taglio/taglio-09.jpg",
  imageWidth: 1920,
  imageHeight: 1080,
  imageAlt: "Poggenpohl TAGLIO kitchen with faceted fronts",
}));
}

const ld = [
  breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Media", path: "/media" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": abs("/media"),
    name: "Media",
    url: abs("/media"),
    publisher: { "@id": abs("/#business") },
  },
];

export default async function MediaPage() {
  const c = await getContent("page.media", defaults);
  return (
    <>
      <JsonLd data={ld} />

      <PageBanner
        crumb={c.banner.crumb}
        title={c.banner.title}
        intro={c.banner.intro}
        tag={c.banner.tag}
        shots={c.banner.shots}
      />

      <FilmSection
        id="films"
        title={c.films.title}
        films={films}
        lead
        tone="dark"
      />

      <section className="section-pad gallery-section" id="inspiration">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow dark">{c.gallery.eyebrow}</p>
            <h2>{c.gallery.heading}</h2>
            <p>{c.gallery.text}</p>
          </div>
          <GalleryGrid items={galleryItems} />
        </div>
      </section>

      <ConsultationBand />
    </>
  );
}
