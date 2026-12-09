import type { Schema } from "@/lib/cms/fields";

export type MaterialsContent = {
  banner: {
    crumb: string;
    title: string;
    intro: string;
    tag: string;
    buttonLabel: string;
    buttonHref: string;
    photos: { src: string; alt: string }[];
  };
  sections: {
    id: string;
    label: string;
    title: string;
    copy: { text: string }[];
    notes: { text: string }[];
    image: string;
    alt: string;
  }[];
  consultation: { eyebrow: string; title: string; copy: string };
};

/** Size of the shipped photos; anything uploaded later is cropped by the page CSS. */
export const MATERIAL_IMAGE_SIZES: Record<string, { width: number; height: number }> = {
  "/materials/worktops.jpg": { width: 1200, height: 1634 },
  "/materials/fronts.jpg": { width: 1400, height: 1906 },
  "/materials/wood.jpg": { width: 624, height: 850 },
};

export const defaults: MaterialsContent = {
  banner: {
    crumb: "Colours & Materiality",
    title: "Materials you can feel before you choose.",
    intro:
      "Materials, surfaces and colours shape the kitchen and the room around it. Come and see them in real light, side by side, in the Buckhead showroom.",
    tag: "Worktops · Fronts · Wood",
    buttonLabel: "Let’s Talk",
    buttonHref: "/contact?interest=visit#enquiry",
    photos: [
      { src: "/materials/materials-hero.jpg", alt: "A lit shelf of Poggenpohl material samples above a stone floor" },
      { src: "/materials/worktops.jpg", alt: "A frosted glass worktop edge with passion fruit beneath it" },
      { src: "/materials/fronts.jpg", alt: "Pale Poggenpohl drawer fronts with a metal handle recess" },
    ],
  },
  sections: [
    {
      id: "worktops",
      label: "Worktops",
      title: "Surfaces that carry the whole room.",
      copy: [
        { text: "A worktop is the part of the kitchen you touch most, and it sets the tone for everything around it. Stone, ceramic, glass and engineered surfaces each behave differently in light and in daily use." },
        { text: "The possibilities for combining them are close to limitless. Whatever you choose, the composition makes the design a one-of-a-kind piece." },
      ],
      notes: [{ text: "Natural stone" }, { text: "Ceramic" }, { text: "Glass" }, { text: "Engineered surfaces" }],
      image: "/materials/worktops.jpg",
      alt: "A frosted glass worktop edge with passion fruit beneath it",
    },
    {
      id: "fronts",
      label: "Fronts",
      title: "A character for every room.",
      copy: [
        { text: "Fronts give a kitchen its personality. Materials, shapes and colours offer an almost unrivalled range: sleek and minimal, with finishes from matt to gloss, or framed profiles for a classic, warmer atmosphere." },
        { text: "Fronts become personal when they take on a metallic sheen, or when elaborate spatula techniques turn them into something close to craft." },
      ],
      notes: [{ text: "Matt to gloss" }, { text: "Frame profiles" }, { text: "Metallic finishes" }, { text: "Spatula techniques" }],
      image: "/materials/fronts.jpg",
      alt: "Pale Poggenpohl drawer fronts with a metal handle recess",
    },
    {
      id: "wood",
      label: "Wood",
      title: "Natural grain, worked with care.",
      copy: [
        { text: "Solid woods and veneers, treated in different ways, bring natural life into the kitchen. Precious stone and metal add an expressive presence on worktops and fronts." },
        { text: "Practical materials keep other surfaces quiet and understated, so the wood has room to be seen." },
      ],
      notes: [{ text: "Solid wood" }, { text: "Veneers" }, { text: "Stone accents" }, { text: "Metal accents" }],
      image: "/materials/wood.jpg",
      alt: "A lit walnut niche with a glass door and coloured glassware",
    },
  ],
  consultation: {
    eyebrow: "See it in the room",
    title: "Hold the finishes in your hand.",
    copy: "Tell us about the residence and the look you have in mind. We will prepare the right samples and walk you through them in the showroom.",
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
      { type: "text", name: "tag", label: "Caption on the photos" },
      { type: "text", name: "buttonLabel", label: "Button text" },
      { type: "text", name: "buttonHref", label: "Button link", help: "Page address such as /contact" },
      {
        type: "list",
        name: "photos",
        label: "Three header photos",
        itemLabel: "photo",
        titleField: "alt",
        fixed: true,
        fields: [
          { type: "image", name: "src", label: "Photo" },
          { type: "text", name: "alt", label: "Photo description", help: "Describes the photo for search engines and screen readers." },
        ],
      },
    ],
  },
  {
    type: "list",
    name: "sections",
    label: "Material sections",
    itemLabel: "section",
    titleField: "label",
    help: "Each section is a photo beside some text. They alternate left and right automatically.",
    fields: [
      { type: "text", name: "label", label: "Small label", help: "e.g. Worktops. The number is added for you." },
      { type: "text", name: "id", label: "Link name", help: "Lowercase, no spaces, e.g. worktops. The homepage links to /materials#worktops, so change with care." },
      { type: "text", name: "title", label: "Heading" },
      { type: "list", name: "copy", label: "Paragraphs", itemLabel: "paragraph", titleField: "text", fields: [{ type: "textarea", name: "text", label: "Paragraph" }] },
      { type: "list", name: "notes", label: "Short tags under the text", itemLabel: "tag", titleField: "text", fields: [{ type: "text", name: "text", label: "Tag" }] },
      { type: "image", name: "image", label: "Photo", help: "Portrait photos work best; the page crops to 4:5." },
      { type: "text", name: "alt", label: "Photo description" },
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
