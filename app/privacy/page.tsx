import type { Metadata } from "next";
import { withSeo } from "@/lib/cms/seo";

import JsonLd from "@/components/JsonLd";
import { getSite } from "@/lib/cms/site";
import { privacy, privacyPublished } from "@/content/privacy";
import Markdown from "@/components/Markdown";
import { defaults } from "@/content/cms/privacy";
import { getContent } from "@/lib/cms/store";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return withSeo("privacy", {
  ...pageMetadata({
    title: "Privacy Policy",
    description:
      "How Atelier Living Group collects, uses and protects the information you share with us.",
    path: "/privacy",
  }),
  // Kept out of search results until the approved policy text is in place.
  ...(privacyPublished ? {} : { robots: { index: false, follow: true } }),
});
}

export default async function PrivacyPage() {
  const [{ phone, phoneHref }, c] = await Promise.all([getSite(), getContent("page.privacy", defaults)]);
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />
      <section className="privacy section-pad">
        <div className="shell privacy-shell">
          <p className="eyebrow dark">{c.eyebrow}</p>
          <h1>{c.title}</h1>
          {c.updated ? <p className="privacy-updated">{c.updated}</p> : null}

          {c.body.trim() ? (
            <Markdown>{c.body}</Markdown>
          ) : privacyPublished ? (
            privacy.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))
          ) : (
            <p>
              {c.holdingText}{" "}
              <a href={phoneHref}>{phone}</a>.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
