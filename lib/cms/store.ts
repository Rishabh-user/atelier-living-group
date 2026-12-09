import "server-only";

import { cache } from "react";
import { eq, like } from "drizzle-orm";

import { ensureSchema, getBlogDb, isBlogDbConfigured } from "@/db/blog-db";
import { siteContent } from "@/db/schema";
import { deepMerge } from "@/lib/cms/merge";

/**
 * Editable content lives in the same database as the blog: one JSON document
 * per key. Anything not saved falls back to the defaults in /content/cms, so
 * the site always renders, even with no database or an empty one.
 */

const readRaw = cache(async (key: string): Promise<unknown> => {
  if (!isBlogDbConfigured()) return undefined;
  try {
    await ensureSchema();
    const [row] = await getBlogDb().select().from(siteContent).where(eq(siteContent.key, key)).limit(1);
    return row ? JSON.parse(row.value) : undefined;
  } catch (error) {
    console.error(`cms: could not read "${key}", using the built-in content`, error);
    return undefined;
  }
});

/** The saved content for a key merged over its defaults. */
export async function getContent<T>(key: string, defaults: T): Promise<T> {
  return deepMerge(defaults, await readRaw(key));
}

/** What is saved for a key, or undefined when it has never been edited. */
export async function getSaved(key: string): Promise<unknown> {
  return readRaw(key);
}

export async function saveContent(key: string, value: unknown, by?: string): Promise<void> {
  await ensureSchema();
  const now = new Date().toISOString();
  const json = JSON.stringify(value);
  await getBlogDb()
    .insert(siteContent)
    .values({ key, value: json, updatedAt: now, updatedBy: by ?? null })
    .onConflictDoUpdate({ target: siteContent.key, set: { value: json, updatedAt: now, updatedBy: by ?? null } });
}

export async function resetContent(key: string): Promise<void> {
  await ensureSchema();
  await getBlogDb().delete(siteContent).where(eq(siteContent.key, key));
}

/** Every saved document whose key starts with `prefix`, newest edit first. */
export async function listContent(prefix: string): Promise<{ key: string; value: unknown; updatedAt: string }[]> {
  if (!isBlogDbConfigured()) return [];
  await ensureSchema();
  const rows = await getBlogDb()
    .select()
    .from(siteContent)
    .where(like(siteContent.key, `${prefix.replace(/[%_]/g, "")}%`));
  return rows
    .map((r) => ({ key: r.key, value: JSON.parse(r.value) as unknown, updatedAt: r.updatedAt }))
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}
