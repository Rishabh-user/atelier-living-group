import ContentForm from "@/components/admin/ContentForm";
import { requireAdmin } from "@/lib/admin-auth";
import { isBlogDbConfigured } from "@/db/blog-db";
import { settingsDefaults, settingsSchema } from "@/content/cms/settings";
import { getContent } from "@/lib/cms/store";

export default async function SettingsPage() {
  await requireAdmin();
  const initial = await getContent("settings", settingsDefaults);
  return (
    <>
      <h1>Site settings</h1>
      <p className="adm-muted">
        Phone, address, opening hours, header menu, footer and social links. Used on every page.
      </p>
      {isBlogDbConfigured() ? null : (
        <p className="adm-flash adm-flash-error">No database is connected, so changes cannot be saved.</p>
      )}
      <ContentForm contentKey="settings" schema={settingsSchema} initial={initial} viewHref="/" />
    </>
  );
}
