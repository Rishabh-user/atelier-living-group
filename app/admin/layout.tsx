import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { logout } from "@/app/admin/actions";
import AdminNav from "@/components/admin/AdminNav";
import { isAdmin } from "@/lib/admin-auth";

// Never index or cache the dashboard.
export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const signedIn = await isAdmin();

  return (
    <div className={signedIn ? "adm adm-shell" : "adm"}>
      {signedIn ? (
        <aside className="adm-side">
          <Link className="adm-brand" href="/admin/homepage" aria-label="Atelier Living Group admin">
            <Image
              src="/brand/atelier-logo-on-light.png"
              alt="Atelier Living Group"
              width={1600}
              height={597}
              priority
            />
            <span>Admin</span>
          </Link>
          <AdminNav />
          <div className="adm-side-foot">
            <Link href="/" target="_blank">
              View site ↗
            </Link>
            <form action={logout}>
              <button type="submit" className="adm-row-btn">
                Sign out
              </button>
            </form>
          </div>
        </aside>
      ) : null}
      <div className="adm-main">
        <div className="adm-wrap">{children}</div>
      </div>
    </div>
  );
}
