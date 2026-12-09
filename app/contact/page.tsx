import Image from "next/image";
import type { Metadata } from "next";
import { withSeo } from "@/lib/cms/seo";
import { ArrowUpRight, Check, Clock, MapPin, Phone } from "lucide-react";

import InquiryForm from "@/components/InquiryForm";
import JsonLd from "@/components/JsonLd";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { abs, breadcrumbLd, pageMetadata } from "@/lib/seo";
import { serviceAreas } from "@/content/site";
import { defaults } from "@/content/cms/contact";
import { getContent } from "@/lib/cms/store";
import { getSite } from "@/lib/cms/site";

export async function generateMetadata(): Promise<Metadata> {
  return withSeo("contact", pageMetadata({
  title: "Contact & Private Consultation",
  description:
    "Book a private consultation at the Poggenpohl showroom in Buckhead, Atlanta: luxury kitchen design-build, German cabinetry and appliance planning.",
  path: "/contact",
  // Both banner plates are square or portrait, so the 1200x630 card wins.
}));
}

const contactLd = [
  breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": abs("/contact"),
    name: "Contact Atelier Living Group",
    url: abs("/contact"),
    about: { "@id": abs("/#business") },
  },
];

const interestToProjectType: Record<string, string> = {
  new: "Luxury kitchen design-build",
  renovation: "Premium kitchen remodeling",
  collab: "Architect / designer collaboration",
  visit: "Showroom appointment",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string }>;
}) {
  const [{ address, hours, phone, phoneHref }, c] = await Promise.all([getSite(), getContent("page.contact", defaults)]);
  const { interest } = await searchParams;
  const defaultProjectType = interest ? interestToProjectType[interest] : undefined;

  return (
    <>
      <JsonLd data={contactLd} />

      <PageBanner
        crumb={c.banner.crumb}
        title={c.banner.title}
        intro={c.banner.intro}
        tag={c.banner.tag}
        shots={c.banner.shots}
        actions={
          <>
            <Button asChild variant="default" size="wide">
              <a href="#enquiry">{c.banner.primaryButton}</a>
            </Button>
            <Button asChild variant="outline" size="wide">
              <a href={phoneHref}>{c.banner.callLabel} {phone}</a>
            </Button>
          </>
        }
      />

      {/* ------------------------------------------------ Form + details */}
      <section className="section-pad" id="enquiry">
        <div className="shell contact-grid contact-v2-grid">
          <Reveal className="contact-form-col">
            <p className="eyebrow dark">{c.form.eyebrow}</p>
            <h2>{c.form.heading}</h2>
            <p className="contact-lede">{c.form.lede}</p>
            <ul className="contact-promises">
              {c.form.promises.map((p) => (
                <li key={p.text}>
                  <Check aria-hidden="true" />
                  {p.text}
                </li>
              ))}
            </ul>
            <div className="contact-form-card">
              <InquiryForm
                source="contact"
                ariaLabel="Contact page consultation request"
                defaultProjectType={defaultProjectType}
              />
            </div>
          </Reveal>

          <Reveal className="contact-card" delay={120}>
            <figure className="contact-card-media">
              <Image
                src={c.form.image}
                alt={c.form.alt}
                width={1000}
                height={1000}
                sizes="(max-width: 960px) 100vw, 40vw"
              />
            </figure>
            <div className="contact-card-body">
              <p className="eyebrow">{c.card.eyebrow}</p>
              <a className="contact-card-phone" href={phoneHref}>
                <Phone aria-hidden="true" />
                {phone}
              </a>

              <div className="contact-card-row">
                <MapPin aria-hidden="true" />
                <address>
                  <strong>{address.building} Building</strong>
                  {address.street}
                  <br />
                  {address.city}, {address.region} {address.postalCode}
                </address>
              </div>

              <div className="contact-card-row">
                <Clock aria-hidden="true" />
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

              <figure className="contact-entrance">
                <Image
                  src={c.card.entranceImage}
                  alt={c.card.entranceAlt}
                  width={1122}
                  height={1402}
                  sizes="120px"
                />
                <figcaption>
                  <strong>{c.card.entranceTitle}</strong>
                  {c.card.entranceText}
                </figcaption>
              </figure>

              <Button asChild variant="light" size="wide" className="w-full">
                <a
                  href={address.mapsUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {c.card.directionsLabel}
                  <ArrowUpRight />
                </a>
              </Button>

              <div className="contact-card-areas">
                <strong>{c.card.areasHeading}</strong>
                <ul>
                  {serviceAreas.map((area) => (
                    <li key={area}>{area}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------- What happens next */}
      <section className="contact-next section-pad" aria-label={c.next.ariaLabel}>
        <div className="shell">
          <Reveal>
            <div className="section-heading">
              <p className="eyebrow dark">{c.next.eyebrow}</p>
              <h2>{c.next.heading}</h2>
            </div>
          </Reveal>
          <ol className="contact-steps">
            {c.next.steps.map((step, i) => (
              <Reveal as="li" key={step.number} delay={i * 80}>
                <span className="contact-step-number" aria-hidden="true">
                  {step.number}
                </span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
