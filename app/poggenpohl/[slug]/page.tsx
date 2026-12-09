import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import ConsultationBand from "@/components/ConsultationBand";
import FilmSection from "@/components/FilmSection";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import { collectionPhotos, filmsFor } from "@/content/media";
import { Button } from "@/components/ui/button";
import { getProduct, products } from "@/content/products";
import { getSite } from "@/lib/cms/site";
import { abs, breadcrumbLd, pageMetadata } from "@/lib/seo";

type Params = { slug: string };


export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};

  return pageMetadata({
    title: `Poggenpohl ${product.name} Atlanta`,
    description: `Explore the Poggenpohl ${product.name} kitchen collection in Atlanta, and book a design consultation or showroom visit with Atelier Living Group.`,
    path: `/poggenpohl/${product.slug}`,
    image: product.heroImage.src,
    imageWidth: 1920,
    imageHeight: 1080,
    imageAlt: product.heroAlt,
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { phone, phoneHref } = await getSite();
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const { panorama } = product;
  const path = `/poggenpohl/${product.slug}`;
  const ld = [
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Poggenpohl", path: "/poggenpohl" },
      { name: product.name, path },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: `Poggenpohl ${product.name}`,
      description: product.intro,
      brand: { "@type": "Brand", name: "Poggenpohl" },
      image: [product.heroImage.src, product.panorama?.image.src]
        .filter((src): src is string => Boolean(src))
        .map(abs),
      url: abs(path),
      seller: { "@id": abs("/#business") },
    },
  ];

  return (
    <>
      <JsonLd data={ld} />

      <header className="pdp-hero" id="top">
        {product.video ? (
          <video
            className="pdp-hero-video"
            src={product.video.src}
            poster={product.video.poster}
            aria-label={product.heroAlt}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        ) : (
          <Image
            className="pdp-hero-video"
            src={product.heroImage.src}
            alt={product.heroAlt}
            fill
            sizes="100vw"
            style={{ objectPosition: product.heroImage.position }}
            priority
          />
        )}
        <div className="pdp-hero-shade" />
        <div className="pdp-hero-copy">
          <nav className="crumbs on-dark" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/poggenpohl">Poggenpohl</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{product.name}</span>
          </nav>
          <Image
            className="brand-logo on-dark pdp-hero-logo"
            src="/brand/poggenpohl-logo-black.svg"
            alt="Poggenpohl"
            width={75}
            height={48}
            unoptimized
          />
          <h1>{product.name}</h1>
          <p className="pdp-tagline">{product.tagline}</p>
          <div className="pdp-actions">
            <Button asChild variant="light" size="wide">
              <a href="#consultation">Let’s Talk</a>
            </Button>
            <Button asChild variant="ghost" size="wide">
              <Link scroll={false} href="/showroom">
                Plan a showroom visit
              </Link>
            </Button>
          </div>
        </div>
        {product.specs.length ? (
        <ul className="pdp-hero-specs" aria-label="Key figures">
          {product.specs.map((spec) => (
            <li key={spec.label}>
              <strong>{spec.value}</strong>
              <span>{spec.label}</span>
            </li>
          ))}
        </ul>
        ) : null}
      </header>

      <section className="pdp-pillars" aria-label={`The ${product.name} idea`}>
        <ul>
          {product.pillars.map((pillar, i) => (
            <li key={pillar.word}>
              <span className="pdp-pillar-no">{String(i + 1).padStart(2, "0")}</span>
              <h2>{pillar.word}</h2>
              <p>{pillar.line}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-pad pdp-intro">
        <div className="shell pdp-intro-grid">
          <Reveal className="pdp-intro-head">
            <span className="pdp-facet" aria-hidden="true" />
            <p className="eyebrow dark">The concept</p>
            <h2>{product.introTitle}</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="pdp-lede">{product.intro}</p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad pdp-features" aria-label="Design details">
        <div className="shell">
          {product.features.map((feature, i) => (
            <Reveal as="article" className="pdp-feature" key={feature.title}>
              <div className="pdp-feature-media">
                <div className="img-fx pdp-feature-img">
                <Image
                  src={feature.image.src}
                  alt={feature.image.alt}
                  width={feature.image.width}
                  height={feature.image.height}
                  sizes="(max-width: 860px) 100vw, 45vw"
                />
                </div>
              </div>
              <div className="pdp-feature-body">
                <span className="pdp-feature-index" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="step-label">{feature.eyebrow}</p>
                <h3>{feature.title}</h3>
                <p>{feature.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {panorama ? (
      <section className="pdp-panorama" aria-label={panorama.title}>
        <Image
          src={panorama.image.src}
          alt={panorama.image.alt}
          fill
          sizes="100vw"
          style={{ objectPosition: panorama.image.position }}
        />
        <div className="pdp-panorama-shade" />
        <Reveal className="pdp-panorama-copy">
          <p className="eyebrow">{panorama.eyebrow}</p>
          <h2>{panorama.title}</h2>
          <p>{panorama.copy}</p>
        </Reveal>
      </section>
      ) : null}

      {product.gallery.length ? (
      <section className="section-pad pdp-gallery" aria-label="Gallery">
        <div className="shell">
          <Reveal>
            <div className="pdp-gallery-grid">
              {product.gallery.map((image) => (
                <figure key={image.src}>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes="(max-width: 700px) 100vw, 50vw"
                  />
                </figure>
              ))}
            </div>
          </Reveal>
          <Reveal className="pdp-gallery-note">
            <p>{product.galleryNote}</p>
          </Reveal>
        </div>
      </section>
      ) : null}

      {(collectionPhotos[product.slug] ?? []).length >= 4 ? (
        <section className="section-pad pdp-more" aria-label={`More ${product.name} photography`}>
          <div className="shell">
            <Reveal className="ed-head">
              <p className="eyebrow dark">More photography</p>
              <h2>{product.name}, in more rooms.</h2>
            </Reveal>
            <ul className="pdp-more-grid">
              {collectionPhotos[product.slug].map((image) => (
                <li key={image.src}>
                  <figure>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    />
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <FilmSection
        id="films"
        title={`${product.name} on film.`}
        films={filmsFor(product.slug)}
        lead
        tone="dark"
      />

      <section className="area-section section-pad" aria-label="Visit the showroom">
        <div className="shell area-grid">
          <Reveal>
            <p className="eyebrow">See it in person</p>
            <h2>Plan a visit to the Terminus 100 showroom.</h2>
            <p>
              Handle the fronts, compare finishes in real light and talk the
              plan through with the person who will specify it. Private
              sessions are by appointment in Buckhead.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ul className="tick-list on-dark">
              <li>
                <ArrowRight aria-hidden="true" />
                Poggenpohl displays and a full finish library
              </li>
              <li>
                <ArrowRight aria-hidden="true" />
                Drawings and specifications your trades can build from
              </li>
              <li>
                <ArrowRight aria-hidden="true" />
                Reply within one business day
              </li>
            </ul>
            <div className="pdp-actions">
              <Button asChild variant="light" size="wide">
                <Link scroll={false} href="/showroom">
                  Showroom details
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="ghost" size="wide">
                <a href={phoneHref}>Call {phone}</a>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <ConsultationBand
        eyebrow={`Poggenpohl ${product.name}`}
        title={`Book your ${product.name} design consultation.`}
        copy={`Tell us about the residence and how you want to live in it. We will take you through ${product.name} properly and prepare a plan for your space.`}
        image={product.closingImage.src}
      />
    </>
  );
}
