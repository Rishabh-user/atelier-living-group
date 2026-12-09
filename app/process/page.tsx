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
import { defaults } from "@/content/cms/process";
import { defaults as faqDefaults } from "@/content/cms/faq";
import { getContent } from "@/lib/cms/store";
import { getSite } from "@/lib/cms/site";

export async function generateMetadata(): Promise<Metadata> {
  return withSeo("process", pageMetadata({
  title: "Our Design-Build Process",
  description:
    "Inspire, Experience, Plan: how Atelier Living Group takes a luxury kitchen from first conversation to specification, coordination and installation.",
  path: "/process",
  // Both banner plates are square or portrait, so the 1200x630 card wins.
}));
}

/** One entry per non-empty line of an editable multi-line text box. */
const lines = (text: string) => text.split("\n").map((l) => l.trim()).filter(Boolean);

export default async function ProcessPage() {
  const [{ phone, phoneHref }, c, faq] = await Promise.all([
    getSite(),
    getContent("page.process", defaults),
    getContent("page.faq", faqDefaults),
  ]);

  /**
   * HowTo mirrors the phases the page walks through, so the step names in
   * the markup and in the schema stay in step automatically.
   */
  const processLd = [
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: c.banner.crumb, path: "/process" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "@id": abs("/process#howto"),
      name: c.howTo.name,
      description: c.howTo.description,
      step: c.steps.map((phase, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: phase.title,
        text: phase.copy,
        image: abs(phase.image),
      })),
    },
  ];

  return (
    <>
      <JsonLd data={processLd} />

      <PageBanner
        crumb={c.banner.crumb}
        title={c.banner.title}
        intro={c.banner.intro}
        tag={c.banner.tag}
        shots={c.banner.shots}
        actions={
          <>
            <Button asChild variant="default" size="wide">
              <a href="#phase-01">{c.banner.primaryLabel}</a>
            </Button>
            <Button asChild variant="outline" size="wide">
              <a href={phoneHref}>{c.banner.phoneLabel} {phone}</a>
            </Button>
          </>
        }
      />

      {/* --------------------------------------------------- The phases */}
      <section className="section-pad">
        <div className="shell">
          <ol className="phase-list">
            {c.steps.map((step, si) => (
              <Reveal
                as="li"
                className="phase"
                key={`${step.label}-${si}`}
                id={`phase-${step.number}`}
              >
                <div className="phase-media">
                  <Image
                    src={step.image}
                    alt={step.alt}
                    width={1200}
                    height={900}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <span className="phase-number" aria-hidden="true">
                    {step.number}
                  </span>
                </div>

                <div className="phase-copy">
                  <p className="step-label">{step.label}</p>
                  <h2>{step.title}</h2>
                  <p className="phase-lede">{step.copy}</p>
                  <ul className="tick-list">
                    {lines(step.details).map((item, i) => (
                      <li key={`${item}-${i}`}>
                        <ArrowRight aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ----------------------------------------------- What you receive */}
      <section className="area-section section-pad" aria-label="What you receive">
        <div className="shell area-grid">
          <Reveal>
            <p className="eyebrow dark">{c.receive.eyebrow}</p>
            <h2>{c.receive.heading}</h2>
            <p>{c.receive.text}</p>
          </Reveal>
          <Reveal delay={120}>
            <ul className="tick-list on-dark">
              {lines(c.receive.items).map((item, i) => (
                <li key={`${item}-${i}`}>
                  <ArrowRight aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <Button asChild variant="light" size="wide" className="mt-9">
              <Link scroll={false} href={c.receive.buttonHref}>
                {c.receive.buttonLabel}
                <ArrowRight />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------- FAQ */}
      <section className="faq section-pad">
        <div className="shell">
          <Reveal>
            <div className="section-heading narrow">
              <p className="eyebrow dark">{c.faq.eyebrow}</p>
              <h2>{c.faq.heading}</h2>
            </div>
          </Reveal>
          <div className="faq-list">
            {faq.items.slice(0, 6).map((item, i) => (
              <Reveal as="article" key={`${item.question}-${i}`} delay={(i % 3) * 70}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ConsultationBand
        eyebrow={c.consultation.eyebrow}
        title={c.consultation.title}
        copy={c.consultation.copy}
        image={c.consultation.image}
        imageAlt={c.consultation.alt}
      />
    </>
  );
}
