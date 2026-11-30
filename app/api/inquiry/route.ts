import { phone } from "@/content/site";
import { getDb, isDatabaseConfigured } from "@/db";
import { inquiries } from "@/db/schema";
import { sql } from "drizzle-orm";

import { isMailConfigured, sendEnquiryEmails } from "@/lib/mail";

// Submissions must never be cached or statically evaluated.
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const SOURCES = ["home", "contact", "page"] as const;
type Source = (typeof SOURCES)[number];

const MAX = {
  name: 120,
  email: 200,
  phone: 40,
  zip: 10,
  projectType: 120,
  message: 4000,
} as const;

type Payload = {
  source?: unknown;
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  zip?: unknown;
  projectType?: unknown;
  message?: unknown;
  /** Bot trap: real users never fill this. */
  company?: unknown;
};

type Errors = Partial<Record<"name" | "email" | "phone" | "zip" | "form", string>>;

function str(value: unknown, limit: number): string {
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

/** Deliberately permissive: enough to catch typos, not to police addresses. */
function looksLikeEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(value);
}

function hasEnoughDigits(value: string): boolean {
  return (value.match(/\d/g) ?? []).length >= 7;
}

/** US ZIP code: 12345 or 12345-6789. */
function looksLikeZip(value: string): boolean {
  return /^\d{5}(-\d{4})?$/.test(value);
}

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

/**
 * Creates the table on first use so a fresh libSQL database works without a
 * separate migration step. Production schema still comes from
 * `drizzle/0000_*.sql`; this matches it exactly and is a no-op once applied.
 */
async function ensureTable(db: ReturnType<typeof getDb>): Promise<void> {
  await db.run(sql`
    CREATE TABLE IF NOT EXISTS inquiries (
      id integer PRIMARY KEY AUTOINCREMENT NOT NULL,
      source text NOT NULL,
      name text NOT NULL,
      email text,
      phone text,
      zip text,
      project_type text,
      message text,
      created_at text NOT NULL
    )
  `);
  // Tables created before the ZIP code existed get the column added.
  const cols = await db.all(sql`PRAGMA table_info(inquiries)`);
  if (!cols.some((c) => (c as { name?: string }).name === "zip")) {
    await db.run(sql`ALTER TABLE inquiries ADD COLUMN zip text`);
  }
}

const fallbackMessage = `We could not send that request right now. Please call ${phone} and we will take the details directly.`;

export async function POST(request: Request): Promise<Response> {
  let payload: Payload;
  try {
    payload = (await request.json()) as Payload;
  } catch {
    return json({ ok: false, message: "Could not read that request." }, 400);
  }

  // Silently accept honeypot hits so bots do not learn they were caught.
  if (str(payload.company, 200) !== "") {
    return json({ ok: true }, 200);
  }

  const source = str(payload.source, 40);
  const name = str(payload.name, MAX.name);
  const email = str(payload.email, MAX.email);
  const phoneNumber = str(payload.phone, MAX.phone);
  const zip = str(payload.zip, MAX.zip);
  const projectType = str(payload.projectType, MAX.projectType);
  const message = str(payload.message, MAX.message);

  const errors: Errors = {};

  if (!SOURCES.includes(source as Source)) {
    return json({ ok: false, message: "Unknown form." }, 400);
  }
  if (name.length < 2) {
    errors.name = "Please enter your name.";
  }
  // The email address is where the confirmation is sent, so it is required.
  if (email === "") {
    errors.email = "Please enter your email address.";
  } else if (!looksLikeEmail(email)) {
    errors.email = "Please check this email address.";
  }
  if (phoneNumber === "") {
    errors.phone = "Please enter your phone number.";
  } else if (!hasEnoughDigits(phoneNumber)) {
    errors.phone = "Please enter a full phone number.";
  }
  if (zip === "") {
    errors.zip = "Please enter your ZIP code.";
  } else if (!looksLikeZip(zip)) {
    errors.zip = "Please enter a 5-digit ZIP code.";
  }

  if (Object.keys(errors).length > 0) {
    return json(
      { ok: false, errors, message: "Please correct the highlighted fields." },
      422,
    );
  }

  const enquiry = { source, name, email, phone: phoneNumber, zip, projectType, message };

  // Email is the primary channel; the database is a record kept alongside it.
  // The enquiry counts as received if either one succeeds, and is only refused
  // if both are unavailable.
  const mailConfigured = isMailConfigured();
  const dbConfigured = isDatabaseConfigured();

  if (!mailConfigured && !dbConfigured) {
    console.error(
      "inquiry received but neither Gmail nor a database is configured",
      { source, name, email, phone: phoneNumber, zip, projectType },
    );
    return json({ ok: false, message: fallbackMessage }, 503);
  }

  let delivered = false;

  if (mailConfigured) {
    try {
      delivered = await sendEnquiryEmails(enquiry);
    } catch (error) {
      console.error("enquiry email failed", error);
    }
  }

  if (dbConfigured) {
    try {
      const db = getDb();
      await ensureTable(db);
      await db.insert(inquiries).values({
        source,
        name,
        email: email || null,
        phone: phoneNumber || null,
        zip: zip || null,
        projectType: projectType || null,
        message: message || null,
        createdAt: new Date().toISOString(),
      });
      delivered = true;
    } catch (error) {
      console.error("inquiry insert failed", error);
    }
  }

  if (!delivered) {
    // Keep the details in the server log so the lead is not lost.
    console.error("inquiry could not be delivered", enquiry);
    return json({ ok: false, message: fallbackMessage }, 502);
  }

  return json({ ok: true }, 201);
}

export async function GET(): Promise<Response> {
  return json({ ok: false, message: "Method not allowed." }, 405);
}
