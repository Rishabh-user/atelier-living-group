import type { Schema } from "@/lib/cms/fields";

/**
 * The homepage text and pictures that can be edited in /admin. These are the
 * values the site shipped with; anything saved in the admin replaces them.
 */
export type HomeSlide = {
  kicker: string;
  title: string;
  sub: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  alt: string;
};
export type HomeTile = { name: string; line: string; href: string; image: string; alt: string };

export type HomeContent = {
  slides: HomeSlide[];
  heritage: { eyebrow: string; heading: string; text: string; buttonLabel: string; buttonHref: string; image: string; alt: string; signature: string };
  collections: { eyebrow: string; heading: string; items: HomeTile[]; moreLabel: string };
  spaces: { eyebrow: string; heading: string; linkLabel: string; linkHref: string; image: string; alt: string; credit: string };
  concepts: { eyebrow: string; heading: string; items: HomeTile[] };
  materials: { eyebrow: string; heading: string; items: HomeTile[] };
  films: { title: string };
  experience: { eyebrow: string; heading: string; steps: { label: string; copy: string; image: string; alt: string }[] };
  visit: { eyebrow: string; heading: string; text: string; buttonLabel: string; image: string; alt: string };
  consultation: { eyebrow: string; heading: string; text: string };
};

export const homeDefaults: HomeContent = {
  slides: [
    {
      kicker: "Poggenpohl Atlanta",
      title: "An Extraordinary Kitchen Begins With You",
      sub: "Bespoke German kitchens at our Buckhead showroom",
      ctaLabel: "Let’s Talk",
      ctaHref: "/contact?interest=visit#enquiry",
      image: "/products/taglio/taglio-09.jpg",
      alt: "Poggenpohl TAGLIO kitchen with sculpted, faceted fronts",
    },
    {
      kicker: "Lifestyle",
      title: "Designed Around You.",
      sub: "",
      ctaLabel: "Discover Our Approach",
      ctaHref: "/about",
      image: "/products/venovo/venovo-02.jpg",
      alt: "Poggenpohl +VENOVO island with a warm orange tall unit and built-in appliances",
    },
    {
      kicker: "Showroom experience",
      title: "Experience Poggenpohl in Atlanta.",
      sub: "",
      ctaLabel: "Visit Our Showroom",
      ctaHref: "/showroom",
      image: "/products/segmento/segmento-00.jpg",
      alt: "Poggenpohl +SEGMENTO kitchen with a dark fluted island under a skylight",
    },
  ],
  heritage: {
    eyebrow: "Poggenpohl Atlanta",
    heading: "Since 1892.",
    text: "At Poggenpohl Atlanta, we bring German craftsmanship and a personal approach to kitchen design. Visit our Buckhead showroom to experience the materials firsthand, see how the cabinetry moves, and work with our design team to create a kitchen that feels distinctly yours.",
    buttonLabel: "Let’s Talk",
    buttonHref: "/contact?interest=visit#enquiry",
    image: "/thesis/herford.jpg",
    alt: "The Poggenpohl headquarters in Herford, Germany, at dusk",
    signature: "Atelier Living Group · Spaces That Inspire",
  },
  collections: {
    eyebrow: "Collections",
    heading: "Architecture, in the language of the kitchen.",
    moreLabel: "All collections",
    items: [
      { name: "TAGLIO", href: "/poggenpohl/taglio", image: "/products/taglio/taglio-02.jpg", line: "Sculpted fronts, drawn in light and shadow.", alt: "Poggenpohl TAGLIO kitchen" },
      { name: "ALVOLO", href: "/poggenpohl/alvolo", image: "/products/alvolo/alvolo-06.jpg", line: "Wing-inspired fronts with light in the handle.", alt: "Poggenpohl ALVOLO kitchen" },
      { name: "SOLITAIRE", href: "/poggenpohl/solitaire", image: "/products/solitaire/solitaire-03.jpg", line: "Confident characters for the home.", alt: "Poggenpohl SOLITAIRE kitchen" },
    ],
  },
  spaces: {
    eyebrow: "Media",
    heading: "Spaces that inspire.",
    linkLabel: "Explore Media",
    linkHref: "/media",
    image: "/products/modo/modo-07.jpg",
    alt: "Poggenpohl +MODO island with a stone worktop in front of a green onyx wall",
    credit: "Photography: Poggenpohl",
  },
  concepts: {
    eyebrow: "Design concepts",
    heading: "Three ways to think about the kitchen.",
    items: [
      { name: "+MODO", line: "A culinary workbench and a stage for kitchen living.", href: "/poggenpohl/modo", image: "/products/modo/modo-08.jpg", alt: "Poggenpohl +MODO island with a drawer of fresh produce under a stone worktop" },
      { name: "+SEGMENTO", line: "Calm objectivity, meaningful details.", href: "/poggenpohl/segmento", image: "/products/segmento/segmento-01.jpg", alt: "Poggenpohl +SEGMENTO white island with a slim shelf behind" },
      { name: "+VENOVO", line: "Kitchen furniture, free to move.", href: "/poggenpohl/venovo", image: "/products/venovo/venovo-03.jpg", alt: "Poggenpohl +VENOVO island in sage green beside a window wall" },
    ],
  },
  materials: {
    eyebrow: "Materials",
    heading: "Surfaces you can feel before you choose.",
    items: [
      { name: "Worktops", line: "Stone, ceramic and engineered surfaces.", href: "/materials#worktops", image: "/products/modo/modo-00.jpg", alt: "A red marble worktop on a Poggenpohl island" },
      { name: "Fronts", line: "Lacquer, veneer and anodised metal.", href: "/materials#fronts", image: "/products/venovo/venovo-01.jpg", alt: "Poggenpohl amber lacquer fronts with built-in appliances" },
      { name: "Wood", line: "Walnut and oak, chosen for the grain.", href: "/materials#wood", image: "/products/solitaire/solitaire-01.jpg", alt: "Poggenpohl walnut cabinetry with lit glass shelves" },
    ],
  },
  films: { title: "See the collections move." },
  experience: {
    eyebrow: "The Atelier experience",
    heading: "More than a kitchen. A remarkable living environment.",
    steps: [
      { label: "Inspire", image: "/products/alvolo/alvolo-03.jpg", alt: "A Poggenpohl glass display cabinet lit from within, holding a few objects", copy: "We begin with atmosphere, light, proportion and the way a space should change daily life." },
      { label: "Experience", image: "/products/segmento/segmento-08.jpg", alt: "A Poggenpohl stone worktop and basin with a bronze tap, a finish to touch", copy: "Private showroom consultations bring materials, finishes and storage into your hands." },
      { label: "Plan", image: "/products/alvolo/alvolo-05.jpg", alt: "A long Poggenpohl kitchen drawn in perspective down a dark room", copy: "Design intent becomes drawings, specifications and a clear path to installation." },
    ],
  },
  visit: {
    eyebrow: "Poggenpohl Atlanta",
    heading: "An invitation to experience extraordinary design.",
    text: "Discover German craftsmanship, innovative kitchen systems, and a curated world of materials in the heart of Buckhead.",
    buttonLabel: "Let’s Talk",
    image: "/showroom/system-in-the-room.jpg",
    alt: "A Poggenpohl showroom installation of black cabinet volumes arranged in a white room",
  },
  consultation: {
    eyebrow: "Private consultation",
    heading: "Your Vision Begins Here.",
    text: "Tell us a little about your project. Our team will guide you through the next steps.",
  },
};

const tileFields: Schema = [
  { type: "text", name: "name", label: "Name" },
  { type: "text", name: "line", label: "Short line" },
  { type: "text", name: "href", label: "Link", help: "Page address such as /poggenpohl/taglio" },
  { type: "image", name: "image", label: "Photo" },
  { type: "text", name: "alt", label: "Photo description", help: "Describes the photo for search engines and screen readers." },
];

export const homeSchema: Schema = [
  {
    type: "list",
    name: "slides",
    label: "Top banner (slider)",
    itemLabel: "slide",
    titleField: "title",
    help: "The large photo slides at the very top of the homepage.",
    fields: [
      { type: "text", name: "kicker", label: "Small label above the headline" },
      { type: "text", name: "title", label: "Headline" },
      { type: "text", name: "sub", label: "Line under the headline", help: "Optional." },
      { type: "text", name: "ctaLabel", label: "Button text" },
      { type: "text", name: "ctaHref", label: "Button link" },
      { type: "image", name: "image", label: "Photo", help: "Wide photo, at least 2000 px across. Keep important detail away from the edges." },
      { type: "text", name: "alt", label: "Photo description" },
    ],
  },
  {
    type: "group",
    name: "heritage",
    label: "Since 1892 section",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label" },
      { type: "text", name: "heading", label: "Heading" },
      { type: "textarea", name: "text", label: "Text" },
      { type: "text", name: "buttonLabel", label: "Button text" },
      { type: "text", name: "buttonHref", label: "Button link" },
      { type: "text", name: "signature", label: "Line under the button" },
      { type: "image", name: "image", label: "Photo" },
      { type: "text", name: "alt", label: "Photo description" },
    ],
  },
  {
    type: "group",
    name: "collections",
    label: "Collections",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label" },
      { type: "text", name: "heading", label: "Heading" },
      { type: "text", name: "moreLabel", label: "All collections link text" },
      { type: "list", name: "items", label: "Featured collections", itemLabel: "collection", titleField: "name", fields: tileFields },
    ],
  },
  {
    type: "group",
    name: "spaces",
    label: "Large photo band (Spaces that inspire)",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label" },
      { type: "text", name: "heading", label: "Heading" },
      { type: "text", name: "linkLabel", label: "Link text" },
      { type: "text", name: "linkHref", label: "Link address" },
      { type: "image", name: "image", label: "Photo" },
      { type: "text", name: "alt", label: "Photo description" },
      { type: "text", name: "credit", label: "Photo credit" },
    ],
  },
  {
    type: "group",
    name: "concepts",
    label: "Design concepts",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label" },
      { type: "text", name: "heading", label: "Heading" },
      { type: "list", name: "items", label: "Concepts", itemLabel: "concept", titleField: "name", fields: tileFields },
    ],
  },
  {
    type: "group",
    name: "materials",
    label: "Materials",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label" },
      { type: "text", name: "heading", label: "Heading" },
      { type: "list", name: "items", label: "Materials", itemLabel: "material", titleField: "name", fields: tileFields },
    ],
  },
  {
    type: "group",
    name: "films",
    label: "Films",
    fields: [{ type: "text", name: "title", label: "Heading" }],
  },
  {
    type: "group",
    name: "experience",
    label: "The Atelier experience",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label" },
      { type: "text", name: "heading", label: "Heading" },
      {
        type: "list",
        name: "steps",
        label: "Steps",
        itemLabel: "step",
        titleField: "label",
        fields: [
          { type: "text", name: "label", label: "Title" },
          { type: "textarea", name: "copy", label: "Text" },
          { type: "image", name: "image", label: "Photo" },
          { type: "text", name: "alt", label: "Photo description" },
        ],
      },
    ],
  },
  {
    type: "group",
    name: "visit",
    label: "Visit the showroom",
    help: "The address, opening hours and phone number come from Site settings.",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label" },
      { type: "text", name: "heading", label: "Heading" },
      { type: "textarea", name: "text", label: "Text" },
      { type: "text", name: "buttonLabel", label: "Button text" },
      { type: "image", name: "image", label: "Photo" },
      { type: "text", name: "alt", label: "Photo description" },
    ],
  },
  {
    type: "group",
    name: "consultation",
    label: "Consultation form",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label" },
      { type: "text", name: "heading", label: "Heading" },
      { type: "textarea", name: "text", label: "Text" },
    ],
  },
];
