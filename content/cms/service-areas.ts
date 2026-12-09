import type { Schema } from "@/lib/cms/fields";
import { areaGroups } from "@/content/site";

/** Text of the Service areas page. */
export type ServiceAreasContent = {
  banner: {
    crumb: string;
    title: string;
    intro: string;
    tag: string;
    shots: { src: string; alt: string }[];
  };
  groups: { label: string; areas: string }[];
};

export const defaults: ServiceAreasContent = {
  banner: {
    crumb: "Service areas",
    title: "Serving Atlanta, North Georgia and selected residences across Georgia.",
    intro:
      "Atelier Living Group works with homeowners, architects, interior designers, builders and developers seeking luxury German kitchens, custom cabinetry, premium appliances and kitchen remodeling in the Atlanta and Georgia market.",
    tag: "Terminus 100 Showroom, Buckhead",
    shots: [
      { src: "/products/alvolo/alvolo-11.jpg", alt: "Poggenpohl ALVOLO kitchen" },
      { src: "/products/modo/modo-07.jpg", alt: "Poggenpohl +MODO kitchen" },
      { src: "/products/taglio/taglio-09.jpg", alt: "Poggenpohl TAGLIO kitchen" },
    ],
  },
  groups: areaGroups.map((g) => ({ label: g.label, areas: g.areas.join("\n") })),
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
    name: "groups",
    label: "Area groups",
    itemLabel: "group",
    titleField: "label",
    help: "Each group is a heading with a list of places beneath it.",
    fields: [
      { type: "text", name: "label", label: "Group heading", help: "For example: In town." },
      { type: "textarea", name: "areas", label: "Places", help: "One place per line." },
    ],
  },
];
