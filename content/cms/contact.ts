import type { Schema } from "@/lib/cms/fields";

export type ContactContent = {
  banner: {
    crumb: string;
    title: string;
    intro: string;
    tag: string;
    primaryButton: string;
    callLabel: string;
    shots: { src: string; alt: string }[];
  };
  form: {
    eyebrow: string;
    heading: string;
    lede: string;
    promises: { text: string }[];
    image: string;
    alt: string;
  };
  card: {
    eyebrow: string;
    entranceImage: string;
    entranceAlt: string;
    entranceTitle: string;
    entranceText: string;
    directionsLabel: string;
    areasHeading: string;
  };
  next: { ariaLabel: string; eyebrow: string; heading: string; steps: { number: string; title: string; copy: string }[] };
};

export const defaults: ContactContent = {
  banner: {
    crumb: "Contact",
    title: "Start the conversation.",
    intro:
      "Tell us about the residence and what you are planning. We reply within one business day, and the first conversation carries no obligation.",
    tag: "Terminus 100 Showroom — Buckhead, Atlanta",
    primaryButton: "Send an enquiry",
    callLabel: "Call",
    shots: [
      { src: "/contact/banner-1.jpg", alt: "A woman chopping vegetables at a bright Poggenpohl kitchen island" },
      { src: "/products/segmento/segmento-07.jpg", alt: "Poggenpohl +SEGMENTO island in pale stone with a curved seating recess" },
      { src: "/products/taglio/taglio-09.jpg", alt: "Poggenpohl TAGLIO kitchen with faceted fronts" },
    ],
  },
  form: {
    eyebrow: "Private consultation",
    heading: "Request a private consultation",
    lede: "The more you can tell us about the space, the timeline and the architecture, the more useful our first reply will be.",
    promises: [
      { text: "We reply within one business day" },
      { text: "No obligation in the first conversation" },
      { text: "Handled privately, by the person who will run the project" },
    ],
    image: "/showroom/system-in-the-room.jpg",
    alt: "A Poggenpohl showroom installation of black cabinet volumes arranged in a white room",
  },
  card: {
    eyebrow: "Prefer to talk?",
    entranceImage: "/showroom/entrance-door.jpg",
    entranceAlt: "The glass entrance doors to the Poggenpohl showroom, Unit 125",
    entranceTitle: "Look for this door",
    entranceText: "Our entrance at Unit 125, Terminus 100.",
    directionsLabel: "Get directions",
    areasHeading: "Areas served",
  },
  next: {
    ariaLabel: "What happens next",
    eyebrow: "After you send",
    heading: "What happens next.",
    steps: [
      { number: "01", title: "We read it properly.", copy: "Your message goes to the person who will actually handle the project, not a shared inbox queue." },
      { number: "02", title: "We reply within one business day.", copy: "Usually with a question or two about the residence, the architecture and your timeline." },
      { number: "03", title: "We book the showroom.", copy: "A private, unhurried session in Buckhead with the displays and finish library set up for your project." },
    ],
  },
};

export const schema: Schema = [
  {
    type: "group", name: "banner", label: "Top of the page",
    help: "The picture band, heading and buttons at the very top. The phone number on the call button comes from Settings.",
    fields: [
      { type: "text", name: "crumb", label: "Breadcrumb label", help: "Small page name shown in the trail above the heading." },
      { type: "text", name: "title", label: "Main heading" },
      { type: "textarea", name: "intro", label: "Introduction paragraph" },
      { type: "text", name: "tag", label: "Location tag over the pictures" },
      { type: "text", name: "primaryButton", label: "Enquiry button label", help: "Jumps down to the enquiry form." },
      { type: "text", name: "callLabel", label: "Call button prefix", help: "Shown before the phone number, for example Call." },
      {
        type: "list", name: "shots", label: "Banner pictures", itemLabel: "picture", titleField: "alt", fixed: true,
        help: "Three pictures side by side. Wide or square photos work best.",
        fields: [
          { type: "image", name: "src", label: "Picture" },
          { type: "text", name: "alt", label: "Picture description", help: "Describes the picture for screen readers and search engines." },
        ],
      },
    ],
  },
  {
    type: "group", name: "form", label: "Enquiry form section",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label above heading" },
      { type: "text", name: "heading", label: "Heading" },
      { type: "textarea", name: "lede", label: "Paragraph under the heading" },
      {
        type: "list", name: "promises", label: "Tick-list promises", itemLabel: "promise", titleField: "text",
        fields: [{ type: "text", name: "text", label: "Promise" }],
      },
      { type: "image", name: "image", label: "Showroom picture beside the form" },
      { type: "text", name: "alt", label: "Picture description" },
    ],
  },
  {
    type: "group", name: "card", label: "Details card",
    help: "The card beside the form. Phone, address and opening hours come from Settings.",
    fields: [
      { type: "text", name: "eyebrow", label: "Small label above the phone number" },
      { type: "image", name: "entranceImage", label: "Entrance door picture" },
      { type: "text", name: "entranceAlt", label: "Entrance picture description" },
      { type: "text", name: "entranceTitle", label: "Entrance caption (bold)" },
      { type: "text", name: "entranceText", label: "Entrance caption text" },
      { type: "text", name: "directionsLabel", label: "Directions button label" },
      { type: "text", name: "areasHeading", label: "Areas served heading" },
    ],
  },
  {
    type: "group", name: "next", label: "What happens next",
    fields: [
      { type: "text", name: "ariaLabel", label: "Section name for screen readers" },
      { type: "text", name: "eyebrow", label: "Small label above heading" },
      { type: "text", name: "heading", label: "Heading" },
      {
        type: "list", name: "steps", label: "Steps", itemLabel: "step", titleField: "title",
        fields: [
          { type: "text", name: "number", label: "Step number", help: "For example 01" },
          { type: "text", name: "title", label: "Step title" },
          { type: "textarea", name: "copy", label: "Step description" },
        ],
      },
    ],
  },
];
