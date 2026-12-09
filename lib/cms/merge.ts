/**
 * Merges a saved document over the defaults that ship with the code. Objects
 * are merged key by key; arrays and everything else are replaced by the saved
 * value. So a new field added to the defaults appears automatically, while a
 * saved list (hours, menu items, slides) is used exactly as saved.
 */
export function deepMerge<T>(defaults: T, saved: unknown): T {
  if (saved === undefined || saved === null) return defaults;
  if (Array.isArray(defaults) || Array.isArray(saved)) {
    return (Array.isArray(saved) ? saved : defaults) as T;
  }
  if (isPlainObject(defaults) && isPlainObject(saved)) {
    const out: Record<string, unknown> = { ...defaults };
    for (const key of Object.keys(saved)) {
      out[key] = key in defaults ? deepMerge((defaults as Record<string, unknown>)[key], saved[key]) : saved[key];
    }
    return out as T;
  }
  return (typeof saved === typeof defaults ? saved : defaults) as T;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
