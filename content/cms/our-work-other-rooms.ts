import type { Schema } from "@/lib/cms/fields";

export type RoomPhoto = { image: string; alt: string; width?: number; height?: number };
export type RoomSection = { title: string; intro: string; photos: RoomPhoto[] };

/** Our Work > Other Rooms: Poggenpohl cabinetry used outside the kitchen, grouped by kind of room. */
export type OurWorkRoomsContent = {
  banner: {
    title: string;
    intro: string;
    tag: string;
    shots: { src: string; alt: string }[];
    primaryLabel: string;
    primaryHref: string;
    callLabel: string;
  };
  sections: RoomSection[];
  note: string;
};

export const defaults: OurWorkRoomsContent = {
  banner: {
    title: "Other Rooms",
    intro:
      "Poggenpohl cabinetry is not only for the kitchen. These are bathrooms, bars and wine rooms, built-ins, pantries and offices we have planned for clients, in the same finishes and the same detailing.",
    tag: "Atlanta + the Southeast",
    shots: [
      { src: "/showroom/other-rooms/bathrooms-02.jpg", alt: "A freestanding bath beside a floating white vanity under tall windows" },
      { src: "/showroom/other-rooms/bars-01.jpg", alt: "A wine room with a stone-top bar and a red wall" },
      { src: "/showroom/other-rooms/bathrooms-04.jpg", alt: "A floating white vanity with a marble top next to a glass shower" },
    ],
    primaryLabel: "Visit the showroom",
    primaryHref: "/showroom",
    callLabel: "Call",
  },
  sections: [
    {
      title: "Bathrooms and vanities",
      intro: "Floating vanities and bathroom storage, planned to the millimetre around the room.",
      photos: [
        { image: "/showroom/other-rooms/bathrooms-01.jpg", alt: "Floating white double vanity with two vessel basins", width: 2000, height: 1333 },
        { image: "/showroom/other-rooms/bathrooms-02.jpg", alt: "Freestanding bath beside a floating white vanity under tall windows", width: 1280, height: 853 },
        { image: "/showroom/other-rooms/bathrooms-03.jpg", alt: "White double vanity with a marble top beside a mosaic-tiled shower", width: 1280, height: 853 },
        { image: "/showroom/other-rooms/bathrooms-04.jpg", alt: "Floating white vanity with a marble top next to a glass shower", width: 1280, height: 853 },
        { image: "/showroom/other-rooms/bathrooms-05.jpg", alt: "Dark double vanity with a concrete-look top under a mirrored wall", width: 1333, height: 2000 },
        { image: "/showroom/other-rooms/bathrooms-06.jpg", alt: "Black floating vanity under a window in a patterned-tile bathroom", width: 1333, height: 2000 },
        { image: "/showroom/other-rooms/bathrooms-07.jpg", alt: "Black floating vanity against a slim blue tile feature wall", width: 1333, height: 2000 },
        { image: "/showroom/other-rooms/bathrooms-08.jpg", alt: "Taupe floating vanity beside a freestanding bath and a glass shower", width: 2000, height: 1336 },
        { image: "/showroom/other-rooms/bathrooms-09.jpg", alt: "Long wall-hung vanity under a wide mirror with a freestanding bath", width: 2000, height: 1336 },
        { image: "/showroom/other-rooms/bathrooms-10.jpg", alt: "Freestanding bath and floating vanity in a warm stone-tiled bathroom", width: 2000, height: 1336 },
        { image: "/showroom/other-rooms/bathrooms-11.jpg", alt: "Walk-in shower and a long floating vanity in a primary bathroom", width: 2000, height: 1336 },
        { image: "/showroom/other-rooms/bathrooms-12.jpg", alt: "Freestanding tub between two long white vanities", width: 1024, height: 683 },
        { image: "/showroom/other-rooms/bathrooms-13.jpg", alt: "Wall-hung vanity with a vessel basin under a long mirror", width: 1008, height: 756 },
        { image: "/showroom/other-rooms/bathrooms-14.jpg", alt: "White floating vanity against a red mosaic-tiled wall", width: 1246, height: 1900 },
        { image: "/showroom/other-rooms/bathrooms-15.jpg", alt: "Floating white vanity with a vessel basin", width: 2000, height: 1494 },
        { image: "/showroom/other-rooms/bathrooms-16.jpg", alt: "Light oak vanity under a patterned wall with wall lights", width: 918, height: 1632 },
        { image: "/showroom/other-rooms/bathrooms-17.jpg", alt: "White vanity in a bathroom with green diamond-pattern wallpaper", width: 918, height: 1632 },
        { image: "/showroom/other-rooms/bathrooms-18.jpg", alt: "Black floating vanity with a black stone top and a brass tap", width: 388, height: 553 },
        { image: "/showroom/other-rooms/bathrooms-19.jpg", alt: "Light oak floating vanity with a white top", width: 424, height: 574 },
        { image: "/showroom/other-rooms/bathrooms-20.jpg", alt: "Light wood floating vanity beside a window", width: 406, height: 591 },
      ],
    },
    {
      title: "Bars and wine rooms",
      intro: "Wine storage, wet bars and entertaining spaces built in to the rest of the home.",
      photos: [
        { image: "/showroom/other-rooms/bars-01.jpg", alt: "Wine room with a stone-top bar, wall-mounted wine rack and a red wall", width: 1500, height: 2000 },
        { image: "/showroom/other-rooms/bars-02.jpg", alt: "Glass-fronted wine room with grey cabinetry and a red wall", width: 2000, height: 1500 },
        { image: "/showroom/other-rooms/bars-03.jpg", alt: "Wine room bar with a sink and a wall-mounted wine rack", width: 1500, height: 2000 },
        { image: "/showroom/other-rooms/bars-04.jpg", alt: "Black bar with a wine fridge, open shelving and a blue-lit niche", width: 2000, height: 1446 },
        { image: "/showroom/other-rooms/bars-05.jpg", alt: "Built-in media wall beside a bar with wine storage", width: 1024, height: 683 },
        { image: "/showroom/other-rooms/bars-06.jpg", alt: "Wet bar with lit open shelving and a wine cooler", width: 2000, height: 1333 },
        { image: "/showroom/other-rooms/bars-07.jpg", alt: "Compact bar with a wine cooler and a frosted glass wall cabinet", width: 1333, height: 2000 },
        { image: "/showroom/other-rooms/bars-08.jpg", alt: "White credenza with a wine cooler and a glass wall cabinet", width: 2000, height: 1555 },
        { image: "/showroom/other-rooms/bars-09.jpg", alt: "Kitchenette with frosted-glass wall cabinets and a window seat", width: 1333, height: 2000 },
      ],
    },
    {
      title: "Living spaces and built-ins",
      intro: "Media walls, banquettes and joinery that give the rest of the house the same finish as the kitchen.",
      photos: [
        { image: "/showroom/other-rooms/living-01.jpg", alt: "Living room with built-in media cabinetry beside a fireplace", width: 1024, height: 683 },
        { image: "/showroom/other-rooms/living-02.jpg", alt: "Floating media unit with a lit shelf and a timber wall panel", width: 2000, height: 1333 },
        { image: "/showroom/other-rooms/living-03.jpg", alt: "Floating media unit under a TV with open shelves above", width: 2000, height: 1333 },
        { image: "/showroom/other-rooms/living-04.jpg", alt: "Hallway credenza with lit glass-fronted wall cabinets", width: 1333, height: 2000 },
        { image: "/showroom/other-rooms/living-05.jpg", alt: "Built-in cabinetry with a shelf niche and a tall grey cabinet", width: 1785, height: 1489 },
        { image: "/showroom/other-rooms/living-06.jpg", alt: "Red leather banquette over wood-grain storage drawers", width: 640, height: 640 },
        { image: "/showroom/other-rooms/living-07.jpg", alt: "Upholstered banquette with storage beneath", width: 1600, height: 777 },
        { image: "/showroom/other-rooms/living-08.jpg", alt: "Floor-to-ceiling sliding doors in a pale wood finish", width: 548, height: 958 },
      ],
    },
    {
      title: "Pantries and storage",
      intro: "Walk-in pantries and butler's pantries, planned around what is actually stored.",
      photos: [
        { image: "/showroom/other-rooms/pantries-01.jpg", alt: "Walk-in pantry with open shelving on both sides", width: 800, height: 1200 },
        { image: "/showroom/other-rooms/pantries-02.jpg", alt: "Butler's pantry with a lit shelf and a stone worktop", width: 1800, height: 1200 },
        { image: "/showroom/other-rooms/pantries-03.jpg", alt: "Pantry worktop with open shelving above", width: 1800, height: 1200 },
      ],
    },
    {
      title: "Offices and clinics",
      intro: "The same cabinetry applied to working spaces: meeting rooms, offices and treatment rooms.",
      photos: [
        { image: "/showroom/other-rooms/offices-01.jpg", alt: "Boardroom with a long table and built-in cabinetry", width: 2000, height: 1143 },
        { image: "/showroom/other-rooms/offices-02.jpg", alt: "Meeting room with a long timber table and a glass wall", width: 2000, height: 1429 },
        { image: "/showroom/other-rooms/offices-03.jpg", alt: "Treatment room with frosted glass wall cabinets and a worktop", width: 1500, height: 2000 },
        { image: "/showroom/other-rooms/offices-04.jpg", alt: "Pull-out drawer with organised trays in a clinic worktop", width: 480, height: 640 },
        { image: "/showroom/other-rooms/offices-05.jpg", alt: "Clinic workstation with a frosted glass wall cabinet", width: 480, height: 640 },
        { image: "/showroom/other-rooms/offices-06.jpg", alt: "Handwash station with a white cabinet and a worktop", width: 480, height: 640 },
        { image: "/showroom/other-rooms/offices-07.jpg", alt: "Wide drawers with divided trays in a clinic cabinet", width: 640, height: 482 },
      ],
    },
  ],
  note: "Some of these photographs were taken by the owners or on site rather than by a professional photographer.",
};

const photoFields: Schema = [
  { type: "image", name: "image", label: "Photo" },
  { type: "text", name: "alt", label: "Photo description", help: "Describes the photo for search engines and screen readers." },
];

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
        fields: photoFields.map((f) => (f.name === "image" ? { ...f, name: "src" } : f)),
      },
      { type: "text", name: "primaryLabel", label: "First button text" },
      { type: "text", name: "primaryHref", label: "First button link", help: "A page address such as /showroom." },
      { type: "text", name: "callLabel", label: "Call button text", help: "The phone number from Site settings is added after this word." },
    ],
  },
  {
    type: "list",
    name: "sections",
    label: "Groups of rooms",
    itemLabel: "group",
    titleField: "title",
    help: "Each group has a heading, a short line and a gallery. Use the arrows to reorder groups and photos.",
    fields: [
      { type: "text", name: "title", label: "Group heading" },
      { type: "textarea", name: "intro", label: "Short line under the heading" },
      { type: "list", name: "photos", label: "Photos", itemLabel: "photo", titleField: "alt", help: "In display order.", fields: photoFields },
    ],
  },
  { type: "text", name: "note", label: "Note under the galleries", help: "Optional. Leave empty to hide it." },
];
