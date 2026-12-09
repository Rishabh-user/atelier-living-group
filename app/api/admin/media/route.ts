import { isAdmin } from "@/lib/admin-auth";
import { isBlogDbConfigured } from "@/db/blog-db";
import { listMedia } from "@/lib/media";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** The image library, for the picker in the admin. Admin only. */
export async function GET() {
  if (!(await isAdmin())) return Response.json({ error: "Sign in again." }, { status: 401 });
  if (!isBlogDbConfigured()) {
    return Response.json({ items: [] }, { headers: { "Cache-Control": "no-store" } });
  }
  try {
    return Response.json({ items: await listMedia() }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("admin: could not list media", error);
    return Response.json({ error: "Could not load the library." }, { status: 500 });
  }
}
