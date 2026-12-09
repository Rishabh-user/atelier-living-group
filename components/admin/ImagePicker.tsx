"use client";

import { useEffect, useRef, useState } from "react";

import { fetchLibrary, uploadImage, type LibraryItem } from "@/lib/cms/upload-client";

/**
 * Pick a picture: upload a new one, choose one already in the library, or (under
 * "Advanced") type the address of an image already on the site.
 */
export default function ImagePicker({
  value,
  onChange,
  label,
}: {
  value: string;
  onChange: (url: string) => void;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<LibraryItem[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  useEffect(() => {
    if (!open || items) return;
    fetchLibrary()
      .then(setItems)
      .catch((e: Error) => {
        setItems([]);
        setError(e.message);
      });
  }, [open, items]);

  const choose = (url: string) => {
    onChange(url);
    setOpen(false);
  };

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const url = await uploadImage(file);
      setItems(null);
      choose(url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="adm-imgpick">
      <div className="adm-imgpick-preview">
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" />
        ) : (
          <span>No photo</span>
        )}
      </div>
      <div className="adm-imgpick-side">
        <div className="adm-imgpick-actions">
          <button type="button" className="adm-btn" onClick={() => setOpen(true)}>
            {value ? "Change photo" : "Choose photo"}
          </button>
          {value ? (
            <button type="button" className="adm-row-btn" onClick={() => onChange("")}>
              Remove
            </button>
          ) : null}
        </div>
        <details className="adm-imgpick-adv">
          <summary>Advanced: use an image address</summary>
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/products/taglio/taglio-02.jpg"
            aria-label={`${label} address`}
          />
        </details>
      </div>

      <dialog
        ref={dialog}
        className="adm-modal"
        onClose={() => setOpen(false)}
      >
        <div className="adm-modal-body">
          <div className="adm-modal-head">
            <h3>{label}</h3>
            <button type="button" className="adm-row-btn" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
          <label className="adm-btn adm-btn-primary adm-upload-btn">
            {busy ? "Uploading..." : "Upload a new photo"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              disabled={busy}
              onChange={(e) => {
                void onFile(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </label>
          {error ? (
            <p className="adm-flash adm-flash-error" role="alert">
              {error}
            </p>
          ) : null}
          <h4>Or choose from your library</h4>
          {items === null ? (
            <p className="adm-muted">Loading...</p>
          ) : items.length === 0 ? (
            <p className="adm-muted">No uploaded photos yet. Upload one above.</p>
          ) : (
            <ul className="adm-lib-grid">
              {items.map((item) => (
                <li key={item.id}>
                  <button type="button" onClick={() => choose(item.url)} aria-label={`Use ${item.name}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.url} alt="" loading="lazy" />
                    <span>{item.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </dialog>
    </div>
  );
}
