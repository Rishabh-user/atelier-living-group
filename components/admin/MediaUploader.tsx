"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { uploadImage } from "@/lib/cms/upload-client";

export default function MediaUploader() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return (
    <div>
      <label className="adm-btn adm-btn-primary adm-upload-btn">
        {busy ? "Uploading..." : "Upload photos"}
        <input
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,image/gif"
          disabled={busy}
          onChange={async (e) => {
            const files = Array.from(e.target.files ?? []);
            e.target.value = "";
            if (!files.length) return;
            setBusy(true);
            setError("");
            try {
              for (const f of files) await uploadImage(f);
              router.refresh();
            } catch (err) {
              setError(err instanceof Error ? err.message : "Upload failed.");
            } finally {
              setBusy(false);
            }
          }}
        />
      </label>
      {error ? (
        <p className="adm-flash adm-flash-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
