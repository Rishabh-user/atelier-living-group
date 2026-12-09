"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  Mail,
  MapPin,
  Phone as PhoneIcon,
  User,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

import {
  INVESTMENT_OPTIONS,
  PROJECT_OPTIONS,
  TIMELINE_OPTIONS,
  isQualifiedLead,
  leadTypeFor,
} from "@/content/form-options";
import { useSite } from "@/components/SiteProvider";
import { track } from "@/lib/analytics";
import { ATTRIBUTION_KEYS, readAttribution } from "@/lib/attribution";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/** Where the form sits; stored with the enquiry so leads can be traced. */
type Source = "home" | "contact" | "page";

type FieldName =
  | "name"
  | "email"
  | "phone"
  | "zip"
  | "projectType"
  | "investment"
  | "timeline"
  | "message";

type FieldDef = {
  name: FieldName;
  label: string;
  type: "text" | "email" | "tel" | "select" | "textarea";
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "numeric" | "tel" | "email" | "text";
  required?: boolean;
  options?: readonly string[];
  /** Span both columns in the two-up layout. */
  full?: boolean;
  /** Leading icon inside a text field. */
  icon?: LucideIcon;
};

/** Step 1: who to reply to. Step 2: what the project is, so we can prepare. */
const STEP_ONE: FieldDef[] = [
  { name: "name", label: "Name", type: "text", placeholder: "Your name", autoComplete: "name", required: true, icon: User },
  { name: "email", label: "Email", type: "email", placeholder: "you@example.com", autoComplete: "email", required: true, icon: Mail },
  { name: "phone", label: "Phone", type: "tel", placeholder: "(404) 555-0100", autoComplete: "tel", required: true, icon: PhoneIcon, full: true },
];

const STEP_TWO: FieldDef[] = [
  { name: "zip", label: "ZIP code", type: "text", placeholder: "30305", autoComplete: "postal-code", inputMode: "numeric", required: true, icon: MapPin },
  { name: "projectType", label: "Project type", type: "select", options: PROJECT_OPTIONS },
  { name: "investment", label: "Estimated investment", type: "select", options: INVESTMENT_OPTIONS, required: true },
  { name: "timeline", label: "Ideal timeline", type: "select", options: TIMELINE_OPTIONS, required: true },
  { name: "message", label: "Message", type: "textarea", placeholder: "A few details about the space, timeline or design intent.", full: true },
];

const STEP_ONE_NAMES = STEP_ONE.map((f) => f.name);

/** Everything on one screen, for flows that already asked the first question (the homepage invite). */
const SINGLE_STEP: FieldDef[] = [
  STEP_ONE[0],
  STEP_ONE[1],
  { ...STEP_ONE[2], full: false },
  ...STEP_TWO,
];

type Errors = Partial<Record<string, string>>;

const looksLikeEmail = (value: string) => /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(value);
const digits = (value: string) => (value.match(/\d/g) ?? []).length;

export default function InquiryForm({
  source,
  className,
  ariaLabel,
  defaultProjectType,
  lockedProjectType,
  hideProgress = false,
  singleStep = false,
}: {
  source: Source;
  className?: string;
  ariaLabel: string;
  /** Preselects a project type when it is one of the select's options. */
  defaultProjectType?: string;
  /** When set, the project-type field is not shown and this value is submitted. */
  lockedProjectType?: string;
  /** Hides the "Step 1 of 2" header when the form sits inside a flow that shows its own steps. */
  hideProgress?: boolean;
  /** Show every field at once, with no Continue / Back. Used where a step 1 already happened elsewhere. */
  singleStep?: boolean;
}) {
  const { phone, phoneHref } = useSite();
  // Deterministic ids rather than useId(). Each variant appears at most once
  // per page, so these are unique, and stable ids keep the aria-describedby
  // wiring readable in the DOM.
  const uid = `alg-${source}`;
  const formRef = useRef<HTMLFormElement>(null);
  const [step, setStep] = useState<1 | 2>(1);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [formMessage, setFormMessage] = useState("");
  // Bumped after a successful send so the next form starts empty at step 1.
  const [formKey, setFormKey] = useState(0);

  // Fill the hidden attribution inputs (ad click id, UTM tags, landing page).
  // They are plain DOM inputs so ad and analytics tags can also read them.
  useEffect(() => {
    const saved = readAttribution();
    for (const key of ATTRIBUTION_KEYS) {
      const el = formRef.current?.elements.namedItem(key);
      if (el instanceof HTMLInputElement) el.value = saved[key] ?? "";
    }
  }, [formKey, status]);

  const read = (data: FormData, key: string) => String(data.get(key) ?? "").trim();

  /** Checks step 1 in the browser so the visitor does not wait for a round trip. */
  function validateStepOne(data: FormData): Errors {
    const found: Errors = {};
    if (read(data, "name").length < 2) found.name = "Please enter your name.";
    const email = read(data, "email");
    if (!email) found.email = "Please enter your email address.";
    else if (!looksLikeEmail(email)) found.email = "Please check this email address.";
    const phoneValue = read(data, "phone");
    if (!phoneValue) found.phone = "Please enter your phone number.";
    else if (digits(phoneValue) < 7) found.phone = "Please enter a full phone number.";
    return found;
  }

  function goNext() {
    if (!formRef.current) return;
    const found = validateStepOne(new FormData(formRef.current));
    setErrors(found);
    setFormMessage("");
    if (Object.keys(found).length === 0) {
      track("form_step_complete", { form_name: "consultation", form_source: source, step: 1 });
      setStep(2);
      requestAnimationFrame(() =>
        formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(`${uid}-zip`)}`)?.focus(),
      );
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    if (singleStep) {
      // One screen: check the contact fields in the browser, then send.
      const found = validateStepOne(new FormData(event.currentTarget));
      if (Object.keys(found).length > 0) {
        setErrors(found);
        setFormMessage("Please correct the highlighted fields.");
        return;
      }
    } else if (step === 1) {
      // Enter on step 1 moves on instead of sending half a form.
      goNext();
      return;
    }

    const data = new FormData(event.currentTarget);
    const attribution: Record<string, string> = {};
    for (const key of ATTRIBUTION_KEYS) attribution[key] = read(data, key);

    const body = {
      source,
      name: read(data, "name"),
      email: read(data, "email"),
      phone: read(data, "phone"),
      zip: read(data, "zip"),
      projectType: read(data, "projectType"),
      investment: read(data, "investment"),
      timeline: read(data, "timeline"),
      message: read(data, "message"),
      company: read(data, "company"),
      ...attribution,
    };

    setStatus("sending");
    setErrors({});
    setFormMessage("");

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        errors?: Errors;
        message?: string;
      };

      if (response.ok && result.ok) {
        // Non-personal details only: GTM and ad tools must never receive names, emails or phone numbers.
        track("generate_lead", {
          form_name: "consultation",
          form_source: source,
          page_path: location.pathname,
          project_type: body.projectType || undefined,
          investment_range: body.investment || undefined,
          timeline: body.timeline || undefined,
          lead_type: leadTypeFor(body.projectType),
          lead_qualified: isQualifiedLead(body.projectType, body.investment),
          lead_zip: body.zip || undefined,
        });
        setStatus("sent");
        return;
      }

      const serverErrors = result.errors ?? {};
      setErrors(serverErrors);
      // If the server rejected something from step 1, take the visitor back to it.
      if (STEP_ONE_NAMES.some((name) => serverErrors[name])) setStep(1);
      setFormMessage(result.message ?? "Something went wrong. Please try again.");
      setStatus("idle");
    } catch {
      setFormMessage(
        `We could not reach the server. Please check your connection or call ${phone}.`,
      );
      setStatus("idle");
    }
  }

  // Move focus to the first field that failed. This has to wait for the
  // re-render: while status is "sending" the inputs are still disabled in the
  // DOM, and a disabled element cannot take focus.
  useEffect(() => {
    const firstBad = Object.keys(errors)[0];
    if (!firstBad || status !== "idle") return;
    const el = formRef.current?.querySelector<HTMLElement>(
      `#${CSS.escape(`${uid}-${firstBad}`)}`,
    );
    el?.focus();
  }, [errors, status, uid]);

  if (status === "sent") {
    return (
      <div className={className}>
        <div className="grid gap-3 border-t border-border pt-7" role="status">
          <span className="flex size-9 items-center justify-center border border-current text-current">
            <Check className="size-4" />
          </span>
          <h3 className="font-serif text-2xl leading-tight text-current">
            Thank you — your request is with us.
          </h3>
          <p className="text-[15px] leading-relaxed opacity-80">
            A member of Atelier Living Group will be in touch shortly to arrange
            your private consultation. We have also emailed you a copy of what you
            sent. For anything urgent, call{" "}
            <a className="border-b border-current" href={phoneHref}>
              {phone}
            </a>
            .
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-2 justify-self-start"
            onClick={() => {
              setFormKey((k) => k + 1);
              setStep(1);
              setStatus("idle");
            }}
          >
            Send another request
          </Button>
        </div>
      </div>
    );
  }

  const busy = status === "sending";

  function renderField(field: FieldDef) {
    if (lockedProjectType && field.name === "projectType") return null;
    const id = `${uid}-${field.name}`;
    const error = errors[field.name];
    const describedBy = error ? `${id}-error` : undefined;

    return (
      <Field
        key={field.name}
        id={id}
        label={field.label}
        error={error}
        required={field.required}
        className={cn(field.full && "sm:col-span-2")}
      >
        {field.type === "select" ? (
          <Select
            name={field.name}
            // Project type starts on a sensible answer; the qualifying questions
            // start empty so a choice is a deliberate one.
            defaultValue={
              field.name === "projectType"
                ? defaultProjectType && field.options?.includes(defaultProjectType)
                  ? defaultProjectType
                  : field.options?.[0]
                : undefined
            }
          >
            <SelectTrigger
              id={id}
              aria-invalid={error ? true : undefined}
              aria-describedby={describedBy}
            >
              <SelectValue placeholder="Select one" />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : field.type === "textarea" ? (
          <Textarea
            id={id}
            name={field.name}
            placeholder={field.placeholder}
            disabled={busy}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
          />
        ) : (
          <div className="relative">
            {field.icon ? (
              <field.icon
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
            ) : null}
            <Input
              id={id}
              name={field.name}
              type={field.type}
              placeholder={field.placeholder}
              autoComplete={field.autoComplete}
              inputMode={field.inputMode}
              required={field.required}
              disabled={busy}
              aria-invalid={error ? true : undefined}
              aria-describedby={describedBy}
              className={field.icon ? "pl-11" : undefined}
            />
          </div>
        )}
      </Field>
    );
  }

  const grid = "grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-x-8";

  return (
    <form
      key={formKey}
      ref={formRef}
      className={cn("grid grid-cols-1", className)}
      aria-label={ariaLabel}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="form-steps" hidden={hideProgress || singleStep}>
        <p aria-live="polite">
          <strong>Step {step} of 2</strong>
          <span aria-hidden="true"> · </span>
          {step === 1 ? "Your details" : "Your project"}
        </p>
        <div className="form-steps-bar" aria-hidden="true">
          <span data-on="true" />
          <span data-on={step === 2 ? "true" : "false"} />
        </div>
      </div>

      {lockedProjectType ? (
        <input type="hidden" name="projectType" value={lockedProjectType} />
      ) : null}

      {singleStep ? (
        <div className={grid}>{SINGLE_STEP.map(renderField)}</div>
      ) : (
        <>
          {/* Both steps stay in the page so nothing typed is lost when going back. */}
          <div className={grid} style={step === 1 ? undefined : { display: "none" }}>
            {STEP_ONE.map(renderField)}
          </div>
          <div className={grid} style={step === 2 ? undefined : { display: "none" }}>
            {STEP_TWO.map(renderField)}
          </div>
        </>
      )}

      {/* Hidden attribution: Google Ads click id, UTM tags, landing page, referrer. */}
      {ATTRIBUTION_KEYS.map((key) => (
        <input key={key} type="hidden" name={key} defaultValue="" />
      ))}

      {/* Bot trap. Hidden from sight and from assistive tech, not from bots. */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${uid}-company`}>Company</label>
        <input
          id={`${uid}-company`}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="form-actions">
        {step === 2 && !singleStep ? (
          <Button
            type="button"
            variant="outline"
            size="wide"
            className="min-h-[56px]"
            disabled={busy}
            onClick={() => {
              setErrors({});
              setFormMessage("");
              setStep(1);
            }}
          >
            <ArrowLeft />
            Back
          </Button>
        ) : null}
        <Button type="submit" disabled={busy} size="wide" className="w-full min-h-[56px]">
          {busy ? (
            <>
              <Loader2 className="animate-spin" />
              Sending
            </>
          ) : step === 1 && !singleStep ? (
            <>
              Continue
              <ArrowRight />
            </>
          ) : (
            <>
              Let’s Talk
              <ArrowRight />
            </>
          )}
        </Button>
      </div>

      <p className="form-privacy">
        <Link href="/privacy" scroll={false}>
          Privacy Policy
        </Link>
      </p>

      <p
        className="mt-3 text-[13px] leading-relaxed text-destructive empty:mt-0"
        role="alert"
      >
        {formMessage}
      </p>
    </form>
  );
}
