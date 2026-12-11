import type { Schema } from "@/lib/cms/fields";

/** The Our Work landing page: a short introduction and a card for each sub-page. */
export type OurWorkContent = {
  banner: {
    title: string;
    intro: string;
    tag: string;
    shots: { src: string; alt: string }[];
    primaryLabel: string;
    primaryHref: string;
    callLabel: string;
  };
  cardsHeading: string;
  cards: { title: string; text: string; href: string; image: string; imageAlt: string; cta: string }[];
};

export const defaults: OurWorkContent = {
  banner: {
    title: "Our Work",
    intro:
      "Poggenpohl cabinetry in Atlanta and across the Southeast: the kitchens we have planned, and the other rooms of the house we have carried the same cabinetry into.",
    tag: "Atlanta + the Southeast",
    shots: [
      { src: "/showroom/projects/rilman/2.jpg", alt: "A contemporary courtyard house with a pool and a walnut-toned Poggenpohl kitchen" },
      { src: "/showroom/projects/w-conway/1.jpg", alt: "A dark textured Poggenpohl kitchen with a bright white island" },
      { src: "/showroom/projects/granny-white-pike/1.jpg", alt: "A bright white Poggenpohl kitchen with a timber-topped breakfast bar" },
    ],
    primaryLabel: "Visit the showroom",
    primaryHref: "/showroom",
    callLabel: "Call",
  },
  cardsHeading: "Browse our work",
  cards: [
    {
      title: "Kitchens",
      text: "Fifteen Poggenpohl kitchens, each with a short note on the space and the way it was planned.",
      href: "/our-work/kitchens",
      image: "/showroom/projects/granny-white-pike/1.jpg",
      imageAlt: "A bright white Poggenpohl kitchen with a timber-topped breakfast bar",
      cta: "View kitchens",
    },
    {
      title: "Other Rooms",
      text: "Bathrooms, bars and wine rooms, built-ins, pantries and offices finished in the same cabinetry.",
      href: "/our-work/other-rooms",
      image: "/showroom/other-rooms/bathrooms-01.jpg",
      imageAlt: "A floating white double vanity with two vessel basins",
      cta: "View other rooms",
    },
  ],
};

export const schema: Schema = [
  {
    type: "group",
    name: "banner",
    label: "Top of the page",
    fields: [
      { type: "text", name: "title", label: "Page heading" },
      { type: "textarea", name: "intro", label: "Introduction" },
      { type: "text", name: "tag", label: "Label over the photos", help: "A short place line shown on the photo strip." },
      {
        type: "list",
        name: "shots",
        label: "Photo strip",
        itemLabel: "photo",
        help: "Three wide photos work best. The first one is also used when this page is shared on social media.",
        fields: [
          { type: "image", name: "src", label: "Photo" },
          { type: "text", name: "alt", label: "Photo description", help: "Describes the photo for search engines and screen readers." },
        ],
      },
      { type: "text", name: "primaryLabel", label: "First button text" },
      { type: "text", name: "primaryHref", label: "First button link", help: "A page address such as /showroom." },
      { type: "text", name: "callLabel", label: "Call button text", help: "The phone number from Site settings is added after this word." },
    ],
  },
  { type: "group", name: "", label: "Sub-pages", fields: [] },
  { type: "text", name: "cardsHeading", label: "Heading above the cards" },
  {
    type: "list",
    name: "cards",
    label: "Cards",
    itemLabel: "card",
    titleField: "title",
    help: "One card for each sub-page of Our Work.",
    fields: [
      { type: "text", name: "title", label: "Title" },
      { type: "textarea", name: "text", label: "Short text" },
      { type: "text", name: "href", label: "Link", help: "A page address such as /our-work/kitchens." },
      { type: "text", name: "cta", label: "Link text" },
      { type: "image", name: "image", label: "Photo" },
      { type: "text", name: "imageAlt", label: "Photo description", help: "Describes the photo for search engines and screen readers." },
    ],
  },
];
