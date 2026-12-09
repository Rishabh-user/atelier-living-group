import Image from "next/image";
import type { Metadata } from "next";
import { withSeo } from "@/lib/cms/seo";
import {
  ArrowUpRight,
  Clock,
  LayoutGrid,
  MapPin,
  Palette,
  Phone,
} from "lucide-react";

import ConsultationBand from "@/components/ConsultationBand";
import DisplayGallery from "@/components/DisplayGallery";
import Counter from "@/components/Counter";
import JsonLd from "@/components/JsonLd";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { displayWord } from "@/content/showroom-displays";
import { abs, breadcrumbLd, pageMetadata } from "@/lib/seo";
import { getContent } from "@/lib/cms/store";
import { defaults } from "@/content/cms/showroom";
import { getSite } from "@/lib/cms/site";

export async function generateMetadata(): Promise<Metadata> {
  return withSeo("showroom", pageMetadata({
  title: "Poggenpohl Buckhead Showroom | Terminus 100 Atlanta",
  description:
    `Visit the Poggenpohl showroom at Terminus 100, Buckhead: ${displayWord} kitchen displays, a full finish library and private consultations.`,
  path: "/showroom",
  image: "/showroom/banner-1.jpg",
  imageWidth: 1400,
  imageHeight: 934,
  imageAlt:
    "Poggenpohl island and stools in a loft kitchen with tall steel-framed windows",
}));
}

const cardIcons = [MapPin, LayoutGrid, Palette];

export default async function ShowroomPage() {
  const { address, hours, phone, phoneHref } = await getSite();
  const c = await getContent("page.showroom", defaults);
  /**
   * The showroom is the premises of the business, so this points back at the
   * same @id rather than declaring a second, competing LocalBusiness.
   */
  const showroomLd = [
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Showroom", path: "/showroom" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": abs("/showroom"),
      name: "Poggenpohl Showroom in Buckhead, Atlanta",
      url: abs("/showroom"),
      about: { "@id": abs("/#business") },
      ...(c.banner.shots[0] ? { primaryImageOfPage: abs(c.banner.shots[0].src) } : {}),
    },
  ];
  return (
    <>
      <JsonLd data={showroomLd} />

      <PageBanner
        crumb="Showroom"
        title={c.banner.title}
        intro={c.banner.intro}
        tag={`${address.street} — Buckhead, ${address.city}`}
        shots={c.banner.shots}
        actions={
          <>
            <Button asChild variant="default" size="wide">
              <a href="#visit">{c.banner.planLabel}</a>
            </Button>
            <Button asChild variant="outline" size="wide">
              <a href={phoneHref}>{c.banner.callLabel} {phone}</a>
            </Button>
          </>
        }
      />

      <section className="projects section-pad" id="displays" aria-label="Kitchen displays">
        <div className="shell">
          <Reveal>
            <div className="section-heading">
              <p className="eyebrow dark">{c.displays.eyebrow}</p>
              <h2>
                {c.displays.heading}
              </h2>
              <p>
                {c.displays.text}
              </p>
            </div>
          </Reveal>
          <DisplayGallery displays={c.displays.items} />
        </div>
      </section>

      <section className="section-pad" id="visit">
        <div className="shell visit-grid">
          <Reveal className="visit-facts">
            <h2>{c.visit.heading}</h2>
            <ul>
              <li>
                <MapPin aria-hidden="true" />
                <div>
                  <strong>{address.building} Building</strong>
                  {address.street}
                  <br />
                  {address.city}, {address.region} {address.postalCode}
                </div>
              </li>
              <li>
                <Phone aria-hidden="true" />
                <div>
                  <strong>{c.visit.directLineLabel}</strong>
                  <a href={phoneHref}>{phone}</a>
                </div>
              </li>
              <li>
                <Clock aria-hidden="true" />
                <div>
                  <strong>{c.visit.hoursLabel}</strong>
                  <table className="hours-table">
                    <tbody>
                      {hours.map((row) => (
                        <tr key={row.day}>
                          <th scope="row">{row.day}</th>
                          <td>{row.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </li>
            </ul>
            <Button asChild variant="outline" size="wide" className="mt-8">
              <a
                href={address.mapsUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                {c.visit.mapsLabel}
                <ArrowUpRight />
              </a>
            </Button>
          </Reveal>

          <Reveal className="visit-media" delay={120}>
            <Image
              src={c.visit.image}
              alt={c.visit.alt}
              width={1000}
              height={1000}
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <div className="visit-badge">
              <strong>
                <Counter value={c.displays.items.length} />
              </strong>
              <span>{c.visit.badgeLabel}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="arrival section-pad" id="arrival" aria-label="Parking and entrance">
        <div className="shell">
          <Reveal>
            <div className="section-heading">
              <p className="eyebrow dark">{c.arrival.eyebrow}</p>
              <h2>{c.arrival.heading}</h2>
            </div>
          </Reveal>
          <div className="arrival-grid">
            {c.arrival.notes
              .filter((block) => block.lines.length > 0)
              .map((block, i) => (
                <Reveal key={`${block.title}-${i}`} delay={i * 80} className="arrival-card">
                  <h3>{block.title}</h3>
                  {block.lines.map((line, j) => (
                    <p key={`${line.text}-${j}`}>{line.text}</p>
                  ))}
                </Reveal>
              ))}
          </div>
          <Reveal delay={120}>
            <ul className="arrival-photos">
              {c.arrival.photos.map((photo, i) => (
                <li key={`${photo.image}-${i}`}>
                  <Image
                    src={photo.image}
                    alt={photo.alt}
                    width={1122}
                    height={1402}
                    sizes="(max-width: 700px) 100vw, 420px"
                  />
                  <span>{photo.caption}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="showroom section-pad">
        <div className="shell">
          <Reveal>
            <div className="section-heading">
              <p className="eyebrow dark">{c.highlights.eyebrow}</p>
              <h2>{c.highlights.heading}</h2>
            </div>
          </Reveal>
          <ul className="showroom-cards">
            {c.highlights.items.map((item, i) => {
              const Icon = cardIcons[i] ?? MapPin;
              return (
                <Reveal as="li" key={`${item.label}-${i}`} delay={i * 80}>
                  <span className="showroom-cards-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <strong>{item.value}</strong>
                  <span className="showroom-cards-label">{item.label}</span>
                  <p>{item.copy}</p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="visit-steps section-pad" aria-label="What to expect">
        <div className="shell">
          <Reveal>
            <div className="section-heading">
              <p className="eyebrow dark">{c.steps.eyebrow}</p>
              <h2>{c.steps.heading}</h2>
            </div>
          </Reveal>
          <ol className="visit-steps-list">
            {c.steps.items.map((step, i) => (
              <Reveal as="li" key={`${step.title}-${i}`} delay={i * 80}>
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="swatch-section section-pad"
        id="materials"
        aria-label="Finish library"
      >
        <div className="shell">
          <Reveal>
            <div className="section-heading">
              <p className="eyebrow dark">{c.finishes.eyebrow}</p>
              <h2>{c.finishes.heading}</h2>
            </div>
          </Reveal>
        </div>
        <div className="shell">
          <ul className="finish-trio">
            {c.finishes.photos.map((item, i) => (
              <li key={`${item.label}-${i}`}>
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={1000}
                  height={750}
                  sizes="(max-width: 700px) 100vw, 33vw"
                />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="swatch-strip">
          {c.finishes.swatches.map((material, i) => (
            <Reveal className="swatch" key={`${material.name}-${i}`} delay={i * 60}>
              <span
                className="swatch-chip"
                style={{ background: material.color }}
                aria-hidden="true"
              />
              <strong>{material.name}</strong>
              <span className="swatch-note">{material.note}</span>
            </Reveal>
          ))}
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
