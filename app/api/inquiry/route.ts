import { INVESTMENT_OPTIONS, TIMELINE_OPTIONS, leadTypeFor } from "@/content/form-options";
import { getSite } from "@/lib/cms/site";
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
  choice: 80,
  tag: 200,
  page: 500,
  message: 4000,
} as const;

type Payload = {
  source?: unknown;
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  zip?: unknown;
  investment?: unknown;
  timeline?: unknown;
  gclid?: unknown;
  utm_source?: unknown;
  utm_medium?: unknown;
  utm_campaign?: unknown;
  utm_term?: unknown;
  utm_content?: unknown;
  landing_page?: unknown;
  referrer?: unknown;
  projectType?: unknown;
  message?: unknown;
  /** Bot trap: real users never fill this. */
  company?: unknown;
};

type Errors = Partial<Record<"name" | "email" | "phone" | "zip" | "investment" | "timeline" | "form", string>>;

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
/** Columns added after the first version of the table. Names are fixed constants, never user input. */
const EXTRA_COLUMNS = [
  "zip",
  "investment",
  "timeline",
  "lead_type",
  "gclid",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "landing_page",
  "referrer",
] as const;

async function ensureTable(db: ReturnType<typeof getDb>): Promise<void> {
  await db.run(sql`
    CREATE TABLE IF NOT EXISTS inquiries (
      id integer PRIMARY KEY AUTOINCREMENT NOT NULL,
      source text NOT NULL,
      name text NOT NULL,
      email text,
      phone text,
      project_type text,
      message text,
      created_at text NOT NULL
    )
  `);
  // Tables created before a column existed get it added.
  const cols = (await db.all(sql`PRAGMA table_info(inquiries)`)) as { name?: string }[];
  const have = new Set(cols.map((c) => c.name));
  for (const column of EXTRA_COLUMNS) {
    if (!have.has(column)) await db.run(sql.raw(`ALTER TABLE inquiries ADD COLUMN ${column} text`));
  }
}

const fallbackFor = (phone: string) =>
  `We could not send that request right now. Please call ${phone} and we will take the details directly.`;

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
  const investment = str(payload.investment, MAX.choice);
  const timeline = str(payload.timeline, MAX.choice);
  const attribution = {
    gclid: str(payload.gclid, MAX.tag),
    utmSource: str(payload.utm_source, MAX.tag),
    utmMedium: str(payload.utm_medium, MAX.tag),
    utmCampaign: str(payload.utm_campaign, MAX.tag),
    utmTerm: str(payload.utm_term, MAX.tag),
    utmContent: str(payload.utm_content, MAX.tag),
    landingPage: str(payload.landing_page, MAX.page),
    referrer: str(payload.referrer, MAX.page),
  };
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
  if (!(INVESTMENT_OPTIONS as readonly string[]).includes(investment)) {
    errors.investment = "Please choose an estimated investment range.";
  }
  if (!(TIMELINE_OPTIONS as readonly string[]).includes(timeline)) {
    errors.timeline = "Please choose your ideal timeline.";
  }

  if (Object.keys(errors).length > 0) {
    return json(
      { ok: false, errors, message: "Please correct the highlighted fields." },
      422,
    );
  }

  const leadType = leadTypeFor(projectType);
  const enquiry = { source, name, email, phone: phoneNumber, zip, investment, timeline, leadType, projectType, message, attribution };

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
    return json({ ok: false, message: fallbackFor((await getSite()).phone) }, 503);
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
        investment: investment || null,
        leadType,
        timeline: timeline || null,
        gclid: attribution.gclid || null,
        utmSource: attribution.utmSource || null,
        utmMedium: attribution.utmMedium || null,
        utmCampaign: attribution.utmCampaign || null,
        utmTerm: attribution.utmTerm || null,
        utmContent: attribution.utmContent || null,
        landingPage: attribution.landingPage || null,
        referrer: attribution.referrer || null,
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
    return json({ ok: false, message: fallbackFor((await getSite()).phone) }, 502);
  }

  return json({ ok: true }, 201);
}

export async function GET(): Promise<Response> {
  return json({ ok: false, message: "Method not allowed." }, 405);
}
