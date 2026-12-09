import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import JsonLd from "@/components/JsonLd";
import Markdown from "@/components/Markdown";
import { customKey, customPageDefaults, type CustomPage } from "@/content/cms/custom-page";
import { isAdmin } from "@/lib/admin-auth";
import { deepMerge } from "@/lib/cms/merge";
import { getSaved } from "@/lib/cms/store";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

async function load(slug: string): Promise<CustomPage | null> {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) return null;
  const saved = await getSaved(customKey(slug));
  if (!saved) return null;
  return deepMerge(customPageDefaults(""), saved);
}

/** A draft is a 404 for everyone, including admins, unless the admin opens it with ?preview=1. */
async function canView(page: CustomPage, preview: boolean): Promise<boolean> {
  return page.published || (preview && (await isAdmin()));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const page = await load(slug);
  if (!page || !page.published) return { title: "Page not found", robots: { index: false, follow: true } };
  const meta = pageMetadata({
    title: page.metaTitle || page.title,
    description: page.metaDescription || page.intro || page.title,
    path: `/${slug}`,
    ...(page.image ? { image: page.image, imageAlt: page.imageAlt || page.title } : {}),
  });
  return page.noindex ? { ...meta, robots: { index: false, follow: true } } : meta;
}

export default async function CustomPageView({
  params,
  searchParams,
}: Params & { searchParams: Promise<{ preview?: string }> }) {
  const { slug } = await params;
  const { preview } = await searchParams;
  const page = await load(slug);
  if (!page || !(await canView(page, preview === "1"))) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: page.title, path: `/${slug}` },
        ])}
      />
      <section className="privacy section-pad">
        <div className="shell privacy-shell">
          {!page.published ? <p className="privacy-updated">Draft preview. Only you can see this page.</p> : null}
          {page.eyebrow ? <p className="eyebrow dark">{page.eyebrow}</p> : null}
          <h1>{page.title}</h1>
          {page.intro ? <p className="privacy-updated">{page.intro}</p> : null}
          {page.image ? (
            <Image
              src={page.image}
              alt={page.imageAlt}
              width={1600}
              height={900}
              sizes="(max-width: 960px) 100vw, 900px"
              style={{ width: "100%", height: "auto", margin: "0 0 32px" }}
            />
          ) : null}
          {page.body.trim() ? <Markdown>{page.body}</Markdown> : null}
        </div>
      </section>
    </>
  );
}
