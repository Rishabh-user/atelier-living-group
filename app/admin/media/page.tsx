import CopyButton from "@/components/admin/CopyButton";
import DeleteMediaButton from "@/components/admin/DeleteMediaButton";
import MediaUploader from "@/components/admin/MediaUploader";
import { requireAdmin } from "@/lib/admin-auth";
import { isBlogDbConfigured } from "@/db/blog-db";
import { listMedia, type MediaItem } from "@/lib/media";

export default async function MediaPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requireAdmin();
  const { saved } = await searchParams;
  if (!isBlogDbConfigured()) {
    return (
      <div className="adm-card adm-empty">
        <h1>Connect a database</h1>
        <p>Photos are stored in your Turso database.</p>
      </div>
    );
  }
  let items: MediaItem[] = [];
  let failure = false;
  try {
    items = await listMedia();
  } catch (error) {
    console.error("admin: could not list media", error);
    failure = true;
  }
  return (
    <>
      <h1>Media library</h1>
      <p className="adm-muted">Upload photos here, then pick them from any photo field in the admin.</p>
      {saved === "deleted" ? <p className="adm-flash">Photo deleted.</p> : null}
      {failure ? <p className="adm-flash adm-flash-error">Could not load the library.</p> : null}
      <MediaUploader />
      {items.length === 0 ? (
        <p className="adm-muted">No uploaded photos yet.</p>
      ) : (
        <ul className="adm-lib-grid adm-lib-page">
          {items.map((item) => (
            <li key={item.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.url} alt="" loading="lazy" />
              <span>{item.name}</span>
              <small className="adm-muted">{Math.round(item.size / 1024)} KB</small>
              <div className="adm-lib-actions">
                <CopyButton text={item.url} />
                <DeleteMediaButton id={item.id} name={item.name} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
