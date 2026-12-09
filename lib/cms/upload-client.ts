/** Browser-side helpers for the image picker and media library. */

/** Shrinks a photo in the browser so uploads stay small and fast. */
export async function shrink(file: File): Promise<File> {
  if (file.type === "image/gif" || !file.type.startsWith("image/")) return file;
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) return file;
  const scale = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", 0.84));
  if (!blob || blob.size >= file.size) return file;
  return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".webp", { type: "image/webp" });
}

export async function uploadImage(file: File): Promise<string> {
  const body = new FormData();
  body.set("file", await shrink(file));
  const response = await fetch("/api/admin/upload", { method: "POST", body });
  const result = (await response.json().catch(() => ({}))) as { url?: string; error?: string };
  if (!response.ok || !result.url) throw new Error(result.error ?? "Upload failed.");
  return result.url;
}

export type LibraryItem = { id: number; name: string; url: string; size: number; createdAt: string };

export async function fetchLibrary(): Promise<LibraryItem[]> {
  const response = await fetch("/api/admin/media", { cache: "no-store" });
  const result = (await response.json().catch(() => ({}))) as { items?: LibraryItem[]; error?: string };
  if (!response.ok) throw new Error(result.error ?? "Could not load the library.");
  return result.items ?? [];
}
