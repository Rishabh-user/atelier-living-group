import ContentForm from "@/components/admin/ContentForm";
import { requireAdmin } from "@/lib/admin-auth";
import { isBlogDbConfigured } from "@/db/blog-db";
import { headerFooterSchema, settingsDefaults } from "@/content/cms/settings";
import { getContent } from "@/lib/cms/store";

export default async function HeaderFooterPage() {
  await requireAdmin();
  const initial = await getContent("settings", settingsDefaults);
  return (
    <>
      <h1>Header &amp; Footer</h1>
      <p className="adm-muted">
        The menu across the top of every page, the footer links and the footer text.
      </p>
      {isBlogDbConfigured() ? null : (
        <p className="adm-flash adm-flash-error">No database is connected, so changes cannot be saved.</p>
      )}
      <ContentForm contentKey="settings" schema={headerFooterSchema} initial={initial} viewHref="/" />
    </>
  );
}
