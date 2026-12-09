import Image from "next/image";
import type { Metadata } from "next";
import { withSeo } from "@/lib/cms/seo";

import ConsultationBand from "@/components/ConsultationBand";
import JsonLd from "@/components/JsonLd";
import TeamSection from "@/components/TeamSection";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { defaults } from "@/content/cms/about";
import { getContent } from "@/lib/cms/store";
import { getSite } from "@/lib/cms/site";
import { abs, breadcrumbLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";

export async function generateMetadata(): Promise<Metadata> {
  return withSeo("about", pageMetadata({
  title: "About Us | Poggenpohl Atlanta",
  description:
    "The Atlanta design team behind the Poggenpohl showroom in Buckhead: personalized design, service and expertise for luxury German kitchens.",
  path: "/about",
}));
}

const paragraphs = (text: string) => text.split("\n").map((p) => p.trim()).filter(Boolean);

const ld = breadcrumbLd([
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
]);

export default async function AboutPage() {
  const [{ phone, phoneHref }, c] = await Promise.all([getSite(), getContent("page.about", defaults)]);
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
          <h1>{c.hero.heading}</h1>
          <p>{c.hero.intro}</p>
          <div className="about-hero-actions">
            <Button asChild variant="default" size="wide">
              <Link href={c.hero.primaryHref} scroll={false}>{c.hero.primaryLabel}</Link>
            </Button>
            <Button asChild variant="outline" size="wide">
              <a href={phoneHref}>{c.hero.phoneLabel} {phone}</a>
            </Button>
          </div>
        </div>
        <figure className="about-hero-photo">
          <Image
            src={c.hero.photo}
            alt={c.hero.photoAlt}
            width={1400}
            height={1665}
            sizes="(max-width: 900px) 100vw, 56vw"
            priority
          />
          <figcaption>{c.hero.caption}</figcaption>
        </figure>
      </header>

      <section className="section-pad">
        <div className="shell about-story">
          <Reveal>
            <p className="eyebrow dark">{c.approach.eyebrow}</p>
            <h2>{c.approach.heading}</h2>
          </Reveal>
          <Reveal delay={120}>
            {paragraphs(c.approach.paragraphs).map((text) => (
              <p key={text}>{text}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section-pad about-steps">
        <div className="shell">
          <ol className="about-steps-list">
            {c.steps.map((step) => (
              <Reveal as="li" key={step.label}>
                <div className="img-fx about-step-media">
                  <Image src={step.image} alt={step.alt} width={1000} height={1000} sizes="(max-width: 860px) 100vw, 33vw" />
                </div>
                <p className="step-label">{step.label}</p>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <TeamSection eyebrow={c.team.eyebrow} heading={c.team.heading} members={c.team.members} />

      <ConsultationBand />
    </>
  );
}
