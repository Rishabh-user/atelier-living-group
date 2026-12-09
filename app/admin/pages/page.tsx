import Link from "next/link";

import { requireAdmin } from "@/lib/admin-auth";
import { pages } from "@/content/cms/pages";
import { getSaved, listContent } from "@/lib/cms/store";
import { CUSTOM_PREFIX, type CustomPage } from "@/content/cms/custom-page";

export default async function PagesList({ searchParams }: { searchParams: Promise<{ deleted?: string }> }) {
  await requireAdmin();
  const { deleted } = await searchParams;
  const custom = await listContent(CUSTOM_PREFIX).catch(() => []);
  const edited = await Promise.all(pages.map(async (p) => Boolean(await getSaved(`seo.${p.slug}`))));
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Pages</h1>
          <p className="adm-muted">Choose a page to edit its content and its SEO (title, description, share image).</p>
        </div>
        <Link className="adm-btn adm-btn-primary" href="/admin/pages/new">
          Add new page
        </Link>
      </div>
      {deleted ? <p className="adm-flash">Page deleted.</p> : null}
      <div className="adm-card adm-pages">
        <table className="adm-table">
          <thead>
            <tr>
              <th>Page</th>
              <th>Address</th>
              <th>Editable</th>
              <th>SEO</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {pages.map((p, i) => (
              <tr key={p.slug}>
                <td>
                  <Link href={`/admin/pages/${p.slug}`}>
                    <strong>{p.label}</strong>
                  </Link>
                </td>
                <td className="adm-muted">{p.path}</td>
                <td>{p.content ? "Content + SEO" : "SEO"}</td>
                <td>{edited[i] ? "Customised" : "Default"}</td>
                <td className="adm-pages-actions">
                  <Link className="adm-btn" href={`/admin/pages/${p.slug}`}>
                    Edit
                  </Link>
                  <a className="adm-row-btn" href={p.path} target="_blank" rel="noreferrer">
                    View
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {custom.length > 0 ? (
        <>
          <h2 className="adm-subhead">Pages you created</h2>
          <div className="adm-card adm-pages">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Page</th>
                  <th>Address</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {custom.map((row) => {
                  const slug = row.key.slice(CUSTOM_PREFIX.length);
                  const doc = row.value as CustomPage;
                  return (
                    <tr key={row.key}>
                      <td>
                        <Link href={`/admin/pages/${slug}`}>
                          <strong>{doc.title || slug}</strong>
                        </Link>
                      </td>
                      <td className="adm-muted">/{slug}</td>
                      <td>{doc.published ? "Published" : "Draft"}</td>
                      <td className="adm-pages-actions">
                        <Link className="adm-btn" href={`/admin/pages/${slug}`}>
                          Edit
                        </Link>
                        <a className="adm-row-btn" href={doc.published ? `/${slug}` : `/${slug}?preview=1`} target="_blank" rel="noreferrer">
                          {doc.published ? "View" : "Preview"}
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      ) : null}
    </>
  );
}
