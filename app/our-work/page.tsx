import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { withSeo } from "@/lib/cms/seo";
import ConsultationBand from "@/components/ConsultationBand";
import JsonLd from "@/components/JsonLd";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { getContent } from "@/lib/cms/store";
import { defaults } from "@/content/cms/our-work";
import { abs, breadcrumbLd, pageMetadata } from "@/lib/seo";
import { getSite } from "@/lib/cms/site";

export async function generateMetadata(): Promise<Metadata> {
  return withSeo("our-work", pageMetadata({
    title: "Our Work | Poggenpohl in Atlanta",
    description:
      "Poggenpohl kitchens and other rooms from Atelier Living Group in Atlanta and beyond: photography and a short note on each project.",
    path: "/our-work",
    image: "/showroom/projects/rilman/2.jpg",
    imageWidth: 1800,
    imageHeight: 1200,
    imageAlt:
      "A contemporary courtyard house with a pool and a walnut-toned Poggenpohl kitchen",
  }));
}

export default async function OurWorkPage() {
  const { phone, phoneHref } = await getSite();
  const c = await getContent("page.our-work", defaults);
  const workLd = [
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Our Work", path: "/our-work" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": abs("/our-work"),
      name: "Our Work | Poggenpohl in Atlanta",
      url: abs("/our-work"),
      ...(c.banner.shots[0] ? { primaryImageOfPage: abs(c.banner.shots[0].src) } : {}),
    },
  ];
  return (
    <>
      <JsonLd data={workLd} />

      <PageBanner
        crumb="Our Work"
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

      <section className="work-hub section-pad" aria-labelledby="work-hub-title">
        <div className="shell">
          <Reveal>
            <h2 id="work-hub-title" className="work-hub-title">{c.cardsHeading}</h2>
          </Reveal>
          <ul className="work-hub-grid">
            {c.cards.map((card, i) => (
              <li key={`${card.href}-${i}`}>
                <Link href={card.href} className="work-card">
                  <span className="work-card-photo">
                    <Image
                      src={card.image}
                      alt={card.imageAlt}
                      fill
                      sizes="(max-width: 800px) 100vw, 50vw"
                      unoptimized
                    />
                  </span>
                  <span className="work-card-body">
                    <span className="work-card-title">{card.title}</span>
                    <span className="work-card-text">{card.text}</span>
                    <span className="work-card-cta">{card.cta} <span aria-hidden="true">→</span></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ConsultationBand />
    </>
  );
}
