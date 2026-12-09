"use client";

import { useState, useTransition } from "react";

import { resetContentAction, saveContentAction } from "@/app/admin/actions";
import ImagePicker from "@/components/admin/ImagePicker";
import type { Field, Schema } from "@/lib/cms/fields";

type Json = Record<string, unknown>;

const isObject = (v: unknown): v is Json => typeof v === "object" && v !== null && !Array.isArray(v);

/** Returns a copy of `root` with `value` set at `path`. */
function setIn(root: unknown, path: (string | number)[], value: unknown): unknown {
  if (path.length === 0) return value;
  const [head, ...rest] = path;
  if (typeof head === "number") {
    const list = Array.isArray(root) ? [...root] : [];
    list[head] = setIn(list[head], rest, value);
    return list;
  }
  const obj = isObject(root) ? { ...root } : {};
  obj[head] = setIn(obj[head], rest, value);
  return obj;
}

const getIn = (root: unknown, path: (string | number)[]): unknown =>
  path.reduce<unknown>((acc, key) => (acc == null ? undefined : (acc as Record<string | number, unknown>)[key]), root);

function blankItem(fields: Field[]): Json {
  const item: Json = {};
  for (const f of fields) {
    if (f.type === "group") item[f.name] = blankItem(f.fields);
    else if (f.type === "list") item[f.name] = [];
    else if (f.type === "toggle") item[f.name] = false;
    else item[f.name] = "";
  }
  return item;
}

type Ctx = { data: unknown; set: (path: (string | number)[], value: unknown) => void };

function FieldView({ field, base, ctx }: { field: Field; base: (string | number)[]; ctx: Ctx }) {
  // A group with an empty name only labels its fields; it adds no level to the data.
  const path = field.name === "" ? base : [...base, field.name];
  const id = `f-${path.join("-")}`;

  if (field.type === "group") {
    return (
      <fieldset className="adm-cms-group">
        <legend>{field.label}</legend>
        {field.help ? <p className="adm-muted">{field.help}</p> : null}
        <div className="adm-cms-fields">
          {field.fields.map((child) => (
            <FieldView key={child.name || child.label} field={child} base={path} ctx={ctx} />
          ))}
        </div>
      </fieldset>
    );
  }

  if (field.type === "list") {
    const rows = (Array.isArray(getIn(ctx.data, path)) ? getIn(ctx.data, path) : []) as Json[];
    const move = (from: number, to: number) => {
      if (to < 0 || to >= rows.length) return;
      const next = [...rows];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      ctx.set(path, next);
    };
    return (
      <div className="adm-cms-list">
        <div className="adm-cms-list-head">
          <h3>{field.label}</h3>
          {field.help ? <p className="adm-muted">{field.help}</p> : null}
        </div>
        {rows.map((row, i) => {
          const title = field.titleField ? String(row?.[field.titleField] ?? "") : "";
          return (
            <details key={i} className="adm-cms-row" open={rows.length <= 3}>
              <summary>
                <span className="adm-cms-row-n">{i + 1}</span>
                <span className="adm-cms-row-title">{title || `${field.itemLabel} ${i + 1}`}</span>
                <span className="adm-cms-row-move">
                  <button
                    type="button"
                    className="adm-row-btn"
                    aria-label={`Move ${field.itemLabel} ${i + 1} up`}
                    disabled={i === 0}
                    onClick={(e) => {
                      e.preventDefault();
                      move(i, i - 1);
                    }}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="adm-row-btn"
                    aria-label={`Move ${field.itemLabel} ${i + 1} down`}
                    disabled={i === rows.length - 1}
                    onClick={(e) => {
                      e.preventDefault();
                      move(i, i + 1);
                    }}
                  >
                    ↓
                  </button>
                </span>
              </summary>
              <div className="adm-cms-fields">
                {field.fields.map((child) => (
                  <FieldView key={child.name} field={child} base={[...path, i]} ctx={ctx} />
                ))}
              </div>
              <div className="adm-cms-row-actions">
                <button type="button" className="adm-row-btn" onClick={() => move(i, i - 1)} disabled={i === 0}>
                  Move up
                </button>
                <button
                  type="button"
                  className="adm-row-btn"
                  onClick={() => move(i, i + 1)}
                  disabled={i === rows.length - 1}
                >
                  Move down
                </button>
                {field.fixed ? null : (
                  <button
                    type="button"
                    className="adm-row-btn adm-danger"
                    onClick={() => {
                      if (window.confirm(`Remove this ${field.itemLabel}?`)) {
                        ctx.set(path, rows.filter((_, k) => k !== i));
                      }
                    }}
                  >
                    Remove
                  </button>
                )}
              </div>
            </details>
          );
        })}
        {field.fixed ? null : (
          <button type="button" className="adm-btn" onClick={() => ctx.set(path, [...rows, blankItem(field.fields)])}>
            Add {field.itemLabel}
          </button>
        )}
      </div>
    );
  }

  const value = getIn(ctx.data, path);

  if (field.type === "toggle") {
    return (
      <label className="adm-switch" htmlFor={id}>
        <input id={id} type="checkbox" role="switch" checked={Boolean(value)} onChange={(e) => ctx.set(path, e.target.checked)} />
        <span className="adm-switch-track" aria-hidden="true" />
        <span className="adm-switch-text">
          <strong>{field.label}</strong>
          {field.help ? <small>{field.help}</small> : null}
        </span>
      </label>
    );
  }

  if (field.type === "image") {
    return (
      <div className="adm-field">
        <span>{field.label}</span>
        <ImagePicker value={String(value ?? "")} onChange={(url) => ctx.set(path, url)} label={field.label} />
        {field.help ? <small className="adm-muted">{field.help}</small> : null}
      </div>
    );
  }

  return (
    <label className="adm-field" htmlFor={id}>
      <span>{field.label}</span>
      {field.type === "textarea" ? (
        <textarea id={id} rows={4} value={String(value ?? "")} onChange={(e) => ctx.set(path, e.target.value)} />
      ) : (
        <input
          id={id}
          type={field.type === "url" ? "url" : "text"}
          value={String(value ?? "")}
          placeholder={field.placeholder}
          onChange={(e) => ctx.set(path, e.target.value)}
        />
      )}
      {field.help ? <small className="adm-muted">{field.help}</small> : null}
    </label>
  );
}

/** One generic editor for any document described by a schema. */
export default function ContentForm({
  contentKey,
  schema,
  initial,
  viewHref,
  allowReset = true,
}: {
  contentKey: string;
  schema: Schema;
  initial: unknown;
  viewHref?: string;
  allowReset?: boolean;
}) {
  const [data, setData] = useState<unknown>(initial);
  const [dirty, setDirty] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();

  const ctx: Ctx = {
    data,
    set: (path, value) => {
      setData((d: unknown) => setIn(d, path, value));
      setDirty(true);
      setMessage(null);
    },
  };

  const save = () =>
    start(async () => {
      const result = await saveContentAction(contentKey, JSON.stringify(data));
      setMessage({ ok: !result.error, text: result.error ?? "Saved. The change is live on the website." });
      if (!result.error) setDirty(false);
    });

  const reset = () => {
    if (!window.confirm("Put everything on this page back to the original content? Your edits will be lost.")) return;
    start(async () => {
      const result = await resetContentAction(contentKey);
      if (result.error) setMessage({ ok: false, text: result.error });
      else window.location.reload();
    });
  };

  return (
    <div className="adm-cms">
      <div className="adm-cms-bar">
        <button type="button" className="adm-btn adm-btn-primary" onClick={save} disabled={pending || !dirty}>
          {pending ? "Saving..." : "Save changes"}
        </button>
        {viewHref ? (
          <a className="adm-btn" href={viewHref} target="_blank" rel="noreferrer">
            View page
          </a>
        ) : null}
        {allowReset ? (
          <button type="button" className="adm-row-btn" onClick={reset} disabled={pending}>
            Reset to original
          </button>
        ) : null}
        <span className="adm-cms-status" aria-live="polite">
          {message ? (
            <span className={message.ok ? "adm-ok" : "adm-err"}>{message.text}</span>
          ) : dirty ? (
            "You have unsaved changes."
          ) : null}
        </span>
      </div>
      {schema.map((field) => (
        <FieldView key={field.name || field.label} field={field} base={[]} ctx={ctx} />
      ))}
      <div className="adm-cms-bar adm-cms-bar-end">
        <button type="button" className="adm-btn adm-btn-primary" onClick={save} disabled={pending || !dirty}>
          {pending ? "Saving..." : "Save changes"}
        </button>
      </div>
    </div>
  );
}
