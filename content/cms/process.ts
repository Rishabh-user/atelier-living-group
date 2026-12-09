import type { Schema } from "@/lib/cms/fields";
import { journey, processBanner, processDeliverables } from "@/content/site";

/** Text and pictures of the Process page. */
export type ProcessContent = {
  banner: {
    crumb: string;
    title: string;
    intro: string;
    tag: string;
    primaryLabel: string;
    phoneLabel: string;
    shots: { src: string; alt: string }[];
  };
  steps: {
    label: string;
    number: string;
    title: string;
    copy: string;
    details: string;
    image: string;
    alt: string;
  }[];
  howTo: { name: string; description: string };
  receive: { eyebrow: string; heading: string; text: string; items: string; buttonLabel: string; buttonHref: string };
  faq: { eyebrow: string; heading: string };
  consultation: { eyebrow: string; title: string; copy: string; image: string; alt: string };
};

export const defaults: ProcessContent = {
  banner: {
    crumb: "Process",
    title: "Inspire. Experience. Plan.",
    intro:
      "Three phases, in order, with nothing skipped. The pace is deliberate because the decisions are expensive to reverse once cabinetry is in production.",
    tag: "From first conversation to final walkthrough",
    primaryLabel: "Start at phase one",
    phoneLabel: "Call",
    shots: processBanner.map((s) => ({ src: s.src, alt: s.alt })),
  },
  steps: journey.map((s) => ({
    label: s.label,
    number: s.number,
    title: s.title,
    copy: s.copy,
    details: s.detail.join("\n"),
    image: s.image,
    alt: `${s.label} phase of the Atelier Living Group design-build process`,
  })),
  howTo: {
    name: "How a luxury kitchen is planned at Atelier Living Group",
    description:
      "Inspire, Experience and Plan: the three phases Atelier Living Group works through from first conversation to installed kitchen.",
  },
  receive: {
    eyebrow: "What you receive",
    heading: "Documents your trades can actually build from.",
    text: "Timelines vary with the residence and the scope of construction. We will give you an honest programme at the end of phase one, before any cabinetry is ordered.",
    items: processDeliverables.join("\n"),
    buttonLabel: "See what we do",
    buttonHref: "/services",
  },
  faq: { eyebrow: "Questions", heading: "Common questions about working with us." },
  consultation: {
    eyebrow: "Phase one",
    title: "Start with a conversation.",
    copy: "No drawings, no pressure. We talk about the residence, how you live in it and what a realistic programme looks like.",
    image: "/images/material.jpg",
    alt: "Poggenpohl kitchen",
  },
};

export const schema: Schema = [
  {
    type: "group",
    name: "banner",
    label: "Top of the page",
    fields: [
      { type: "text", name: "crumb", label: "Page name in the breadcrumb trail" },
      { type: "text", name: "title", label: "Main heading" },
      { type: "textarea", name: "intro", label: "Introduction" },
      { type: "text", name: "tag", label: "Label over the photos" },
      { type: "text", name: "primaryLabel", label: "First button text", help: "This button jumps down to the first phase." },
      { type: "text", name: "phoneLabel", label: "Phone button text", help: "The phone number is added after this word. Change the number itself in Settings." },
      {
        type: "list",
        name: "shots",
        label: "Header photos",
        itemLabel: "photo",
        fixed: true,
        help: "The three photos across the top.",
        fields: [
          { type: "image", name: "src", label: "Photo" },
          { type: "text", name: "alt", label: "Photo description" },
        ],
      },
    ],
  },
  {
    type: "list",
    name: "steps",
    label: "The phases",
    itemLabel: "phase",
    titleField: "title",
    help: "The numbered phases down the page. Search engines read these as the steps of the process.",
    fields: [
      { type: "text", name: "label", label: "Phase name", help: "For example: Inspire." },
      { type: "text", name: "number", label: "Number", help: "For example: 01. Used for the big number on the photo and the link target." },
      { type: "text", name: "title", label: "Heading" },
      { type: "textarea", name: "copy", label: "Introduction" },
      { type: "textarea", name: "details", label: "Bullet points", help: "One bullet point per line." },
      { type: "image", name: "image", label: "Photo" },
      { type: "text", name: "alt", label: "Photo description" },
    ],
  },
  {
    type: "group",
    name: "howTo",
    label: "Search engine summary of the steps",
    help: "Not shown on the page. Used by Google to understand the process.",
    fields: [
      { type: "text", name: "name", label: "Title" },
      { type: "textarea", name: "description", label: "Description" },
    ],
  },
  {
    type: "group",
    name: "receive",
    label: "What you receive",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label" },
      { type: "text", name: "heading", label: "Heading" },
      { type: "textarea", name: "text", label: "Text" },
      { type: "textarea", name: "items", label: "List", help: "One item per line." },
      { type: "text", name: "buttonLabel", label: "Button text" },
      { type: "url", name: "buttonHref", label: "Button link" },
    ],
  },
  {
    type: "group",
    name: "faq",
    label: "Questions section",
    help: "The questions themselves (the first six) come from the FAQ page.",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label" },
      { type: "text", name: "heading", label: "Heading" },
    ],
  },
  {
    type: "group",
    name: "consultation",
    label: "Enquiry box at the bottom",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label" },
      { type: "text", name: "title", label: "Heading" },
      { type: "textarea", name: "copy", label: "Text" },
      { type: "image", name: "image", label: "Photo" },
      { type: "text", name: "alt", label: "Photo description" },
    ],
  },
];
