import type { Schema } from "@/lib/cms/fields";
import { homeDefaults, homeSchema } from "@/content/cms/home";
import * as about from "@/content/cms/about";
import * as process from "@/content/cms/process";
import * as faq from "@/content/cms/faq";
import * as serviceAreas from "@/content/cms/service-areas";
import * as services from "@/content/cms/services";
import * as poggenpohl from "@/content/cms/poggenpohl";
import * as materials from "@/content/cms/materials";
import * as catalogue from "@/content/cms/catalogue";
import * as showroom from "@/content/cms/showroom";
import * as ourWork from "@/content/cms/our-work";
import * as ourWorkKitchens from "@/content/cms/our-work-kitchens";
import * as ourWorkRooms from "@/content/cms/our-work-other-rooms";
import * as contact from "@/content/cms/contact";
import * as media from "@/content/cms/media";
import * as privacy from "@/content/cms/privacy";

/** The editable text and photos of each page, keyed by page slug. Stored under "page.<slug>". */
export const pageContent: Record<string, { defaults: unknown; schema: Schema }> = {
  home: { defaults: homeDefaults, schema: homeSchema },
  about: { defaults: about.defaults, schema: about.schema },
  process: { defaults: process.defaults, schema: process.schema },
  faq: { defaults: faq.defaults, schema: faq.schema },
  "service-areas": { defaults: serviceAreas.defaults, schema: serviceAreas.schema },
  services: { defaults: services.defaults, schema: services.schema },
  poggenpohl: { defaults: poggenpohl.defaults, schema: poggenpohl.schema },
  materials: { defaults: materials.defaults, schema: materials.schema },
  catalogue: { defaults: catalogue.defaults, schema: catalogue.schema },
  showroom: { defaults: showroom.defaults, schema: showroom.schema },
  "our-work": { defaults: ourWork.defaults, schema: ourWork.schema },
  "our-work-kitchens": { defaults: ourWorkKitchens.defaults, schema: ourWorkKitchens.schema },
  "our-work-other-rooms": { defaults: ourWorkRooms.defaults, schema: ourWorkRooms.schema },
  contact: { defaults: contact.defaults, schema: contact.schema },
  media: { defaults: media.defaults, schema: media.schema },
  privacy: { defaults: privacy.defaults, schema: privacy.schema },
};
