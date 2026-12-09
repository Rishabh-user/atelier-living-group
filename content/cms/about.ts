import type { Schema } from "@/lib/cms/fields";
import { journey } from "@/content/site";
import { team, teamPhoto } from "@/content/team";

/** Text and pictures of the About page. Anything saved in the admin replaces these. */
export type AboutContent = {
  hero: {
    heading: string;
    intro: string;
    primaryLabel: string;
    primaryHref: string;
    phoneLabel: string;
    photo: string;
    photoAlt: string;
    caption: string;
  };
  approach: { eyebrow: string; heading: string; paragraphs: string };
  steps: { label: string; title: string; copy: string; image: string; alt: string }[];
  team: {
    eyebrow: string;
    heading: string;
    members: { name: string; title: string; email: string; photo: string; bio: string }[];
  };
};

export const defaults: AboutContent = {
  hero: {
    heading: "The Atlanta team behind the Poggenpohl experience.",
    intro:
      "Atelier Living Group brings German kitchen architecture to Atlanta and Georgia through personalised design, service and expertise, from the first conversation to the final installation.",
    primaryLabel: "Let’s Talk",
    primaryHref: "/contact#enquiry",
    phoneLabel: "Call",
    photo: `/team/${teamPhoto.file}`,
    photoAlt: teamPhoto.alt,
    caption: "The Atelier Living Group team at the Terminus 100 showroom, Buckhead.",
  },
  approach: {
    eyebrow: "Our approach",
    heading: "Not a purchase. A remarkable living environment.",
    paragraphs: [
      "Atelier Living Group is the exclusive Poggenpohl dealer for Atlanta and Georgia. We work between architecture, interiors and the rituals of home, so that a kitchen is planned as part of how you live, not as a run of cabinetry.",
      "The experience is intentionally private: fewer, better choices, exact planning, tactile materials and German production quality.",
    ].join("\n"),
  },
  steps: journey.map((s) => ({ label: s.label, title: s.title, copy: s.copy, image: s.image, alt: s.imageAlt })),
  team: {
    eyebrow: "Our Team",
    heading: "The people you will work with.",
    members: team.map((p) => ({
      name: p.name,
      title: p.title,
      email: p.email ?? "",
      photo: p.photo ? `/team/${p.photo}` : "",
      bio: p.bio.join("\n"),
    })),
  },
};

export const schema: Schema = [
  {
    type: "group",
    name: "hero",
    label: "Top of the page",
    fields: [
      { type: "text", name: "heading", label: "Main heading" },
      { type: "textarea", name: "intro", label: "Introduction" },
      { type: "text", name: "primaryLabel", label: "First button text" },
      { type: "url", name: "primaryHref", label: "First button link" },
      { type: "text", name: "phoneLabel", label: "Phone button text", help: "The phone number is added after this word. Change the number itself in Settings." },
      { type: "image", name: "photo", label: "Team group photo" },
      { type: "text", name: "photoAlt", label: "Photo description", help: "Read aloud by screen readers and shown if the picture cannot load." },
      { type: "text", name: "caption", label: "Caption under the photo" },
    ],
  },
  {
    type: "group",
    name: "approach",
    label: "Our approach",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label" },
      { type: "text", name: "heading", label: "Heading" },
      { type: "textarea", name: "paragraphs", label: "Text", help: "Start each paragraph on a new line." },
    ],
  },
  {
    type: "list",
    name: "steps",
    label: "Three steps",
    itemLabel: "step",
    titleField: "title",
    fixed: true,
    help: "The three photo columns (Inspire, Experience, Plan) below the approach text.",
    fields: [
      { type: "text", name: "label", label: "Step name" },
      { type: "text", name: "title", label: "Heading" },
      { type: "textarea", name: "copy", label: "Text" },
      { type: "image", name: "image", label: "Photo" },
      { type: "text", name: "alt", label: "Photo description" },
    ],
  },
  {
    type: "group",
    name: "team",
    label: "Our team section",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label" },
      { type: "text", name: "heading", label: "Heading" },
      {
        type: "list",
        name: "members",
        label: "Team members",
        itemLabel: "team member",
        titleField: "name",
        help: "Shown in this order. Add, remove or reorder people here.",
        fields: [
          { type: "text", name: "name", label: "Name" },
          { type: "text", name: "title", label: "Job title" },
          { type: "text", name: "email", label: "Email address", help: "Optional. Leave empty to hide the email link." },
          { type: "image", name: "photo", label: "Portrait photo", help: "Optional. Without a photo, the person’s initials are shown." },
          { type: "textarea", name: "bio", label: "Biography", help: "Start each paragraph on a new line. Optional." },
        ],
      },
    ],
  },
];
