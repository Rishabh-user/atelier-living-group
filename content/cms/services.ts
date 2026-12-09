import type { Schema } from "@/lib/cms/fields";
import { seoServices, serviceAreas, services, servicesBanner } from "@/content/site";

/** Text and pictures of the Services page, as the site shipped with them. */
export type ServicesContent = {
  banner: {
    title: string;
    intro: string;
    tag: string;
    primaryButtonLabel: string;
    photos: { src: string; alt: string }[];
  };
  jumpList: { eyebrow: string };
  disciplines: {
    slug: string;
    title: string;
    heading: string;
    copy: string;
    image: string;
    imageAlt: string;
    points: { text: string }[];
  }[];
  capabilities: {
    eyebrow: string;
    heading: string;
    text: string;
    buttonLabel: string;
    items: { text: string }[];
  };
  consultation: { eyebrow: string; title: string; copy: string };
};

export const defaults: ServicesContent = {
  banner: {
    title: "Kitchen architecture, planned end to end.",
    intro:
      "Five connected disciplines. Most projects draw on all of them, coordinated by one studio so the finished space reads as a single idea rather than a set of separate decisions.",
    tag: "Materials, cabinetry, appliances — planned together",
    primaryButtonLabel: "See the five",
    photos: servicesBanner.map((s) => ({ src: s.src, alt: s.alt })),
  },
  jumpList: { eyebrow: "Five disciplines" },
  disciplines: seoServices.map((s) => ({
    slug: s.slug,
    title: s.title,
    heading: s.heading,
    copy: s.copy,
    image: s.image,
    imageAlt: s.imageAlt,
    points: s.points.map((text) => ({ text })),
  })),
  capabilities: {
    eyebrow: "Capabilities",
    heading: "What a project with Atelier Living Group includes.",
    text: `We work with homeowners, architects, interior designers, builders and developers across ${serviceAreas
      .slice(0, 6)
      .join(", ")} and the wider Georgia market, from first concept through final installation.`,
    buttonLabel: "Start a project",
    items: services.map((text) => ({ text })),
  },
  consultation: {
    eyebrow: "Start a project",
    title: "Tell us what you are planning.",
    copy: "Share the residence, the architecture and the timeline. We will suggest which of these disciplines your project actually needs.",
  },
};

const photoFields: Schema = [
  { type: "image", name: "src", label: "Photo" },
  { type: "text", name: "alt", label: "Photo description", help: "Describes the photo for search engines and screen readers." },
];

export const schema: Schema = [
  {
    type: "group",
    name: "banner",
    label: "Top of the page",
    fields: [
      { type: "text", name: "title", label: "Main heading" },
      { type: "textarea", name: "intro", label: "Introduction" },
      { type: "text", name: "tag", label: "Caption on the photos", help: "The short line laid over the three photos." },
      { type: "text", name: "primaryButtonLabel", label: "Button text", help: "Scrolls down to the list of services. The phone number button is set in Settings." },
      { type: "list", name: "photos", label: "Three header photos", itemLabel: "photo", titleField: "alt", fixed: true, fields: photoFields },
    ],
  },
  {
    type: "group",
    name: "jumpList",
    label: "Quick list of services",
    fields: [{ type: "text", name: "eyebrow", label: "Small label above the list" }],
  },
  {
    type: "list",
    name: "disciplines",
    label: "Services",
    itemLabel: "service",
    titleField: "title",
    help: "Each service becomes a row on the page, an entry in the quick list and a Google listing. Keep them in the order you want them shown.",
    fields: [
      { type: "text", name: "title", label: "Short name", help: "Shown in the quick list and above the heading, e.g. Custom Cabinetry." },
      { type: "text", name: "slug", label: "Link name", help: "Lowercase words joined by dashes, used for the in-page link, e.g. custom-cabinetry." },
      { type: "text", name: "heading", label: "Heading" },
      { type: "textarea", name: "copy", label: "Description" },
      { type: "image", name: "image", label: "Photo" },
      { type: "text", name: "imageAlt", label: "Photo description" },
      {
        type: "list",
        name: "points",
        label: "Bullet points",
        itemLabel: "point",
        titleField: "text",
        fields: [{ type: "text", name: "text", label: "Point" }],
      },
    ],
  },
  {
    type: "group",
    name: "capabilities",
    label: "What a project includes",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label" },
      { type: "text", name: "heading", label: "Heading" },
      { type: "textarea", name: "text", label: "Paragraph" },
      { type: "text", name: "buttonLabel", label: "Button text", help: "Scrolls down to the enquiry form." },
      {
        type: "list",
        name: "items",
        label: "Ticked list",
        itemLabel: "item",
        titleField: "text",
        fields: [{ type: "text", name: "text", label: "Item" }],
      },
    ],
  },
  {
    type: "group",
    name: "consultation",
    label: "Enquiry form section at the bottom",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label" },
      { type: "text", name: "title", label: "Heading" },
      { type: "textarea", name: "copy", label: "Text" },
    ],
  },
];
