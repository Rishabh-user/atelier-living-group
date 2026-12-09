import type { Schema } from "@/lib/cms/fields";
import { displayWordCap } from "@/content/showroom-displays";
import { concepts, images, poggenpohlBanner } from "@/content/site";

export type PanelContent = { name: string; href: string; image: string; copy: string };

export type PoggenpohlContent = {
  banner: {
    title: string;
    intro: string;
    tag: string;
    buttonLabel: string;
    photos: { src: string; alt: string }[];
  };
  statement: {
    quote: string;
    cite: string;
    image: string;
    alt: string;
    captionTitle: string;
    captionText: string;
  };
  collections: { eyebrow: string; heading: string; items: PanelContent[] };
  concepts: { eyebrow: string; heading: string; items: PanelContent[] };
  dealer: {
    eyebrow: string;
    heading: string;
    text: string;
    points: { text: string }[];
    buttonLabel: string;
  };
  consultation: { eyebrow: string; title: string; copy: string; image: string };
};

export const defaults: PoggenpohlContent = {
  banner: {
    title: "German kitchen architecture, exclusively for Georgia.",
    intro:
      "Poggenpohl has built kitchens in Herford since 1892. Atelier Living Group is its exclusive representative for Atlanta and the wider Georgia market.",
    tag: "Made in Herford since 1892 — represented in Buckhead",
    buttonLabel: "Explore the collections",
    photos: poggenpohlBanner.map((s) => ({ src: s.src, alt: s.alt })),
  },
  statement: {
    quote:
      "Precision is not a finish you add at the end. It is decided in the drawing, months before anything is built.",
    cite: "On German kitchen production",
    image: "/thesis/herford.jpg",
    alt: "The Poggenpohl headquarters in Herford, Germany, at dusk",
    captionTitle: "Herford, Germany",
    captionText: "Poggenpohl has built kitchens here since 1892",
  },
  collections: {
    eyebrow: "Collections",
    heading: "Three collections, one standard of making.",
    items: [
      {
        name: "TAGLIO",
        href: "/poggenpohl/taglio",
        image: "/products/taglio/taglio-09.jpg",
        copy: "Sculpted 44 mm fronts with four slanted facets, drawn in light and shadow. The artistic fronts are placed selectively, so the whole kitchen stays calm.",
      },
      {
        name: "ALVOLO",
        href: "/poggenpohl/alvolo",
        image: "/products/alvolo/alvolo-11.jpg",
        copy: "Inspired by inclined wing surfaces, with light hidden in the handle strip and a stainless worktop and sink in one piece.",
      },
      {
        name: "SOLITAIRE",
        href: "/poggenpohl/solitaire",
        image: "/products/solitaire/solitaire-03.jpg",
        copy: "Showcase cabinets, the ONE A Wine and the Stage series: confident characters for your home, with space for beloved objects.",
      },
    ],
  },
  concepts: {
    eyebrow: "Design concepts",
    heading: "Three architectures, one standard of making.",
    items: concepts.map((c) => ({ name: c.name, href: c.href ?? "", image: c.image, copy: c.copy })),
  },
  dealer: {
    eyebrow: "What a dealer actually does",
    heading: "The cabinetry is German. The planning is local.",
    text: "A Poggenpohl kitchen is only as good as the plan behind it. We translate the system into your residence: measuring the room, resolving elevations to production tolerances, specifying finishes and hardware, coordinating appliances, and overseeing installation.",
    points: [
      { text: "Exclusive Poggenpohl representation for Atlanta and Georgia" },
      { text: `${displayWordCap} displays and a full finish library in Buckhead` },
      { text: "Drawings and specifications your trades can build from" },
      { text: "Installation oversight and a final walkthrough" },
    ],
    buttonLabel: "Visit the showroom",
  },
  consultation: {
    eyebrow: "Poggenpohl enquiry",
    title: "Specify a Poggenpohl kitchen.",
    copy: "Whether you are an architect writing a specification or a homeowner starting out, we will take you through the system properly.",
    image: images.modo,
  },
};

const panelFields: Schema = [
  { type: "text", name: "name", label: "Name", help: "Shown as the heading; the photo description and the Explore button are built from it." },
  { type: "text", name: "href", label: "Link to its page", help: "Page address such as /poggenpohl/taglio. Leave empty for no Explore button." },
  { type: "image", name: "image", label: "Photo" },
  { type: "textarea", name: "copy", label: "Description" },
];

export const schema: Schema = [
  {
    type: "group",
    name: "banner",
    label: "Top of the page",
    fields: [
      { type: "text", name: "title", label: "Main heading" },
      { type: "textarea", name: "intro", label: "Introduction" },
      { type: "text", name: "tag", label: "Caption on the photos" },
      { type: "text", name: "buttonLabel", label: "Button text", help: "Scrolls down to the collections. The phone number button is set in Settings." },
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
    name: "statement",
    label: "Quote and Herford photo",
    fields: [
      { type: "textarea", name: "quote", label: "Quote" },
      { type: "text", name: "cite", label: "Who or what the quote is about" },
      { type: "image", name: "image", label: "Photo", help: "Cropped to a square." },
      { type: "text", name: "alt", label: "Photo description" },
      { type: "text", name: "captionTitle", label: "Photo caption (bold)" },
      { type: "text", name: "captionText", label: "Photo caption (second line)" },
    ],
  },
  {
    type: "group",
    name: "collections",
    label: "Collections",
    help: "The Explore buttons link to each collection's own page. Those product pages are edited separately.",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label" },
      { type: "text", name: "heading", label: "Heading" },
      { type: "list", name: "items", label: "Collections", itemLabel: "collection", titleField: "name", fields: panelFields },
    ],
  },
  {
    type: "group",
    name: "concepts",
    label: "Design concepts",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label" },
      { type: "text", name: "heading", label: "Heading" },
      { type: "list", name: "items", label: "Design concepts", itemLabel: "concept", titleField: "name", fields: panelFields },
    ],
  },
  {
    type: "group",
    name: "dealer",
    label: "What a dealer does",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label" },
      { type: "text", name: "heading", label: "Heading" },
      { type: "textarea", name: "text", label: "Paragraph" },
      {
        type: "list",
        name: "points",
        label: "Ticked list",
        itemLabel: "point",
        titleField: "text",
        fields: [{ type: "text", name: "text", label: "Point" }],
      },
      { type: "text", name: "buttonLabel", label: "Button text", help: "Links to the Showroom page." },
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
      { type: "image", name: "image", label: "Photo" },
    ],
  },
];
