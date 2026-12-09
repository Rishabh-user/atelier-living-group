"use client";

import { useActionState } from "react";

import { deleteCustomPageAction, type FormState } from "@/app/admin/actions";

export default function DeletePageButton({ pageKey, title }: { pageKey: string; title: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(deleteCustomPageAction, {});
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm(`Delete the page "${title}"? This cannot be undone.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="key" value={pageKey} />
      <button type="submit" className="adm-row-btn adm-danger" disabled={pending}>
        Delete page
      </button>
      {state.error ? <p className="adm-inline-error">{state.error}</p> : null}
    </form>
  );
}
