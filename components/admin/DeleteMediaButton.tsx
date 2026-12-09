"use client";

import { useActionState } from "react";

import { deleteMediaAction, type FormState } from "@/app/admin/actions";

export default function DeleteMediaButton({ id, name }: { id: number; name: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(deleteMediaAction, {});
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm(`Delete "${name}"? Anywhere it is used will show a broken picture.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="adm-row-btn adm-danger" disabled={pending}>
        Delete
      </button>
      {state.error ? <p className="adm-inline-error">{state.error}</p> : null}
    </form>
  );
}
