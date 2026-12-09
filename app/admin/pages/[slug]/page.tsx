import Link from "next/link";
import { notFound } from "next/navigation";

import ContentForm from "@/components/admin/ContentForm";
import { requireAdmin } from "@/lib/admin-auth";
import { isBlogDbConfigured } from "@/db/blog-db";
import { pageContent } from "@/content/cms/page-content";
import { pageBySlug } from "@/content/cms/pages";
import { seoDefaults, seoSchema } from "@/content/cms/seo";
import DeletePageButton from "@/components/admin/DeletePageButton";
import { customKey, customPageDefaults, customPageSchema } from "@/content/cms/custom-page";
import { getContent, getSaved } from "@/lib/cms/store";

export default async function EditPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  await requireAdmin();
  const { slug } = await params;
  const { tab } = await searchParams;
  const page = pageBySlug(slug);
  if (!page) {
    const saved = await getSaved(customKey(slug));
    if (!saved) notFound();
    const doc = await getContent(customKey(slug), customPageDefaults(""));
    return (
      <>
        <p className="adm-crumb">
          <Link href="/admin/pages">Pages</Link> / {doc.title || slug}
        </p>
        <div className="adm-head">
          <h1>{doc.title || slug}</h1>
          <DeletePageButton pageKey={customKey(slug)} title={doc.title || slug} />
        </div>
        <p className="adm-muted">
          Address: /{slug}. {doc.published ? "This page is live." : "This page is a draft. Tick Published and save to put it on the website; until then only you can preview it."}
        </p>
        <ContentForm
          key={customKey(slug)}
          contentKey={customKey(slug)}
          schema={customPageSchema}
          initial={doc}
          viewHref={doc.published ? `/${slug}` : `/${slug}?preview=1`}
          allowReset={false}
        />
      </>
    );
  }

  const active = page.content && pageContent[slug] && tab !== "seo" ? "content" : "seo";
  const base = `/admin/pages/${slug}`;

  return (
    <>
      <p className="adm-crumb">
        <Link href="/admin/pages">Pages</Link> / {page.label}
      </p>
      <h1>{page.label}</h1>
      {isBlogDbConfigured() ? null : (
        <p className="adm-flash adm-flash-error">No database is connected, so changes cannot be saved.</p>
      )}
      <div className="adm-tabs" role="tablist">
        {page.content ? (
          <Link href={base} aria-current={active === "content" ? "page" : undefined}>
            Content
          </Link>
        ) : null}
        <Link href={`${base}?tab=seo`} aria-current={active === "seo" ? "page" : undefined}>
          SEO
        </Link>
      </div>
      {!page.content ? (
        <p className="adm-muted">
          The text and photos of this page are not editable yet. You can change how it appears in Google and when shared.
        </p>
      ) : null}

      {active === "content" ? (
        <ContentForm
          key="content"
          contentKey={`page.${slug}`}
          schema={pageContent[slug].schema}
          initial={await getContent(`page.${slug}`, pageContent[slug].defaults)}
          viewHref={page.path}
        />
      ) : (
        <ContentForm
          key="seo"
          contentKey={`seo.${slug}`}
          schema={seoSchema}
          initial={await getContent(`seo.${slug}`, seoDefaults(page))}
          viewHref={page.path}
        />
      )}
    </>
  );
}
