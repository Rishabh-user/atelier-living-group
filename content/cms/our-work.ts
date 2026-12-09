import type { Schema } from "@/lib/cms/fields";
import { showroomProject, showroomProjects, type ShowroomProject } from "@/content/showroom-projects";

/** One photo in a project gallery. Width and height are only known for the original photos. */
export type WorkPhoto = { image: string; alt: string; width?: number; height?: number };

export type WorkProject = {
  /** Used for the link to this project on the page, for example /our-work#rilman. */
  slug: string;
  title: string;
  place: string;
  description: string;
  photography: string;
  credits: { role: string; name: string }[];
  photos: WorkPhoto[];
};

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
  projects: WorkProject[];
};

/** Turns a built-in project into editable content, keeping the original photo paths and alt text. */
function toProject(p: ShowroomProject): WorkProject {
  return {
    slug: p.slug,
    title: p.title,
    place: p.place,
    description: p.description ?? "",
    photography: p.photography ?? "",
    credits: (p.credits ?? []).map((c) => ({ role: c.role, name: c.name })),
    photos: p.images.map((img, i) => ({
      image: `/showroom/projects/${p.slug}/${img.file}`,
      alt: `${p.title}: Poggenpohl kitchen, ${i === 0 ? "main view" : `view ${i + 1}`}`,
      width: img.width,
      height: img.height,
    })),
  };
}

export const defaults: OurWorkContent = {
  banner: {
    title: "Portfolio",
    intro: "A selection of recent Poggenpohl kitchens, each with a short note on the space and the way it was planned.",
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
  projects: [showroomProject, ...showroomProjects].map(toProject),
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
  {
    type: "list",
    name: "projects",
    label: "Projects",
    itemLabel: "project",
    titleField: "title",
    help: "Each project shows a title, a short note, credits and a gallery. The first photo of each gallery is shown largest.",
    fields: [
      { type: "text", name: "title", label: "Project title" },
      { type: "text", name: "place", label: "Place", help: "Optional small line above the title. Leave empty when the title already says where." },
      { type: "textarea", name: "description", label: "Description", help: "Optional. A short note on the space and how it was planned." },
      { type: "text", name: "photography", label: "Photography credit", help: "Optional. Separate several names with a | and web addresses become links." },
      {
        type: "list",
        name: "credits",
        label: "Other credits",
        itemLabel: "credit",
        titleField: "name",
        help: "Optional, for example Architect or Interior designer.",
        fields: [
          { type: "text", name: "role", label: "Role" },
          { type: "text", name: "name", label: "Name or firm" },
        ],
      },
      {
        type: "list",
        name: "photos",
        label: "Gallery photos",
        itemLabel: "photo",
        titleField: "alt",
        help: "In display order. The first photo is shown largest.",
        fields: [
          { type: "image", name: "image", label: "Photo" },
          { type: "text", name: "alt", label: "Photo description", help: "Describes the photo for search engines and screen readers." },
        ],
      },
      { type: "text", name: "slug", label: "Page anchor", help: "Short lowercase word used in the link to this project (for example rilman). Leave as is unless you add a new project." },
    ],
  },
];
