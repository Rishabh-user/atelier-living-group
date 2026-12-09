import Image from "next/image";
import type { Metadata } from "next";
import { withSeo } from "@/lib/cms/seo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import ConsultationBand from "@/components/ConsultationBand";
import JsonLd from "@/components/JsonLd";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { abs, breadcrumbLd, pageMetadata } from "@/lib/seo";
import { images } from "@/content/site";
import { getSite } from "@/lib/cms/site";
import { getContent } from "@/lib/cms/store";
import { defaults, type PanelContent } from "@/content/cms/poggenpohl";

export async function generateMetadata(): Promise<Metadata> {
  return withSeo("poggenpohl", pageMetadata({
  title: "Poggenpohl Dealer for Atlanta & Georgia",
  description:
    "The exclusive Poggenpohl dealer for Atlanta and Georgia. Explore TAGLIO, ALVOLO, Solitaire, +MODO, +SEGMENTO and +VENOVO.",
  path: "/poggenpohl",
  // Banner plate 1 is portrait; social cards want landscape.
  image: images.poggenpohlB,
  imageWidth: 1920,
  imageHeight: 1080,
  imageAlt: "Poggenpohl German kitchen with architectural cabinetry",
}));
}

/**
 * The page is about the brand, and the dealership is the relationship worth
 * stating outright - it is the query this page competes for.
 */
const buildPoggenpohlLd = (concepts: PanelContent[]) => [
  breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Poggenpohl", path: "/poggenpohl" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": abs("/poggenpohl"),
    name: "Poggenpohl Dealer for Atlanta & Georgia",
    url: abs("/poggenpohl"),
    about: {
      "@type": "Brand",
      name: "Poggenpohl",
      description:
        "German kitchen manufacturer founded in Herford in 1892, represented in Atlanta and Georgia by Atelier Living Group.",
      url: "https://www.poggenpohl.com/",
    },
    mainEntity: {
      "@type": "Service",
      name: "Poggenpohl kitchen dealership for Atlanta and Georgia",
      serviceType: "German kitchen cabinetry",
      brand: { "@type": "Brand", name: "Poggenpohl" },
      provider: { "@id": abs("/#business") },
      areaServed: { "@type": "State", name: "Georgia" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Poggenpohl design concepts",
        itemListElement: concepts.map((concept) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Product",
            name: concept.name,
            description: concept.copy,
            brand: { "@type": "Brand", name: "Poggenpohl" },
            image: abs(concept.image),
          },
        })),
      },
    },
  },
];

type PanelItem = PanelContent;

/**
 * Alternating image/text panels, shared by the collections and the design
 * concepts so both read the same way. A concept without an inner page yet
 * simply has no button.
 */
function PanelList({ items }: { items: PanelItem[] }) {
  return (
    <div className="concept-list">
      {items.map((item, i) => (
        <Reveal as="article" className="concept-panel" key={item.name}>
          <div className="concept-media">
            <Image
              className="concept-logo"
              src="/brand/poggenpohl-logo-black.svg"
              alt="Poggenpohl"
              width={75}
              height={48}
              unoptimized
            />
            <Image
              src={item.image}
              alt={`Poggenpohl ${item.name} kitchen`}
              width={1200}
              height={900}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="concept-body">
            <span className="concept-index" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3>{item.name}</h3>
            <p>{item.copy}</p>
            {item.href ? (
              <Button asChild variant="default" size="wide" className="mt-8">
                <Link scroll={false} href={item.href}>
                  Explore {item.name}
                  <ArrowRight />
                </Link>
              </Button>
            ) : null}
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export default async function PoggenpohlPage() {
  const [{ phone, phoneHref }, c] = await Promise.all([getSite(), getContent("page.poggenpohl", defaults)]);
  return (
    <>
      <JsonLd data={buildPoggenpohlLd(c.concepts.items)} />

      <PageBanner
        crumb="Poggenpohl"
        title={c.banner.title}
        intro={c.banner.intro}
        tag={c.banner.tag}
        shots={c.banner.photos}
        actions={
          <>
            <Button asChild variant="default" size="wide">
              <a href="#collections">{c.banner.buttonLabel}</a>
            </Button>
            <Button asChild variant="outline" size="wide">
              <a href={phoneHref}>Call {phone}</a>
            </Button>
          </>
        }
      />

      <section className="statement" aria-label="Poggenpohl statement">
        <div className="statement-grid">
          <Reveal className="statement-quote">
            <span className="statement-mark" aria-hidden="true">
              &ldquo;
            </span>
            <blockquote>
              <p>{c.statement.quote}</p>
                <cite>{c.statement.cite}</cite>
            </blockquote>
          </Reveal>
          <figure className="statement-media">
            <Image
              src={c.statement.image}
              alt={c.statement.alt}
              width={1000}
              height={1000}
              sizes="(max-width: 960px) 100vw, 45vw"
            />
            <figcaption>
              <strong>{c.statement.captionTitle}</strong>
              <span>{c.statement.captionText}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section-pad" id="collections">
        <div className="shell">
          <Reveal>
            <div className="section-heading">
              <p className="eyebrow dark">{c.collections.eyebrow}</p>
              <h2>{c.collections.heading}</h2>
            </div>
          </Reveal>
          <PanelList items={c.collections.items} />
        </div>
      </section>

      {/* Concepts alternate sides so the page reads as a sequence of rooms. */}
      <section className="section-pad" id="concepts">
        <div className="shell">
          <Reveal>
            <div className="section-heading">
              <p className="eyebrow dark">{c.concepts.eyebrow}</p>
              <h2>{c.concepts.heading}</h2>
            </div>
          </Reveal>
          <PanelList items={c.concepts.items} />
        </div>
      </section>

      <section className="area-section section-pad" aria-label="Dealer role">
        <div className="shell area-grid">
          <Reveal>
            <p className="eyebrow dark">{c.dealer.eyebrow}</p>
            <h2>{c.dealer.heading}</h2>
            <p>{c.dealer.text}</p>
          </Reveal>
          <Reveal delay={120}>
            <ul className="tick-list on-dark">
              {c.dealer.points.map((point, pi) => (
                <li key={pi}>
                  <ArrowRight aria-hidden="true" />
                  {point.text}
                </li>
              ))}
            </ul>
            <Button asChild variant="light" size="wide" className="mt-9">
              <Link scroll={false} href="/showroom">
                {c.dealer.buttonLabel}
                <ArrowRight />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <ConsultationBand
        eyebrow={c.consultation.eyebrow}
        title={c.consultation.title}
        copy={c.consultation.copy}
        image={c.consultation.image}
      />
    </>
  );
}
