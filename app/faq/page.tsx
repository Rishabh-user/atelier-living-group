import type { Metadata } from "next";
import { withSeo } from "@/lib/cms/seo";

import ConsultationBand from "@/components/ConsultationBand";
import JsonLd from "@/components/JsonLd";
import PageBanner from "@/components/PageBanner";
import { abs, breadcrumbLd, pageMetadata } from "@/lib/seo";
import { defaults } from "@/content/cms/faq";
import { getContent } from "@/lib/cms/store";

export async function generateMetadata(): Promise<Metadata> {
  return withSeo("faq", pageMetadata({
  title: "Poggenpohl FAQ | Atlanta",
  description:
    "Answers about Poggenpohl in Atlanta: the showroom, custom German cabinetry, appliance planning, remodeling and the areas we serve.",
  path: "/faq",
}));
}

export default async function FaqPage() {
  const c = await getContent("page.faq", defaults);
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": abs("/#faq"),
    mainEntity: c.items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: c.banner.crumb, path: "/faq" }]), faqLd]} />
      <PageBanner
        crumb={c.banner.crumb}
        title={c.banner.title}
        intro={c.banner.intro}
        tag={c.banner.tag}
        shots={c.banner.shots}
      />
      <section className="faq-v2 section-pad">
        <div className="shell">
          <div className="faq-v2-list">
            {c.items.map((faq, i) => (
              <details key={`${faq.question}-${i}`} name="faq" open={i === 0}>
                <summary>
                  <span className="faq-v2-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className="faq-v2-q">{faq.question}</span>
                  <span className="faq-v2-icon" aria-hidden="true" />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <ConsultationBand />
    </>
  );
}
