/**
 * Showroom page: one entry per project. Photos live in
 * public/showroom/projects/<slug>/ (compressed; raw originals are kept outside
 * the repo). Edit `description` to change the text above each gallery.
 * `images` are listed in display order: the first is shown largest.
 */
export type ProjectImage = { file: string; width: number; height: number };

export type ShowroomProject = {
  slug: string;
  title: string;
  /** Optional small line above the title. Leave empty when the title already says where. */
  place: string;
  /** Optional. Leave out to show only the title and credits. */
  description?: string;
  /**
   * Optional credits, shown under the description. Add only what applies,
   * for example { role: "Architect", name: "Name or firm" }. Leave out to show nothing.
   */
  credits?: { role: string; name: string }[];
  /** Optional photographer credit for the project's photos. */
  photography?: string;
  images: ProjectImage[];
};

const img = (file: string, width: number, height: number): ProjectImage => ({
  file,
  width,
  height,
});

export const showroomProject: ShowroomProject = {
  slug: "showroom",
  title: "The Poggenpohl Showroom",
  place: "Terminus 100, Buckhead",
  description:
    "Our Buckhead showroom shows Poggenpohl kitchens at full scale, with working drawers, doors and a finish library you can hold up to the light.",
  images: [img("1.jpg", 1800, 1200), img("2.jpg", 1800, 1200), img("3.jpg", 800, 1200), img("4.jpg", 1800, 1200)],
};

export const showroomProjects: ShowroomProject[] = [
  {
    slug: "granny-white-pike",
    title: "Granny White Pike, TN",
    place: "",
    description:
      "This modern kitchen design pairs crisp architectural minimalism with warm, practical zoning: monolithic Polar White Poggenpohl cabinetry, matching white worktops, flush fully integrated appliances, a hidden walk-in pantry entry, and a sculptural 100mm thick raised wood breakfast bar to anchor the room.",
    photography: "Mellon.Studio",
    images: [img("1.jpg", 1800, 1200), img("2.jpg", 1800, 1200), img("3.jpg", 1800, 1200)],
  },
  {
    slug: "mclendon-ave",
    title: "McLendon, GA",
    place: "",
    description:
      "A family-centered kitchen for an intown Arts & Crafts home that translates traditional material honesty and sturdy proportions into a calm, soft modern aesthetic. Rather than heavy Victorian or overly rustic period detailing, the space uses clean architectural lines, quiet natural wood grain, and a multi-purpose island, the room becomes a calm anchor for cooking, family meals, homework, and an unhurried gathering place.",
    photography: "www.briangasselphoto.com",
    images: [img("1.jpg", 1800, 1200), img("3.jpg", 1800, 1266), img("2.jpg", 1419, 1800), img("4.jpg", 1216, 1800)],
  },
  {
    slug: "mt-paran-road",
    title: "Mt. Paran, GA",
    place: "",
    description:
      "The white-on-white kitchen in this mid-century modern Buckhead home strikes the perfect balance between quiet minimalism and architectural warmth. With streamlined cabinetry and thoughtfully integrated appliances create a clean, uninterrupted visual plane, allowing the kitchen to complement rather than compete with the home's original mid-century character, the design is organic, calming, and effortlessly connected to its surroundings.",
    photography: "www.briangasselphoto.com",
    images: [img("2.jpg", 1800, 1200), img("3.jpg", 1800, 1200), img("4.jpg", 1200, 1800), img("1.jpg", 638, 425)],
  },
  {
    slug: "peachtree-road",
    title: "Peachtree Road, GA",
    place: "",
    description:
      "With limited square footage, this luxury condominium required a kitchen that functioned as a highly practical workspace while serving as a subtle, sophisticated backdrop for an active social environment. Flush, recessed modern cabinetry, understated yet exquisite wood grain, and thoughtfully concealed appliances create a seamless aesthetic that balances functionality with elegance. The result is a beautifully considered space that makes this kitchen a truly special place to gather, entertain, and enjoy.",
    photography: "www.briangasselphoto.com",
    images: [img("2.jpg", 1800, 1200), img("3.jpg", 1800, 1200), img("4.jpg", 1200, 1800), img("1.jpg", 800, 532)],
  },
  {
    slug: "peachtree-road-ne",
    title: "Peachtree Road NE, GA",
    place: "",
    description:
      "This exceptional penthouse deserved a kitchen as extraordinary as its setting. By removing walls, we transformed the space into an open, light-filled culinary environment that embraces the beauty of its sky-high surroundings. Pebble-grey, high-gloss, handleless cabinetry creates a sleek, contemporary aesthetic, complemented by a generous working island that serves as the heart of the kitchen. A narrow peninsula was thoughtfully incorporated to provide a subtle, low-profile room divider while offering additional functionality as a buffet and serving area. The result is a sophisticated, seamlessly integrated space that celebrates natural light, modern elegance, and effortless entertaining.",
    photography: "www.briangasselphoto.com",
    images: [img("1.jpg", 1800, 1200), img("3.jpg", 1800, 1200), img("4.jpg", 1800, 1200), img("2.jpg", 1200, 1800)],
  },
  {
    slug: "rilman",
    title: "Rilman, GA",
    place: "",
    description:
      "A strikingly beautiful, ultra-contemporary home designed around a stunning central pool courtyard. The perfectly positioned kitchen features elegant, light walnut-toned handleless cabinetry, complemented by a sophisticated pebble-grey island with an expansive breakfast bar. A full-height wine cooler and seamlessly integrated built-in coffee machine complete this refined, luxurious space.",
    photography: "galinaphotography.com",
    images: [img("2.jpg", 1800, 1200), img("1.jpg", 1800, 1130), img("3.jpg", 1800, 1201), img("4.jpg", 1800, 1196)],
  },
  {
    slug: "riverview-road",
    title: "Riverview Road, GA",
    place: "",
    description:
      "A perfectly balanced expression of traditional architecture and transitional interior design, this elegant kitchen is anchored by rich walnut floor-to-ceiling cabinetry, beautifully contrasted with off-white base cabinets. Sleek linear aluminum hardware, substantial countertops, and matching full-height backsplashes create a cohesive and timeless aesthetic. A completely concealed elevator further enhances the seamless integration of function and design. The result is a sophisticated space that celebrates the harmonious coexistence of modern and traditional elements without compromising the integrity of either.",
    photography: "www.briangasselphoto.com",
    images: [img("1.jpg", 1800, 1200), img("2.jpg", 1800, 1200), img("4.jpg", 1800, 1200), img("3.jpg", 800, 1200), img("5.jpg", 800, 1200)],
  },
  {
    slug: "w-andrews",
    title: "W. Andrews, GA",
    place: "",
    description:
      "It takes a truly talented architect to make a powerful statement through modern architecture, and this home is a beautiful testament to that achievement. Both of our kitchens have been seamlessly woven into the architectural fabric of the home, featuring understated light wood-grain cabinetry, natural stone countertops, and thoughtfully integrated appliances. Every detail reflects a careful balance of architectural integrity, timeless simplicity, and everyday functionality, with particular consideration given to the active lifestyle and daily needs of this vibrant young family.",
    photography: "Garey Gomez | gareygomez.com",
    images: [img("1.jpg", 1800, 1350), img("5.jpg", 1800, 1287), img("2.jpg", 1800, 1200), img("3.jpg", 1284, 1800), img("4.jpg", 1440, 1800)],
  },
  {
    slug: "w-conway",
    title: "W. Conway, GA",
    place: "",
    photography: "www.briangasselphoto.com",
    images: [img("1.jpg", 1800, 1200), img("2.jpg", 1800, 1200), img("5.jpg", 1800, 1200), img("3.jpg", 1200, 1800), img("4.jpg", 1200, 1800)],
  },
  {
    slug: "chattanooga",
    title: "Chattanooga",
    place: "Tennessee",
    images: [img("1.jpg", 1800, 1200), img("3.jpg", 1800, 1200), img("4.jpg", 1800, 1200), img("2.jpg", 1200, 1800)],
  },
  {
    slug: "e-parkwood",
    title: "E Parkwood",
    place: "Atlanta",
    images: [img("1.jpg", 1800, 1200), img("2.jpg", 1800, 1200), img("3.jpg", 1800, 1200), img("4.jpg", 1200, 1800)],
  },
  {
    slug: "lake-keowee",
    title: "Lake Keowee",
    place: "South Carolina",
    images: [img("1.jpg", 1800, 1200), img("2.jpg", 1800, 1200), img("3.jpg", 1800, 1200)],
  },
  {
    slug: "north-buckhead",
    title: "North Buckhead",
    place: "Atlanta",
    images: [img("2.jpg", 1800, 1200), img("1.jpg", 1800, 1200), img("4.jpg", 1800, 1200), img("3.jpg", 1200, 1800)],
  },
  {
    slug: "park-ave",
    title: "Park Avenue",
    place: "Atlanta",
    images: [img("1.jpg", 1800, 1200), img("2.jpg", 1800, 1200)],
  },
  {
    slug: "seagrove-beach",
    title: "Seagrove Beach",
    place: "Florida",
    images: [img("1.jpg", 1800, 1200), img("2.jpg", 1800, 1200), img("3.jpg", 1800, 1200), img("4.jpg", 1800, 1200)],
  },
];
