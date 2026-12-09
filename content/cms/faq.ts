import type { Schema } from "@/lib/cms/fields";
import { faqs } from "@/content/site";

/** Text of the FAQ page. The Process page shows the first six of these questions too. */
export type FaqContent = {
  banner: {
    crumb: string;
    title: string;
    intro: string;
    tag: string;
    shots: { src: string; alt: string }[];
  };
  items: { question: string; answer: string }[];
};

export const defaults: FaqContent = {
  banner: {
    crumb: "FAQ",
    title: "Questions, answered plainly.",
    intro: "What homeowners, architects and builders ask us most about Poggenpohl, the showroom and the process.",
    tag: "Poggenpohl Atlanta",
    shots: [
      { src: "/products/taglio/taglio-09.jpg", alt: "Poggenpohl TAGLIO kitchen" },
      { src: "/products/alvolo/alvolo-11.jpg", alt: "Poggenpohl ALVOLO kitchen" },
      { src: "/products/segmento/segmento-07.jpg", alt: "Poggenpohl +SEGMENTO kitchen" },
    ],
  },
  items: faqs.map((f) => ({ question: f.question, answer: f.answer })),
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
    name: "items",
    label: "Questions and answers",
    itemLabel: "question",
    titleField: "question",
    help: "Shown in this order. The first one starts open. The Process page shows the first six. Search engines read these too.",
    fields: [
      { type: "text", name: "question", label: "Question" },
      { type: "textarea", name: "answer", label: "Answer" },
    ],
  },
];
