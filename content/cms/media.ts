import type { Schema } from "@/lib/cms/fields";

export type MediaContent = {
  banner: { crumb: string; title: string; intro: string; tag: string; shots: { src: string; alt: string }[] };
  films: { title: string };
  gallery: { eyebrow: string; heading: string; text: string };
};

export const defaults: MediaContent = {
  banner: {
    crumb: "Media",
    title: "Spaces shaped by architecture, materials and the people who live in them.",
    intro:
      "A collection of thoughtfully designed spaces, each shaped by its architecture, materials, and the people who call it home.",
    tag: "Atlanta + Georgia",
    shots: [
      { src: "/products/taglio/taglio-09.jpg", alt: "Poggenpohl TAGLIO kitchen with faceted fronts" },
      { src: "/gallery/leidschendam-2.jpg", alt: "Poggenpohl kitchen with walnut-veneer tall units and a stone island" },
      { src: "/gallery/munich-3.jpg", alt: "Poggenpohl dark kitchen with a central island and ring pendants" },
    ],
  },
  films: { title: "Poggenpohl on film." },
  gallery: {
    eyebrow: "Inspiration",
    heading: "Poggenpohl photography.",
    text:
      "The Poggenpohl collections and reference kitchens from around the world. These are manufacturer images, not Atelier Living Group projects.",
  },
};

export const schema: Schema = [
  {
    type: "group", name: "banner", label: "Top of the page",
    fields: [
      { type: "text", name: "crumb", label: "Breadcrumb label" },
      { type: "text", name: "title", label: "Main heading" },
      { type: "textarea", name: "intro", label: "Introduction paragraph" },
      { type: "text", name: "tag", label: "Location tag over the pictures" },
      {
        type: "list", name: "shots", label: "Banner pictures", itemLabel: "picture", titleField: "alt", fixed: true,
        help: "Three pictures side by side.",
        fields: [
          { type: "image", name: "src", label: "Picture" },
          { type: "text", name: "alt", label: "Picture description", help: "Describes the picture for screen readers and search engines." },
        ],
      },
    ],
  },
  {
    type: "group", name: "films", label: "Films section",
    help: "The films themselves are managed by the developer.",
    fields: [{ type: "text", name: "title", label: "Section heading" }],
  },
  {
    type: "group", name: "gallery", label: "Photo gallery section",
    help: "The photos in the gallery are managed by the developer.",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label above heading" },
      { type: "text", name: "heading", label: "Heading" },
      { type: "textarea", name: "text", label: "Paragraph under the heading" },
    ],
  },
];
