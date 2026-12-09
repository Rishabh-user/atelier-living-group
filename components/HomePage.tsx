import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import type { ReactNode } from "react";

import ConsultationInvite from "@/components/ConsultationInvite";
import FilmSection from "@/components/FilmSection";
import Reveal from "@/components/Reveal";
import { films } from "@/content/media";
import { Button } from "@/components/ui/button";
import { buildStructuredData } from "@/content/site";
import type { HomeContent, HomeTile } from "@/content/cms/home";
import type { Site } from "@/lib/cms/site";

/** Uploaded and edited photos have no known size; the card crops them with object-fit. */
const TILE_W = 1200;
const TILE_H = 1500;

type Tile = HomeTile;

/** Same layout as Collections: eyebrow, heading, three tall cards. */
function TileSection({
  id,
  eyebrow,
  heading,
  items,
}: {
  id: string;
  eyebrow: string;
  heading: string;
  items: Tile[];
}) {
  return (
    <section className="collections-ed collections-ed-next" id={id}>
      <div className="shell">
        <Reveal className="ed-head">
          <p className="eyebrow dark">{eyebrow}</p>
          <h2>{heading}</h2>
        </Reveal>
        <ul className="ed-grid">
          {items.map((item, i) => (
            <Reveal as="li" key={item.name} delay={i * 100}>
              <Link href={item.href} scroll={false}>
                <span className="ed-media">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={TILE_W}
                    height={TILE_H}
                    sizes="(max-width: 860px) 100vw, 30vw"
                  />
                </span>
                <span className="ed-name">{item.name}</span>
                <span className="ed-line">{item.line}</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function HomePage({
  hero,
  content: c,
  site,
}: {
  hero: ReactNode;
  content: HomeContent;
  site: Site;
}) {
  const { address, hours, phone, phoneHref } = site;
  const structuredData = buildStructuredData({
    address,
    phoneHref,
    hours,
    socialProfiles: site.socialLinks.map((l) => l.url).filter(Boolean),
  });
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {hero}

      {/* 02 · German heritage */}
      <section className="heritage" id="heritage">
        <Reveal className="heritage-media img-fx">
          <Image
            src={c.heritage.image}
            alt={c.heritage.alt}
            width={1000}
            height={1000}
            sizes="(max-width: 960px) 100vw, 50vw"
          />
        </Reveal>
        <Reveal className="heritage-copy" delay={120}>
          <Image
            className="brand-logo"
            src="/brand/poggenpohl-logo-black.svg"
            alt="Poggenpohl"
            width={75}
            height={48}
            unoptimized
          />
          <p className="eyebrow dark">{c.heritage.eyebrow}</p>
          <h2>{c.heritage.heading}</h2>
          <p>{c.heritage.text}</p>
          <Button asChild variant="default" size="wide">
            <Link href={c.heritage.buttonHref} scroll={false}>
              {c.heritage.buttonLabel}
            </Link>
          </Button>
          <p className="brand-signature">{c.heritage.signature}</p>
        </Reveal>
      </section>

      {/* 03 · Collections */}
      <section className="collections-ed" id="collections">
        <div className="shell">
          <Reveal className="ed-head">
            <p className="eyebrow dark">{c.collections.eyebrow}</p>
            <h2>{c.collections.heading}</h2>
          </Reveal>
          <ul className="ed-grid">
            {c.collections.items.map((item, i) => (
              <Reveal as="li" key={item.name} delay={i * 100}>
                <Link href={item.href} scroll={false}>
                  <span className="ed-media">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      width={TILE_W}
                      height={TILE_H}
                      sizes="(max-width: 860px) 100vw, 30vw"
                    />
                  </span>
                  <span className="ed-name">{item.name}</span>
                  <span className="ed-line">{item.line}</span>
                </Link>
              </Reveal>
            ))}
          </ul>
          <div className="ed-more">
            <Link className="text-link" href="/poggenpohl" scroll={false}>
              {c.collections.moreLabel}
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 04 · One strong image */}
      <section className="spaces" aria-label="Spaces that inspire">
        <Reveal className="spaces-media">
          <Image
            src={c.spaces.image}
            alt={c.spaces.alt}
            fill
            sizes="100vw"
          />
          <div className="spaces-scrim" />
          <div className="spaces-copy">
            <p className="eyebrow">{c.spaces.eyebrow}</p>
            <h2>{c.spaces.heading}</h2>
            <Link className="hero-link" href={c.spaces.linkHref} scroll={false}>
              {c.spaces.linkLabel}
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          {c.spaces.credit ? <p className="spaces-credit">{c.spaces.credit}</p> : null}
        </Reveal>
      </section>

      <TileSection
        id="design-concepts"
        eyebrow={c.concepts.eyebrow}
        heading={c.concepts.heading}
        items={c.concepts.items}
      />
      <TileSection
        id="materials"
        eyebrow={c.materials.eyebrow}
        heading={c.materials.heading}
        items={c.materials.items}
      />

      <FilmSection
        id="films"
        title={c.films.title}
        films={films.filter((f) => ["taglio-film", "modo-gravity-of-light", "segmento-pavia"].includes(f.id))}
        tone="dark"
      />

      {/* 05 · The Atelier experience */}
      <section className="atelier-ex" id="experience">
        <div className="shell">
          <Reveal className="ed-head">
            <p className="eyebrow dark">{c.experience.eyebrow}</p>
            <h2>{c.experience.heading}</h2>
          </Reveal>
          <ol className="ex-list">
            {c.experience.steps.map((step, i) => (
              <Reveal as="li" key={step.label} delay={i * 100}>
                <div className="img-fx ex-media">
                  <Image
                    src={step.image}
                    alt={step.alt}
                    width={TILE_W}
                    height={TILE_H}
                    sizes="(max-width: 860px) 100vw, 30vw"
                  />
                </div>
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3>{step.label}</h3>
                <p>{step.copy}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 06 · Visit the showroom */}
      <section className="visit" id="showroom">
        <Reveal className="visit-media">
          <Image
            src={c.visit.image}
            alt={c.visit.alt}
            width={1000}
            height={1000}
            sizes="(max-width: 960px) 100vw, 50vw"
          />
        </Reveal>
        <Reveal className="visit-copy" delay={120}>
          <p className="eyebrow dark">{c.visit.eyebrow}</p>
          <h2>{c.visit.heading}</h2>
          <p>{c.visit.text}</p>
          <address>
            <strong>{address.building} Buckhead</strong>
            {address.street}, {address.city}, {address.region}{" "}
            {address.postalCode}
          </address>
          <dl className="visit-hours">
            {hours.map((row) => (
              <div key={row.day}>
                <dt>{row.day}</dt>
                <dd>{row.time}</dd>
              </div>
            ))}
          </dl>
          <div className="visit-actions">
            <Button asChild variant="default" size="wide">
              <Link href="/contact?interest=visit#enquiry" scroll={false}>
                {c.visit.buttonLabel}
              </Link>
            </Button>
            <a className="text-link" href={phoneHref}>
              <Phone aria-hidden="true" />
              {phone}
            </a>
            <a
              className="text-link"
              href={address.mapsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Get directions
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </section>

      {/* 07 · Private consultation */}
      <section className="invite-section" id="consultation">
        <Reveal className="shell invite-grid">
          <div>
            <p className="eyebrow dark">{c.consultation.eyebrow}</p>
            <h2>{c.consultation.heading}</h2>
            <p>{c.consultation.text}</p>
          </div>
          <ConsultationInvite />
        </Reveal>
      </section>

    </>
  );
}
