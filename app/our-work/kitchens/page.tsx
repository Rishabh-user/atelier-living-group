import type { Metadata } from "next";
import { withSeo } from "@/lib/cms/seo";
import ProjectGallery from "@/components/ProjectGallery";
import ConsultationBand from "@/components/ConsultationBand";
import JsonLd from "@/components/JsonLd";
import PageBanner from "@/components/PageBanner";
import { Button } from "@/components/ui/button";
import { getContent } from "@/lib/cms/store";
import { defaults } from "@/content/cms/our-work-kitchens";
import { abs, breadcrumbLd, pageMetadata } from "@/lib/seo";
import { getSite } from "@/lib/cms/site";

export async function generateMetadata(): Promise<Metadata> {
  return withSeo("our-work-kitchens", pageMetadata({
  title: "Kitchens | Our Work | Poggenpohl Atlanta",
  description:
    "Recent Poggenpohl kitchens from Atelier Living Group in Atlanta and beyond: photography and a short note on each project.",
  path: "/our-work/kitchens",
  image: "/showroom/projects/rilman/2.jpg",
  imageWidth: 1800,
  imageHeight: 1200,
  imageAlt:
    "A contemporary courtyard house with a pool and a walnut-toned Poggenpohl kitchen",
}));
}

export default async function OurWorkPage() {
  const { phone, phoneHref } = await getSite();
  const c = await getContent("page.our-work-kitchens", defaults);
  const workLd = [
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Our Work", path: "/our-work" },
      { name: "Kitchens", path: "/our-work/kitchens" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": abs("/our-work/kitchens"),
      name: "Kitchens | Our Work | Poggenpohl Atlanta",
      url: abs("/our-work/kitchens"),
      ...(c.banner.shots[0] ? { primaryImageOfPage: abs(c.banner.shots[0].src) } : {}),
    },
  ];
  return (
    <>
      <JsonLd data={workLd} />

      <PageBanner
        crumb="Kitchens"
        trail={[{ label: "Our Work", href: "/our-work" }]}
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

      <section className="projects section-pad" id="projects" aria-label="Projects">
        <div className="shell">
          <div className="projects-list">
            {c.projects.map((project, i) => (
              <ProjectGallery key={`${project.slug}-${i}`} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      <ConsultationBand />
    </>
  );
}
