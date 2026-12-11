import type { Metadata } from "next";
import { withSeo } from "@/lib/cms/seo";
import ConsultationBand from "@/components/ConsultationBand";
import JsonLd from "@/components/JsonLd";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import RoomGallery from "@/components/RoomGallery";
import { Button } from "@/components/ui/button";
import { getContent } from "@/lib/cms/store";
import { defaults } from "@/content/cms/our-work-other-rooms";
import { abs, breadcrumbLd, pageMetadata } from "@/lib/seo";
import { getSite } from "@/lib/cms/site";

export async function generateMetadata(): Promise<Metadata> {
  return withSeo("our-work-other-rooms", pageMetadata({
    title: "Other Rooms | Our Work | Poggenpohl Atlanta",
    description:
      "Poggenpohl cabinetry beyond the kitchen: bathrooms, bars and wine rooms, built-ins, pantries and offices from Atelier Living Group in Atlanta.",
    path: "/our-work/other-rooms",
    image: "/showroom/other-rooms/bathrooms-02.jpg",
    imageAlt: "A freestanding bath beside a floating white vanity under tall windows",
  }));
}

export default async function OtherRoomsPage() {
  const { phone, phoneHref } = await getSite();
  const c = await getContent("page.our-work-other-rooms", defaults);
  const ld = [
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Our Work", path: "/our-work" },
      { name: "Other Rooms", path: "/our-work/other-rooms" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": abs("/our-work/other-rooms"),
      name: "Other Rooms | Our Work | Poggenpohl Atlanta",
      url: abs("/our-work/other-rooms"),
      ...(c.banner.shots[0] ? { primaryImageOfPage: abs(c.banner.shots[0].src) } : {}),
    },
  ];
  return (
    <>
      <JsonLd data={ld} />

      <PageBanner
        crumb="Other Rooms"
        trail={[{ label: "Our Work", href: "/our-work" }]}
        title={c.banner.title}
        intro={c.banner.intro}
        tag={c.banner.tag}
        shots={c.banner.shots}
        actions={
          <>
            <Button asChild variant="default" size="wide">
              <a href={c.banner.primaryHref}>{c.banner.primaryLabel}</a>
            </Button>
            <Button asChild variant="outline" size="wide">
              <a href={phoneHref}>{c.banner.callLabel} {phone}</a>
            </Button>
          </>
        }
      />

      <section className="rooms section-pad" aria-label="Other rooms">
        <div className="shell">
          {c.sections.map((section, i) =>
            section.photos.length ? (
              <div className="room-section" key={`${section.title}-${i}`}>
                <Reveal className="room-head">
                  <h2>{section.title}</h2>
                  {section.intro ? <p>{section.intro}</p> : null}
                </Reveal>
                <RoomGallery title={section.title} photos={section.photos} />
              </div>
            ) : null,
          )}
          {c.note ? <p className="room-note">{c.note}</p> : null}
        </div>
      </section>

      <ConsultationBand />
    </>
  );
}
