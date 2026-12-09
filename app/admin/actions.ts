"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

import {
  SESSION_COOKIE,
  authenticate,
  clearLoginFailures,
  currentAdminId,
  createSessionValue,
  isAdminConfigured,
  loginBlocked,
  noteLoginFailure,
  requireAdmin,
} from "@/lib/admin-auth";
import {
  changePassword,
  createUser,
  deleteUser,
  usersAvailable,
} from "@/lib/admin-users";
import {
  MAX,
  blogAvailable,
  deleteCategory,
  deletePost,
  listCategoriesSafe,
  saveCategory,
  savePost,
  setStatus,
  slugify,
} from "@/lib/blog";

import { resetContent, saveContent } from "@/lib/cms/store";
import { CONTENT_KEYS, isCustomKey } from "@/lib/cms/keys";
import { CUSTOM_PREFIX, RESERVED_SLUGS, customKey, customPageDefaults, slugify as pageSlug } from "@/content/cms/custom-page";
import { getSaved } from "@/lib/cms/store";
import { deleteMedia } from "@/lib/media";

export type FormState = { error?: string; email?: string };

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function clientKey(): Promise<string> {
  const h = await headers();
  return (h.get("x-forwarded-for") ?? "local").split(",")[0].trim();
}

export async function login(_: FormState, formData: FormData): Promise<FormState> {
  if (!isAdminConfigured()) {
    return {
      error:
        "The admin is not set up yet. Add ADMIN_SESSION_SECRET (24+ characters) to the environment.",
    };
  }

  const key = await clientKey();
  if (loginBlocked(key)) {
    return {
      error: "Too many attempts. Please wait a few minutes and try again.",
      email: String(formData.get("email") ?? ""),
    };
  }

  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const userId = await authenticate(email, password);
  if (userId === null) {
    noteLoginFailure(key);
    await wait(700); // slows down guessing
    // The email is handed back so the field is not emptied when the form resets.
    return { error: "That email and password do not match.", email };
  }

  clearLoginFailures(key);
  const { value, maxAge } = createSessionValue(userId);
  (await cookies()).set(SESSION_COOKIE, value, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  });
  redirect("/admin");
}

export async function logout(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}

function textField(formData: FormData, name: string, limit: number): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

/** "/blog/my-post", "https://site.com/blog/my-post" or "my-post" all become "my-post". */
function pathToSlug(value: string): string {
  return value
    .trim()
    .replace(/^https?:\/\/[^/]+/i, "")
    .replace(/[?#].*$/, "")
    .replace(/^\/+/, "")
    .replace(/^blog\//i, "")
    .replace(/\/+$/, "");
}

/** Only our own uploads or an https image may be used as a cover. */
function cleanImage(value: string): string | null {
  if (!value) return null;
  if (value.startsWith("/media/") || value.startsWith("/uploads/") || /^https:\/\//i.test(value)) return value.slice(0, 500);
  return null;
}

function refresh(slug?: string) {
  revalidatePath("/blog");
  revalidatePath("/blog/category/[category]", "page");
  revalidatePath("/admin/categories");
  revalidatePath("/sitemap.xml");
  if (slug) revalidatePath(`/blog/${slug}`);
  revalidatePath("/admin");
}

/** Create or update. `id` is present in the form when editing. */
export async function savePostAction(_: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  if (!blogAvailable()) {
    return { error: "No database is connected, so posts cannot be saved. Set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN." };
  }

  const title = textField(formData, "title", MAX.title);
  if (title.length < 3) return { error: "Give the post a title (at least 3 characters)." };

  const content = textField(formData, "content", MAX.content);
  const intent = formData.get("intent") === "publish" ? "published" : "draft";
  if (intent === "published" && content.length < 20) {
    return { error: "Write some content before publishing." };
  }

  // A category is optional. If one is chosen it must exist.
  const category = textField(formData, "category", MAX.categoryName);
  if (category) {
    const known = (await listCategoriesSafe()).map((item) => item.name);
    if (!known.includes(category)) {
      return { error: "That category does not exist. Pick one from the list or leave it empty." };
    }
  }
  const rawId = Number(formData.get("id"));
  const id = Number.isInteger(rawId) && rawId > 0 ? rawId : undefined;

  let savedId: number;
  try {
    const saved = await savePost(
      {
        title,
        slug: slugify(pathToSlug(textField(formData, "slug", 300))),
        excerpt: textField(formData, "excerpt", MAX.excerpt),
        content,
        coverImage: cleanImage(textField(formData, "coverImage", 500)),
        coverAlt: textField(formData, "coverAlt", MAX.alt) || null,
        category,
        seoTitle: textField(formData, "seoTitle", MAX.seoTitle) || null,
        seoDescription: textField(formData, "seoDescription", MAX.seo) || null,
        status: intent,
      },
      id,
    );
    savedId = saved.id;
    refresh(saved.slug);
  } catch (error) {
    console.error("admin: save failed", error);
    return { error: error instanceof Error ? error.message : "The post could not be saved." };
  }

  redirect(`/admin/${savedId}?saved=${intent}`);
}

export async function setStatusAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(formData.get("id"));
  const status = formData.get("status") === "published" ? "published" : "draft";
  if (!Number.isInteger(id)) return;
  const post = await setStatus(id, status);
  refresh(post.slug);
}

export async function deletePostAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;
  const removed = await deletePost(id);
  refresh(removed?.slug);
}

// ---- Categories -----------------------------------------------------------

/** Create or update a category. `id` is in the form when editing. */
export async function saveCategoryAction(_: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  if (!blogAvailable()) return { error: "No database is connected. Set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN." };

  const name = textField(formData, "name", MAX.categoryName);
  if (name.length < 2) return { error: "Give the category a name (at least 2 characters)." };

  const rawId = Number(formData.get("id"));
  const id = Number.isInteger(rawId) && rawId > 0 ? rawId : undefined;

  try {
    await saveCategory(
      {
        name,
        intro: textField(formData, "intro", MAX.categoryText),
        description: textField(formData, "description", MAX.categoryText),
      },
      id,
    );
  } catch (error) {
    console.error("admin: category save failed", error);
    return { error: error instanceof Error ? error.message : "The category could not be saved." };
  }

  // Posts and the category pages show the name, so they refresh too.
  refresh();
  revalidatePath("/blog", "layout");
  redirect(`/admin/categories?saved=${id ? "updated" : "created"}`);
}

export async function deleteCategoryAction(_: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return {};
  const result = await deleteCategory(id);
  if (!result.ok) return { error: result.error };
  refresh();
  revalidatePath("/blog", "layout");
  redirect("/admin/categories?saved=deleted");
}

// ---- Logins -----------------------------------------------------------------

/** Add a login (email and password), or set a new password when `id` is present. */
export async function saveUserAction(_: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  if (!usersAvailable()) return { error: "No database is connected. Set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN." };

  const password = String(formData.get("password") ?? "");
  const rawId = Number(formData.get("id"));
  const id = Number.isInteger(rawId) && rawId > 0 ? rawId : undefined;

  try {
    if (id) {
      if (password !== String(formData.get("confirm") ?? "")) {
        return { error: "The two passwords do not match." };
      }
      await changePassword(id, password);
    } else {
      if (password !== String(formData.get("confirm") ?? "")) {
        return { error: "The two passwords do not match.", email: String(formData.get("email") ?? "") };
      }
      await createUser(String(formData.get("email") ?? ""), password);
    }
  } catch (error) {
    console.error("admin: login save failed", error);
    return {
      error: error instanceof Error ? error.message : "The login could not be saved.",
      email: String(formData.get("email") ?? ""),
    };
  }

  revalidatePath("/admin/users");
  redirect(`/admin/users?saved=${id ? "password" : "created"}`);
}

export async function deleteUserAction(_: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return {};
  if ((await currentAdminId()) === id) {
    return { error: "You are signed in as this login. Sign in as another one to remove it." };
  }
  const result = await deleteUser(id);
  if (!result.ok) return { error: result.error };
  revalidatePath("/admin/users");
  redirect("/admin/users?saved=deleted");
}

export async function saveContentAction(key: string, json: string): Promise<{ error?: string }> {
  await requireAdmin();
  if (!CONTENT_KEYS.includes(key) && !(isCustomKey(key) && (await getSaved(key)))) return { error: "Unknown page." };
  if (json.length > 200_000) return { error: "That is too much content to save." };
  let value: unknown;
  try {
    value = JSON.parse(json);
  } catch {
    return { error: "The content could not be read." };
  }
  try {
    await saveContent(key, value);
  } catch (error) {
    console.error("admin: content save failed", error);
    return { error: "Could not save. Check the database connection." };
  }
  revalidatePath("/", "layout");
  return {};
}

export async function resetContentAction(key: string): Promise<{ error?: string }> {
  await requireAdmin();
  if (key.startsWith(CUSTOM_PREFIX)) return { error: "Use Delete page to remove a page you created." };
  if (!CONTENT_KEYS.includes(key)) return { error: "Unknown page." };
  try {
    await resetContent(key);
  } catch (error) {
    console.error("admin: content reset failed", error);
    return { error: "Could not reset." };
  }
  revalidatePath("/", "layout");
  return {};
}

export async function deleteMediaAction(_: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id < 1) return {};
  try {
    await deleteMedia(id);
  } catch (error) {
    console.error("admin: media delete failed", error);
    return { error: "Could not delete the photo." };
  }
  revalidatePath("/admin/media");
  redirect("/admin/media?saved=deleted");
}

export async function createPageAction(_: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const title = String(formData.get("title") ?? "").trim().slice(0, 120);
  if (title.length < 2) return { error: "Give the page a title." };
  const slug = pageSlug(String(formData.get("slug") ?? "") || title);
  if (!slug) return { error: "The address can only use letters, numbers and dashes." };
  if (RESERVED_SLUGS.has(slug)) return { error: `"/${slug}" is already used by the website. Choose a different address.` };
  try {
    if (await getSaved(customKey(slug))) return { error: `A page at "/${slug}" already exists.` };
    await saveContent(customKey(slug), customPageDefaults(title));
  } catch (error) {
    console.error("admin: page create failed", error);
    return { error: "Could not create the page. Check the database connection." };
  }
  revalidatePath("/", "layout");
  redirect(`/admin/pages/${slug}?created=1`);
}

export async function deleteCustomPageAction(_: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const key = String(formData.get("key") ?? "");
  if (!isCustomKey(key)) return {};
  try {
    await resetContent(key);
  } catch (error) {
    console.error("admin: page delete failed", error);
    return { error: "Could not delete the page." };
  }
  revalidatePath("/", "layout");
  redirect("/admin/pages?deleted=1");
}
