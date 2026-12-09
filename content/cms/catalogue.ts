import type { Schema } from "@/lib/cms/fields";
import { books, pageSrc } from "@/content/catalogue";

export type CatalogueContent = {
  banner: {
    title: string;
    intro: string;
    tag: string;
    downloadLabel: string;
    readLabel: string;
    photos: { src: string; alt: string }[];
  };
  viewer: { eyebrow: string; heading: string };
  downloads: {
    eyebrow: string;
    heading: string;
    downloadLabel: string;
    items: { title: string; kicker: string; description: string; pdf: string; pdfSize: string; cover: string }[];
  };
  consultation: { eyebrow: string; title: string; copy: string };
};

export const defaults: CatalogueContent = {
  banner: {
    title: "The Poggenpohl catalogue.",
    intro:
      "Browse the Kitchen Architecture catalogue page by page, or take the PDF with you. Every collection, material and organisation system in one book.",
    tag: "Kitchen Architecture",
    downloadLabel: "Download PDF",
    readLabel: "Read it online",
    photos: [
      { src: "/products/segmento/segmento-p02.jpg", alt: "A Poggenpohl kitchen island in a concrete house" },
      { src: "/products/modo/modo-p05.jpg", alt: "A Poggenpohl +MODO island in a loft" },
      { src: "/products/taglio/taglio-p02.jpg", alt: "A Poggenpohl TAGLIO kitchen at dusk" },
    ],
  },
  viewer: { eyebrow: "Read online", heading: "Turn the pages." },
  downloads: {
    eyebrow: "Downloads",
    heading: "Keep a copy.",
    downloadLabel: "Download PDF",
    items: books.map((b) => ({
      title: b.title,
      kicker: b.kicker,
      description: b.description,
      pdf: b.pdf,
      pdfSize: b.pdfSize,
      cover: pageSrc(b, 0),
    })),
  },
  consultation: {
    eyebrow: "Talk it through",
    title: "Take the catalogue to a real plan.",
    copy: "Tell us about the residence and what caught your eye. We will go through the collections and finishes with you and prepare a plan for your space.",
  },
};

export const schema: Schema = [
  {
    type: "group",
    name: "banner",
    label: "Top of the page",
    fields: [
      { type: "text", name: "title", label: "Main heading" },
      { type: "textarea", name: "intro", label: "Introduction" },
      { type: "text", name: "tag", label: "Caption on the photos" },
      { type: "text", name: "downloadLabel", label: "Download button text", help: "This button downloads the first catalogue listed under Downloads." },
      { type: "text", name: "readLabel", label: "Link text for reading online" },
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
    type: "group",
    name: "viewer",
    label: "Read-online section",
    help: "The page-turning book itself is fixed; only its heading is editable here.",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label" },
      { type: "text", name: "heading", label: "Heading" },
    ],
  },
  {
    type: "group",
    name: "downloads",
    label: "Downloads section",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label" },
      { type: "text", name: "heading", label: "Heading" },
      { type: "text", name: "downloadLabel", label: "Download link text" },
      {
        type: "list",
        name: "items",
        label: "Catalogues",
        itemLabel: "catalogue",
        titleField: "title",
        fixed: true,
        help: "Here you can edit the wording, the PDF file and the cover. Adding a new book to the page-turning viewer needs a developer.",
        fields: [
          { type: "text", name: "title", label: "Title" },
          { type: "text", name: "kicker", label: "Small label above the title" },
          { type: "textarea", name: "description", label: "Description" },
          { type: "text", name: "pdf", label: "PDF file", help: "Address of the PDF, e.g. /catalogue/file.pdf" },
          { type: "text", name: "pdfSize", label: "File size shown", help: "e.g. 8.2 MB" },
          { type: "image", name: "cover", label: "Cover picture", help: "Portrait picture, cropped to 5:7." },
        ],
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
