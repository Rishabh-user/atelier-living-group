import type { Schema } from "@/lib/cms/fields";
import { displayWordCap, showroomDisplays } from "@/content/showroom-displays";
import { materials, showroomBanner, showroomHighlights, visitInfo } from "@/content/site";

export type ShowroomPhoto = { image: string; alt: string; width?: number; height?: number };

export type ShowroomContent = {
  banner: {
    title: string;
    intro: string;
    shots: { src: string; alt: string }[];
    planLabel: string;
    callLabel: string;
  };
  displays: {
    eyebrow: string;
    heading: string;
    text: string;
    items: { slug: string; name: string; caption: string; photos: ShowroomPhoto[] }[];
  };
  visit: {
    heading: string;
    directLineLabel: string;
    hoursLabel: string;
    mapsLabel: string;
    image: string;
    alt: string;
    badgeLabel: string;
  };
  arrival: {
    eyebrow: string;
    heading: string;
    notes: { title: string; lines: { text: string }[] }[];
    photos: { image: string; alt: string; caption: string }[];
  };
  highlights: {
    eyebrow: string;
    heading: string;
    items: { value: string; label: string; copy: string }[];
  };
  steps: {
    eyebrow: string;
    heading: string;
    items: { title: string; copy: string }[];
  };
  finishes: {
    eyebrow: string;
    heading: string;
    photos: { label: string; image: string; alt: string }[];
    swatches: { name: string; note: string; color: string }[];
  };
  consultation: { eyebrow: string; title: string; copy: string };
};

export const defaults: ShowroomContent = {
  banner: {
    title: `${displayWordCap} kitchens, one quiet room in Buckhead.`,
    intro: "The Terminus 100 showroom is where the decisions actually get made: finishes in real light, drawers that open, proportions you can stand inside.",
    shots: showroomBanner.map((s) => ({ src: s.src, alt: s.alt })),
    planLabel: "Plan your visit",
    callLabel: "Call",
  },
  displays: {
    eyebrow: "The displays",
    heading: `${displayWordCap} kitchens to open, touch and compare.`,
    text: "Each display shows a different Poggenpohl kitchen at full scale. Click a photo to see more of it.",
    items: showroomDisplays.map((d) => ({
      slug: d.slug,
      name: d.name,
      caption: d.caption ?? "",
      photos: d.photos.map((p, i) => ({
        image: `/showroom/displays/${d.slug}/${p.file}`,
        alt: i === 0 ? `${d.name} in the Poggenpohl showroom` : `${d.name}, photo ${i + 1}`,
        width: p.width,
        height: p.height,
      })),
    })),
  },
  visit: {
    heading: "Plan your visit",
    directLineLabel: "Direct line",
    hoursLabel: "Opening hours",
    mapsLabel: "Open in Google Maps",
    image: "/showroom/system-in-the-room.jpg",
    alt: "A Poggenpohl showroom installation of black cabinet volumes arranged in a white room",
    badgeLabel: "Kitchen displays",
  },
  arrival: {
    eyebrow: "Getting here",
    heading: "Parking and entrance.",
    notes: [visitInfo.parking, visitInfo.entrance].map((b) => ({
      title: b.title,
      lines: b.lines.map((text) => ({ text })),
    })),
    photos: [
      {
        image: "/showroom/entrance-door.jpg",
        alt: "The glass entrance doors to the Poggenpohl showroom, Unit 125, with the Poggenpohl mat inside",
        caption: "Our entrance, Unit 125",
      },
      {
        image: "/showroom/entrance-storefront.jpg",
        alt: "The glass frontage of the Poggenpohl showroom at Terminus 100, with the Poggenpohl signs above the windows",
        caption: "The Poggenpohl frontage at Terminus 100",
      },
    ],
  },
  highlights: {
    eyebrow: "What is here",
    heading: "Room enough to compare properly.",
    items: showroomHighlights.map((h) => ({ value: h.value, label: h.label, copy: h.copy })),
  },
  steps: {
    eyebrow: "What to expect",
    heading: "A visit, step by step.",
    items: [
      {
        title: "We set the room up",
        copy: "Before you arrive, the displays and the finish library are prepared around your project, so the time is spent on your decisions.",
      },
      {
        title: "You handle everything",
        copy: "Open the drawers, test the doors, and hold surfaces and finish chips side by side in real light.",
      },
      {
        title: "We map the next step",
        copy: "Leave with a clear path toward drawings, a specification and installation, with one studio coordinating it.",
      },
    ],
  },
  finishes: {
    eyebrow: "Finish library",
    heading: "A working library, not a catalogue.",
    photos: [
      { label: "Fronts", image: "/expertise/high-end-appliances.jpg", alt: "Orange Poggenpohl tall fronts with integrated ovens" },
      { label: "Worktops", image: "/expertise/custom-cabinetry.jpg", alt: "A Poggenpohl island clad in pale veined stone" },
      { label: "Interiors", image: "/expertise/german-cabinets.jpg", alt: "A Poggenpohl drawer fitted with timber inserts" },
    ],
    swatches: materials.map((m) => ({ name: m.name, note: m.note, color: m.color })),
  },
  consultation: {
    eyebrow: "Book an appointment",
    title: "Come and see it in person.",
    copy: "Showroom visits are private and unhurried. Tell us roughly when suits and what you are working on, and we will set the room up for it.",
  },
};

const eyebrowHeading: Schema = [
  { type: "text", name: "eyebrow", label: "Small label" },
  { type: "text", name: "heading", label: "Heading" },
];

export const schema: Schema = [
  {
    type: "group",
    name: "banner",
    label: "Top of the page",
    help: "The address and the phone number come from Site settings.",
    fields: [
      { type: "text", name: "title", label: "Page heading" },
      { type: "textarea", name: "intro", label: "Introduction" },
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
      { type: "text", name: "planLabel", label: "First button text", help: "Jumps down the page to the visit details." },
      { type: "text", name: "callLabel", label: "Call button text", help: "The phone number is added after this word." },
    ],
  },
  {
    type: "group",
    name: "displays",
    label: "The kitchen displays",
    help: "The number of displays in the badge on the visit photo follows the number of displays listed here.",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label" },
      { type: "text", name: "heading", label: "Heading" },
      { type: "textarea", name: "text", label: "Text" },
      {
        type: "list",
        name: "items",
        label: "Displays",
        itemLabel: "display",
        titleField: "name",
        help: "A display with no photos shows a Photo coming soon frame. Visitors click a photo to see the rest.",
        fields: [
          { type: "text", name: "name", label: "Name", help: "For example TAGLIO or Display 1." },
          { type: "text", name: "caption", label: "Short line", help: "Optional, shown under the name." },
          {
            type: "list",
            name: "photos",
            label: "Photos",
            itemLabel: "photo",
            titleField: "alt",
            help: "The first photo is the one shown on the page.",
            fields: [
              { type: "image", name: "image", label: "Photo" },
              { type: "text", name: "alt", label: "Photo description" },
            ],
          },
          { type: "text", name: "slug", label: "Internal name", help: "A short lowercase word that identifies this display. Leave as is unless you add a new one." },
        ],
      },
    ],
  },
  {
    type: "group",
    name: "visit",
    label: "Plan your visit",
    help: "The address, opening hours, phone number and map link come from Site settings.",
    fields: [
      { type: "text", name: "heading", label: "Heading" },
      { type: "text", name: "directLineLabel", label: "Phone number label" },
      { type: "text", name: "hoursLabel", label: "Opening hours label" },
      { type: "text", name: "mapsLabel", label: "Map button text" },
      { type: "image", name: "image", label: "Photo" },
      { type: "text", name: "alt", label: "Photo description" },
      { type: "text", name: "badgeLabel", label: "Badge text", help: "Shown under the number of displays on the photo." },
    ],
  },
  {
    type: "group",
    name: "arrival",
    label: "Parking and entrance",
    fields: [
      ...eyebrowHeading,
      {
        type: "list",
        name: "notes",
        label: "Notes",
        itemLabel: "note",
        titleField: "title",
        help: "Boxes such as Parking and Entrance. A box with no lines is hidden.",
        fields: [
          { type: "text", name: "title", label: "Box title" },
          {
            type: "list",
            name: "lines",
            label: "Lines",
            itemLabel: "line",
            titleField: "text",
            fields: [{ type: "textarea", name: "text", label: "Text" }],
          },
        ],
      },
      {
        type: "list",
        name: "photos",
        label: "Entrance photos",
        itemLabel: "photo",
        titleField: "caption",
        help: "Portrait photos work best.",
        fields: [
          { type: "image", name: "image", label: "Photo" },
          { type: "text", name: "alt", label: "Photo description" },
          { type: "text", name: "caption", label: "Caption" },
        ],
      },
    ],
  },
  {
    type: "group",
    name: "highlights",
    label: "What is here (three cards)",
    fields: [
      ...eyebrowHeading,
      {
        type: "list",
        name: "items",
        label: "Cards",
        itemLabel: "card",
        titleField: "label",
        help: "Each card has an icon chosen by its position.",
        fields: [
          { type: "text", name: "value", label: "Big text", help: "For example the address or a number." },
          { type: "text", name: "label", label: "Label" },
          { type: "textarea", name: "copy", label: "Text" },
        ],
      },
    ],
  },
  {
    type: "group",
    name: "steps",
    label: "What to expect (visit steps)",
    fields: [
      ...eyebrowHeading,
      {
        type: "list",
        name: "items",
        label: "Steps",
        itemLabel: "step",
        titleField: "title",
        help: "Numbered automatically.",
        fields: [
          { type: "text", name: "title", label: "Title" },
          { type: "textarea", name: "copy", label: "Text" },
        ],
      },
    ],
  },
  {
    type: "group",
    name: "finishes",
    label: "Finish library",
    fields: [
      ...eyebrowHeading,
      {
        type: "list",
        name: "photos",
        label: "Photos",
        itemLabel: "photo",
        titleField: "label",
        fields: [
          { type: "text", name: "label", label: "Label" },
          { type: "image", name: "image", label: "Photo" },
          { type: "text", name: "alt", label: "Photo description" },
        ],
      },
      {
        type: "list",
        name: "swatches",
        label: "Colour swatches",
        itemLabel: "swatch",
        titleField: "name",
        fields: [
          { type: "text", name: "name", label: "Finish name" },
          { type: "text", name: "note", label: "Material", help: "For example Granite or Matt lacquer." },
          { type: "text", name: "color", label: "Swatch colour", help: "A web colour code such as #23252a." },
        ],
      },
    ],
  },
  {
    type: "group",
    name: "consultation",
    label: "Book an appointment (form band)",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label" },
      { type: "text", name: "title", label: "Heading" },
      { type: "textarea", name: "copy", label: "Text" },
    ],
  },
];
