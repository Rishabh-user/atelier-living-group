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
    slug: "lake-keowee",
    title: "Lake Keowee, SC",
    place: "",
    description:
      "Lakefront living at its finest. Who wouldn’t love cooking while enjoying this spectacular lake view? This generously proportioned, understated kitchen features no fewer than three islands, creating an impressive sense of scale while maintaining a beautifully clean and uncluttered aesthetic. Tall cabinetry and large appliances are discreetly integrated into the walls, complemented by a built-in coffee maker, a full-height wine cooler and a concealed door leading to the butler’s pantry. The result is a masterful combination of substantial elements, seamlessly brought together in a sophisticated, streamlined design.",
    photography: "www.briangasselphoto.com",
    images: [img("1.jpg", 1800, 1200), img("2.jpg", 1800, 1200), img("3.jpg", 1800, 1200)],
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
    slug: "mclendon-ave",
    title: "McLendon, GA",
    place: "",
    description:
      "A family-centered kitchen for an intown Arts & Crafts home that translates traditional material honesty and sturdy proportions into a calm, soft modern aesthetic. Rather than heavy Victorian or overly rustic period detailing, the space uses clean architectural lines, quiet natural wood grain, and a multi-purpose island, the room becomes a calm anchor for cooking, family meals, homework, and an unhurried gathering place.",
    photography: "www.briangasselphoto.com",
    images: [img("1.jpg", 1800, 1200), img("3.jpg", 1800, 1266), img("2.jpg", 1419, 1800), img("4.jpg", 1216, 1800)],
  },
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
    slug: "seagrove-beach",
    title: "Seagrove Beach, FL",
    place: "",
    description:
      "We were commissioned to design a kitchen and bar for the wonderful owner of this perfectly situated modern beachfront residence along the Gulf Coast in Seagrove. The client presented us with an extensive wish list, challenging us to thoughtfully integrate cabinetry into the space without competing with the home’s masterfully executed architectural elements. Drawing from our Segmento collection, we incorporated sophisticated matte grey and black finishes, clean lines, and minimal hardware to create a seamless, understated aesthetic. An abundance of chef-caliber appliances and ultra-thin countertops completed the kitchen, balancing exceptional functionality with refined contemporary design. The adjoining bar was equally thoughtfully conceived, blending effortlessly into the home’s carefully curated architectural surroundings. Featuring a wine cooler, beverage center, illuminated open shelving, and beautifully positioned cabinetry, the space adds both functionality and visual appeal to this vibrant living environment. The result is a beautifully integrated kitchen and bar that honors the architecture, elevates everyday living, and makes entertaining effortless.",
    photography: "www.briangasselphoto.com",
    images: [img("1.jpg", 1800, 1200), img("2.jpg", 1800, 1200), img("3.jpg", 1800, 1200), img("4.jpg", 1800, 1200)],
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
    slug: "w-andrews",
    title: "W. Andrews, GA",
    place: "",
    description:
      "It takes a truly talented architect to make a powerful statement through modern architecture, and this home is a beautiful testament to that achievement. Both of our kitchens have been seamlessly woven into the architectural fabric of the home, featuring understated light wood-grain cabinetry, natural stone countertops, and thoughtfully integrated appliances. Every detail reflects a careful balance of architectural integrity, timeless simplicity, and everyday functionality, with particular consideration given to the active lifestyle and daily needs of this vibrant young family.",
    photography: "Garey Gomez | gareygomez.com",
    images: [img("1.jpg", 1800, 1350), img("5.jpg", 1800, 1287), img("2.jpg", 1800, 1200), img("3.jpg", 1284, 1800), img("4.jpg", 1440, 1800)],
  },
  {
    slug: "chattanooga",
    title: "Chattanooga, TN",
    place: "",
    description:
      "After purchasing their beautiful new 3,500-square-foot condo, my clients quickly realized that several transformations would be needed to bring their lifelong vision of a clean, modern aesthetic to life. The first major transformation began in the kitchen. We removed the brand-new, traditional dark walnut cabinetry and replaced it with sleek, soft-modern, high-gloss pebble-gray cabinetry. Along with a stunning dark oak island, beautifully framed by a solid zebrawood raised breakfast bar, completing the space with a perfect balance of warmth, sophistication, and contemporary design. It was truly an honor to help my clients bring their dream kitchen to life. Even more rewarding was the friendship we built along the way. I gained not only wonderful clients but lifelong friends in the process!",
    photography: "www.briangasselphoto.com",
    images: [img("1.jpg", 1800, 1200), img("3.jpg", 1800, 1200), img("4.jpg", 1800, 1200), img("2.jpg", 1200, 1800)],
  },
  {
    slug: "e-parkwood",
    title: "E Parkwood, GA",
    place: "",
    description:
      "A sophisticated client deserves an equally refined setting. This highly detailed kitchen was thoughtfully designed with a carefully curated selection of finishes, varied countertop thicknesses, and a premium appliance package. Countless hours were dedicated to maximizing every square inch of cabinetry, with meticulous attention to drawer configurations, custom pull-outs, and strategically placed open shelving. Every storage solution was intentionally considered to balance beauty with functionality. Perhaps the most rewarding part of completing this project was seeing the client embrace the design exactly as envisioned, utilizing each thoughtfully planned storage feature to its fullest potential.",
    photography: "www.greggwillett.com",
    images: [img("1.jpg", 1800, 1200), img("2.jpg", 1800, 1200), img("3.jpg", 1800, 1200), img("4.jpg", 1200, 1800)],
  },
  {
    slug: "north-buckhead",
    title: "North Buckhead, GA",
    place: "",
    description:
      "Known for its beautiful traditional homes and enduring architectural character, Buckhead provides the perfect backdrop for this sophisticated Poggenpohl kitchen. This project is a thoughtful expression of how contemporary European design can seamlessly complement classic architecture. A warm, transitional aesthetic brings together rich, organic wood finishes, substantial waterfall countertops, and striking, chef-inspired appliances. Sleek, modern cabinetry introduces clean architectural lines, while an integrated desk area adds an unexpected layer of functionality and everyday elegance. The art of blending modern European cabinetry with traditional surroundings lies in the thoughtful balance of materials, proportions, and details. Here, every element was carefully considered to create a kitchen that feels both fresh and timeless, refined yet inviting. The result is a beautifully tailored space that reflects the client’s wishes: warmth, sophistication, and an enduring sense of luxury.",
    photography: "www.briangasselphoto.com",
    images: [img("2.jpg", 1800, 1200), img("1.jpg", 1800, 1200), img("4.jpg", 1800, 1200), img("3.jpg", 1200, 1800)],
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
    slug: "park-ave",
    title: "Park Avenue, GA",
    place: "",
    description:
      "Downsizing to a high-rise condo in retirement comes with its own unique challenges, particularly when balancing storage, functionality, and a desire for comfortable, stylish living. This client came to us with an extensive wish list, and our goal was to transform the space into a home that would meet the client every need while embracing the beauty of its panoramic city views. Our first step was to remove walls, opening the space and allowing the breathtaking views to take center stage. From there, we developed a design that combines sophisticated finishes with thoughtful functionality. Rich, high-gloss grey cabinetry creates a sleek, contemporary aesthetic, complemented by a generous island, streamlined modern appliances, and substantial countertops. A striking five-inch-thick raised breakfast bar adds both architectural interest and an inviting place to gather. Adjacent to the kitchen, we added an integrated wet bar this elevates the entertaining experience, complete with a sink, tall wine cooler, ice maker, and semi-translucent glass cabinetry that adds a touch of understated elegance. Every detail was carefully considered to maximize storage, enhance functionality, and create a seamless flow throughout the space. The result is so much more than a beautiful kitchen. It is now the social heart of the condo: a bold yet welcoming, sophisticated, homely oasis designed for effortless living and entertaining.",
    photography: "www.briangasselphoto.com",
    images: [img("1.jpg", 1800, 1200), img("2.jpg", 1800, 1200)],
  },
  {
    slug: "w-conway",
    title: "W. Conway, GA",
    place: "",
    description:
      "This transitional family home called for a kitchen that would complement both its architecture and natural surroundings. We achieved this through bold proportions across the cabinetry, countertops and appliances, creating a confident yet timeless aesthetic. Durability was equally important, with finishes carefully selected to withstand the everyday demands of a busy family home, including young children and family dogs. Open shelving and generous worksurfaces were also high on the client’s wish list, ensuring the space was as functional as it was beautiful. By thoughtfully balancing these priorities, we created a cohesive kitchen that combines timeless design, considered detailing and an abundance of practicality.",
    photography: "www.briangasselphoto.com",
    images: [img("1.jpg", 1800, 1200), img("2.jpg", 1800, 1200), img("5.jpg", 1800, 1200), img("3.jpg", 1200, 1800), img("4.jpg", 1200, 1800)],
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
    slug: "peachtree-road-ne",
    title: "Peachtree Road NE, GA",
    place: "",
    description:
      "This exceptional penthouse deserved a kitchen as extraordinary as its setting. By removing walls, we transformed the space into an open, light-filled culinary environment that embraces the beauty of its sky-high surroundings. Pebble-grey, high-gloss, handleless cabinetry creates a sleek, contemporary aesthetic, complemented by a generous working island that serves as the heart of the kitchen. A narrow peninsula was thoughtfully incorporated to provide a subtle, low-profile room divider while offering additional functionality as a buffet and serving area. The result is a sophisticated, seamlessly integrated space that celebrates natural light, modern elegance, and effortless entertaining.",
    photography: "www.briangasselphoto.com",
    images: [img("1.jpg", 1800, 1200), img("3.jpg", 1800, 1200), img("4.jpg", 1800, 1200), img("2.jpg", 1200, 1800)],
  },
];
