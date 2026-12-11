import { displayWord } from "@/content/showroom-displays";
import { images } from "@/content/site";

/**
 * Every public page the admin can manage. `seo` holds the search and
 * social-sharing text each page ships with; the admin edits copy of it.
 * `content` is true when the page's own text and photos are editable too.
 */
export type PageSeo = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type PageEntry = {
  slug: string;
  label: string;
  path: string;
  content: boolean;
  seo: PageSeo;
};

const OG = "/og.png";
const OG_ALT = "Poggenpohl Atlanta: luxury German kitchens in Buckhead, by Atelier Living Group";

export const pages: PageEntry[] = [
  {
    slug: "home",
    label: "Homepage",
    path: "/",
    content: true,
    seo: {
      title: "Poggenpohl Atlanta | Luxury German Kitchens in Buckhead",
      description:
        "Discover bespoke German kitchens at Poggenpohl Atlanta. Visit our Buckhead showroom to explore cabinetry, finishes, and layouts tailored to the way you live.",
      image: OG,
      imageAlt: OG_ALT,
    },
  },
  {
    slug: "about",
    label: "About us",
    path: "/about",
    content: true,
    seo: {
      title: "About Us | Poggenpohl Atlanta",
      description:
        "The Atlanta design team behind the Poggenpohl showroom in Buckhead: personalized design, service and expertise for luxury German kitchens.",
      image: OG,
      imageAlt: OG_ALT,
    },
  },
  {
    slug: "services",
    label: "Kitchens (Services)",
    path: "/services",
    content: true,
    seo: {
      title: "Luxury Kitchen Services in Atlanta",
      description:
        "Custom cabinetry, German-made Poggenpohl cabinets, kitchen remodeling, luxury kitchens and appliance planning for Atlanta and Georgia.",
      image: "/services/banner-1.jpg",
      imageAlt: "Poggenpohl kitchen with a long dark island seen through floor-to-ceiling glass",
    },
  },
  {
    slug: "poggenpohl",
    label: "Poggenpohl",
    path: "/poggenpohl",
    content: true,
    seo: {
      title: "Poggenpohl Dealer for Atlanta & Georgia",
      description:
        "The exclusive Poggenpohl dealer for Atlanta and Georgia. Explore TAGLIO, ALVOLO, Solitaire, +MODO, +SEGMENTO and +VENOVO.",
      image: images.poggenpohlB,
      imageAlt: "Poggenpohl German kitchen with architectural cabinetry",
    },
  },
  {
    slug: "showroom",
    label: "Showroom",
    path: "/showroom",
    content: true,
    seo: {
      title: "Poggenpohl Buckhead Showroom | Terminus 100 Atlanta",
      description: `Visit the Poggenpohl showroom at Terminus 100, Buckhead: ${displayWord} kitchen displays, a full finish library and private consultations.`,
      image: "/showroom/banner-1.jpg",
      imageAlt: "Poggenpohl island and stools in a loft kitchen with tall steel-framed windows",
    },
  },
  {
    slug: "our-work",
    label: "Our Work",
    path: "/our-work",
    content: true,
    seo: {
      title: "Our Work | Poggenpohl in Atlanta",
      description:
        "Poggenpohl kitchens and other rooms from Atelier Living Group in Atlanta and beyond: photography and a short note on each project.",
      image: "/showroom/projects/rilman/2.jpg",
      imageAlt: "A contemporary courtyard house with a pool and a walnut-toned Poggenpohl kitchen",
    },
  },
  {
    slug: "our-work-kitchens",
    label: "Our Work: Kitchens",
    path: "/our-work/kitchens",
    content: true,
    seo: {
      title: "Kitchens | Our Work | Poggenpohl Atlanta",
      description:
        "Recent Poggenpohl kitchens from Atelier Living Group in Atlanta and beyond: photography and a short note on each project.",
      image: "/showroom/projects/rilman/2.jpg",
      imageAlt: "A contemporary courtyard house with a pool and a walnut-toned Poggenpohl kitchen",
    },
  },
  {
    slug: "our-work-other-rooms",
    label: "Our Work: Other Rooms",
    path: "/our-work/other-rooms",
    content: true,
    seo: {
      title: "Other Rooms | Our Work | Poggenpohl Atlanta",
      description:
        "Poggenpohl cabinetry beyond the kitchen: bathrooms, bars and wine rooms, built-ins, pantries and offices from Atelier Living Group in Atlanta.",
      image: "/showroom/other-rooms/bathrooms-02.jpg",
      imageAlt: "A freestanding bath beside a floating white vanity under tall windows",
    },
  },
  {
    slug: "materials",
    label: "Colours & Materials",
    path: "/materials",
    content: true,
    seo: {
      title: "Colours & Materiality | Poggenpohl Atlanta",
      description:
        "Worktops, fronts and wood for Poggenpohl kitchens. See the finishes in real light at the Atelier Living Group showroom in Buckhead, Atlanta.",
      image: "/materials/materials-hero.jpg",
      imageAlt: "A lit shelf of Poggenpohl material samples above a stone floor",
    },
  },
  {
    slug: "media",
    label: "Media",
    path: "/media",
    content: true,
    seo: {
      title: "Media | Poggenpohl Atlanta",
      description:
        "Spaces designed with Atelier Living Group, and Poggenpohl kitchen photography from the six collections and reference projects around the world.",
      image: "/products/taglio/taglio-09.jpg",
      imageAlt: "Poggenpohl TAGLIO kitchen with faceted fronts",
    },
  },
  {
    slug: "catalogue",
    label: "Catalogue",
    path: "/catalogue",
    content: true,
    seo: {
      title: "Poggenpohl Catalogue | Download or Read Online",
      description:
        "Read the Poggenpohl Kitchen Architecture catalogue online as a 3D book, or download it as a PDF. Presented by Atelier Living Group in Atlanta.",
      image: "/products/segmento/segmento-p02.jpg",
      imageAlt: "A Poggenpohl kitchen island in a concrete house",
    },
  },
  {
    slug: "process",
    label: "Our process",
    path: "/process",
    content: true,
    seo: {
      title: "Our Design-Build Process",
      description:
        "Inspire, Experience, Plan: how Atelier Living Group takes a luxury kitchen from first conversation to specification, coordination and installation.",
      image: OG,
      imageAlt: OG_ALT,
    },
  },
  {
    slug: "contact",
    label: "Contact",
    path: "/contact",
    content: true,
    seo: {
      title: "Contact & Private Consultation",
      description:
        "Book a private consultation at the Poggenpohl showroom in Buckhead, Atlanta: luxury kitchen design-build, German cabinetry and appliance planning.",
      image: OG,
      imageAlt: OG_ALT,
    },
  },
  {
    slug: "faq",
    label: "FAQ",
    path: "/faq",
    content: true,
    seo: {
      title: "Poggenpohl FAQ | Atlanta",
      description:
        "Answers about Poggenpohl in Atlanta: the showroom, custom German cabinetry, appliance planning, remodeling and the areas we serve.",
      image: OG,
      imageAlt: OG_ALT,
    },
  },
  {
    slug: "service-areas",
    label: "Service areas",
    path: "/service-areas",
    content: true,
    seo: {
      title: "Luxury Kitchen Design Atlanta, Buckhead & Alpharetta",
      description:
        "Luxury German kitchens across Atlanta, Buckhead, Midtown, Sandy Springs, Alpharetta, Marietta, Lake Oconee and selected residences across Georgia.",
      image: OG,
      imageAlt: OG_ALT,
    },
  },
  {
    slug: "blog",
    label: "Blog",
    path: "/blog",
    content: false,
    seo: {
      title: "Kitchen Design Blog | Poggenpohl Atlanta",
      description:
        "Ideas on luxury kitchen design, materials, planning and living well, from the Atelier Living Group team in Atlanta.",
      image: OG,
      imageAlt: OG_ALT,
    },
  },
  {
    slug: "privacy",
    label: "Privacy policy",
    path: "/privacy",
    content: true,
    seo: {
      title: "Privacy Policy",
      description: "How Atelier Living Group collects, uses and protects the information you share with us.",
      image: OG,
      imageAlt: OG_ALT,
    },
  },
];

export const pageBySlug = (slug: string) => pages.find((p) => p.slug === slug);
