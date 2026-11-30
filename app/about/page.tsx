import Image from "next/image";
import type { Metadata } from "next";

import ConsultationBand from "@/components/ConsultationBand";
import JsonLd from "@/components/JsonLd";
import TeamSection from "@/components/TeamSection";
import { teamPhoto } from "@/content/team";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { journey, phone, phoneHref } from "@/content/site";
import { abs, breadcrumbLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata: Metadata = pageMetadata({
  title: "About Us | Poggenpohl Atlanta",
  description:
    "The Atlanta design team behind the Poggenpohl showroom in Buckhead: personalized design, service and expertise for luxury German kitchens.",
  path: "/about",
});

const ld = breadcrumbLd([
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
]);

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[ld, { "@context": "https://schema.org", "@type": "AboutPage", "@id": abs("/about"), url: abs("/about"), about: { "@id": abs("/#business") } }]} />

      <header className="about-hero">
        <div className="about-hero-text">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">About</span>
          </nav>
          <h1>The Atlanta team behind the Poggenpohl experience.</h1>
          <p>
            Atelier Living Group brings German kitchen architecture to Atlanta and Georgia
            through personalised design, service and expertise, from the first conversation
            to the final installation.
          </p>
          <div className="about-hero-actions">
            <Button asChild variant="default" size="wide">
              <Link href="/contact#enquiry" scroll={false}>Let’s Talk</Link>
            </Button>
            <Button asChild variant="outline" size="wide">
              <a href={phoneHref}>Call {phone}</a>
            </Button>
          </div>
        </div>
        <figure className="about-hero-photo">
          <Image
            src={`/team/${teamPhoto.file}`}
            alt={teamPhoto.alt}
            width={teamPhoto.width}
            height={teamPhoto.height}
            sizes="(max-width: 900px) 100vw, 56vw"
            priority
          />
          <figcaption>The Atelier Living Group team at the Terminus 100 showroom, Buckhead.</figcaption>
        </figure>
      </header>

      <section className="section-pad">
        <div className="shell about-story">
          <Reveal>
            <p className="eyebrow dark">Our approach</p>
            <h2>Not a purchase. A remarkable living environment.</h2>
          </Reveal>
          <Reveal delay={120}>
            <p>
              Atelier Living Group is the exclusive Poggenpohl dealer for
              Atlanta and Georgia. We work between architecture, interiors and
              the rituals of home, so that a kitchen is planned as part of how
              you live, not as a run of cabinetry.
            </p>
            <p>
              The experience is intentionally private: fewer, better choices,
              exact planning, tactile materials and German production quality.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad about-steps">
        <div className="shell">
          <ol className="about-steps-list">
            {journey.map((step) => (
              <Reveal as="li" key={step.label}>
                <div className="img-fx about-step-media">
                  <Image src={step.image} alt={step.imageAlt} width={1000} height={1000} sizes="(max-width: 860px) 100vw, 33vw" />
                </div>
                <p className="step-label">{step.label}</p>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <TeamSection />

      <ConsultationBand />
    </>
  );
}
