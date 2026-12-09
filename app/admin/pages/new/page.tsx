import Link from "next/link";

import NewPageForm from "@/components/admin/NewPageForm";
import { requireAdmin } from "@/lib/admin-auth";

export default async function NewPage() {
  await requireAdmin();
  return (
    <>
      <p className="adm-crumb">
        <Link href="/admin/pages">Pages</Link> / New page
      </p>
      <h1>Add a new page</h1>
      <p className="adm-muted">
        Start with a title. You can write the text, add a photo and set the SEO on the next screen. The page stays a
        draft until you publish it.
      </p>
      <NewPageForm />
    </>
  );
}
