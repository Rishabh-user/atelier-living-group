import type { Schema } from "@/lib/cms/fields";

export type PrivacyContent = {
  eyebrow: string;
  title: string;
  updated: string;
  body: string;
  holdingText: string;
};

export const defaults: PrivacyContent = {
  eyebrow: "Legal",
  title: "Privacy Policy",
  updated: "",
  body: "",
  holdingText: "Our full Privacy Policy is being finalised. For any question about how we handle your information, call us on",
};

export const schema: Schema = [
  { type: "text", name: "eyebrow", label: "Small label above the heading" },
  { type: "text", name: "title", label: "Page heading" },
  { type: "text", name: "updated", label: "Last updated line", help: "For example: Last updated January 5, 2027. Leave blank to hide." },
  {
    type: "textarea", name: "body", label: "Policy text",
    help: "Write the policy in Markdown: ## Heading for section headings, a blank line between paragraphs, - for bullet lists. Leave empty to show the holding note instead.",
  },
  { type: "textarea", name: "holdingText", label: "Holding note", help: "Shown while the policy text is empty. The phone number is added after it automatically." },
];
