import { address, collectionCards, footerLinks, hours, navLinks, socialLinks } from "@/content/site";
import type { Schema } from "@/lib/cms/fields";

/** What the site-wide settings page edits. Defaults are what the code shipped with. */
export type SiteSettings = {
  phone: string;
  address: {
    building: string;
    street: string;
    city: string;
    region: string;
    postalCode: string;
    mapsUrl: string;
  };
  hours: { day: string; time: string }[];
  navLinks: { label: string; href: string }[];
  footerLinks: { label: string; href: string }[];
  /** The Poggenpohl dropdown in the header. */
  mega: {
    columns: { title: string; links: { label: string; href: string }[] }[];
    cards: { title: string; href: string; image: string }[];
  };
  social: { instagram: string; facebook: string; houzz: string; youtube: string };
  footer: { tagline: string; dealerLine: string; copyright: string };
};

export const settingsDefaults: SiteSettings = {
  phone: "404-912-9996",
  address: {
    building: address.building,
    street: address.street,
    city: address.city,
    region: address.region,
    postalCode: address.postalCode,
    mapsUrl: address.mapsUrl,
  },
  hours: hours.map((h) => ({ ...h })),
  navLinks: navLinks.map((l) => ({ ...l })),
  footerLinks: footerLinks.map((l) => ({ ...l })),
  mega: {
    columns: [
      { title: "Collections", links: collectionCards.map((c) => ({ label: c.name, href: c.href })) },
      { title: "Inspiration", links: [{ label: "Colours & Materiality", href: "/materials" }] },
      {
        title: "Poggenpohl",
        links: [
          { label: "All collections", href: "/poggenpohl" },
          { label: "Our showroom", href: "/showroom" },
          { label: "Our Work", href: "/our-work" },
        ],
      },
    ],
    cards: [
      { title: "View the Catalogue", href: "/catalogue", image: "/products/segmento/segmento-07.jpg" },
      { title: "Let\u2019s Talk", href: "/contact?interest=visit#enquiry", image: "/showroom/system-in-the-room.jpg" },
    ],
  },
  social: Object.fromEntries(socialLinks.map((s) => [s.id, s.url])) as SiteSettings["social"],
  footer: {
    tagline: "Spaces That Inspire",
    dealerLine: "Exclusive Poggenpohl dealer",
    copyright: "Atelier Living Group. Exclusive Poggenpohl dealer for Atlanta and Georgia.",
  },
};

export const settingsSchema: Schema = [
  {
    type: "group",
    name: "",
    label: "Contact details",
    fields: [
      {
        type: "text",
        name: "phone",
        label: "Phone number",
        help: "Shown everywhere and used for tap-to-call. Format: 404-912-9996",
      },
    ],
  },
  {
    type: "group",
    name: "address",
    label: "Showroom address",
    fields: [
      { type: "text", name: "building", label: "Building" },
      { type: "text", name: "street", label: "Street (and unit)" },
      { type: "text", name: "city", label: "City" },
      { type: "text", name: "region", label: "State" },
      { type: "text", name: "postalCode", label: "ZIP code" },
      { type: "url", name: "mapsUrl", label: "Google Maps link", help: "Where \"Get directions\" goes." },
    ],
  },
  {
    type: "list",
    name: "hours",
    label: "Opening hours",
    itemLabel: "day",
    titleField: "day",
    fixed: true,
    help: "Type the times as 9:00 AM – 5:00 PM, or Closed.",
    fields: [
      { type: "text", name: "day", label: "Day" },
      { type: "text", name: "time", label: "Hours" },
    ],
  },
  {
    type: "group",
    name: "social",
    label: "Social media",
    help: "Paste the full address of each profile. Leave blank to keep that icon inactive.",
    fields: [
      { type: "url", name: "instagram", label: "Instagram" },
      { type: "url", name: "facebook", label: "Facebook" },
      { type: "url", name: "houzz", label: "Houzz" },
      { type: "url", name: "youtube", label: "YouTube" },
    ],
  },
];

export const headerFooterSchema: Schema = [
  {
    type: "group",
    name: "mega",
    label: "Poggenpohl dropdown (opens when you hover Poggenpohl in the menu)",
    help: "Link columns on the left and photo cards on the right.",
    fields: [
      {
        type: "list",
        name: "columns",
        label: "Columns",
        itemLabel: "column",
        titleField: "title",
        fields: [
          { type: "text", name: "title", label: "Column heading" },
          {
            type: "list",
            name: "links",
            label: "Links",
            itemLabel: "link",
            titleField: "label",
            fields: [
              { type: "text", name: "label", label: "Label" },
              { type: "text", name: "href", label: "Link" },
            ],
          },
        ],
      },
      {
        type: "list",
        name: "cards",
        label: "Photo cards",
        itemLabel: "card",
        titleField: "title",
        fields: [
          { type: "text", name: "title", label: "Title" },
          { type: "text", name: "href", label: "Link" },
          { type: "image", name: "image", label: "Photo" },
        ],
      },
    ],
  },
  {
    type: "list",
    name: "navLinks",
    label: "Header menu",
    itemLabel: "menu item",
    titleField: "label",
    help: "The links across the top of every page, in order.",
    fields: [
      { type: "text", name: "label", label: "Label" },
      { type: "text", name: "href", label: "Link", help: "A page such as /about, or a full web address." },
    ],
  },
  {
    type: "list",
    name: "footerLinks",
    label: "Footer links (Explore column)",
    itemLabel: "link",
    titleField: "label",
    fields: [
      { type: "text", name: "label", label: "Label" },
      { type: "text", name: "href", label: "Link" },
    ],
  },
  {
    type: "group",
    name: "footer",
    label: "Footer text",
    fields: [
      { type: "text", name: "tagline", label: "Tagline under the logo" },
      { type: "text", name: "dealerLine", label: "Dealer line beside the Poggenpohl logo" },
      { type: "text", name: "copyright", label: "Copyright line", help: "The year is added automatically." },
    ],
  },
];
