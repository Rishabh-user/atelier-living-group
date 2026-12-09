"use client";

import { useActionState, useState } from "react";
import Link from "next/link";

import { createPageAction, type FormState } from "@/app/admin/actions";
import { slugify } from "@/content/cms/custom-page";

export default function NewPageForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(createPageAction, {});
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [edited, setEdited] = useState(false);
  const shown = edited ? slug : slugify(title);

  return (
    <form action={action} className="adm-card adm-cat-form">
      {state.error ? (
        <p className="adm-flash adm-flash-error" role="alert">
          {state.error}
        </p>
      ) : null}
      <label className="adm-field">
        <span>Page title</span>
        <input
          name="title"
          value={title}
          maxLength={120}
          required
          placeholder="e.g. Terms of Service"
          onChange={(e) => setTitle(e.target.value)}
        />
      </label>
      <label className="adm-field">
        <span>Page address</span>
        <input
          name="slug"
          value={shown}
          maxLength={60}
          onChange={(e) => {
            setEdited(true);
            setSlug(slugify(e.target.value));
          }}
        />
        <small className="adm-muted">The page will be at /{shown || "…"}</small>
      </label>
      <div className="adm-imgpick-actions">
        <button type="submit" className="adm-btn adm-btn-primary" disabled={pending}>
          {pending ? "Creating..." : "Create page"}
        </button>
        <Link className="adm-row-btn" href="/admin/pages">
          Cancel
        </Link>
      </div>
    </form>
  );
}
