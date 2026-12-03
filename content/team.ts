/**
 * The "Our Team" section on /about. One entry per person.
 *
 * Headshots: put a square-ish portrait (about 800 x 1000, JPG) in
 * public/team/ and set `photo` to its file name, for example "murat-temiz.jpg".
 * Until a photo is set, a neutral placeholder with initials is shown.
 *
 * `bio` is a list of paragraphs. Leave it empty to show only the name and title.
 */
export type TeamMember = {
  slug: string;
  name: string;
  title: string;
  photo?: string;
  /** Shown as a "Send an email to ..." link. Leave out to show none. */
  email?: string;
  bio: string[];
};

/** The group photo shown above the individual profiles. */
export const teamPhoto = {
  file: "team-group.jpg",
  width: 1400,
  height: 1665,
  alt: "The Atelier Living Group team standing together in the Poggenpohl showroom",
};

export const team: TeamMember[] = [
  {
    slug: "john-coulter",
    name: "John Coulter",
    title: "Studio Manager",
    photo: "john-coulter-portrait.jpg",
    email: "john@atelierlivinggroup.com",
    bio: [
      "Born in Pennsylvania and raised during my formative years in Ireland, I was fortunate to experience a country rich in charm, warmth, and hospitality, where family and food are at the heart of everyday life. These early experiences helped shape my appreciation for the home and inspired my passion for home construction and kitchen design.",
      "Shortly after returning to the United States in 1989, while working in Manhattan, I was introduced to Poggenpohl. I was immediately captivated by the exceptional attention to detail, uncompromising quality, and timeless craftsmanship of its cabinetry, along with the brand's distinguished international reputation.",
      "Thirty-seven years later, I continue to come to work each day with genuine enthusiasm and gratitude, honored by the trust my clients place in me and the opportunity to bring their dreams and expectations to life. There is no greater reward than seeing a client's vision become a reality. I especially cherish reconnecting with clients after installation and witnessing firsthand the joy and pride they take in their new Poggenpohl kitchen.",
      "For me, it has always been about more than designing a beautiful kitchen. It is about creating a welcoming space where family and friends gather, memories are made, and life's most meaningful moments unfold.",
    ],
  },
  {
    slug: "felipe-monsalve",
    name: "Felipe Monsalve",
    title: "Partnerships Manager",
    photo: "felipe-monsalve-portrait.jpg",
    email: "felipe@atelierlivinggroup.com",
    bio: [
      "I grew up in Venezuela loving fashion and cars. I still get dressed like I’m about to walk a runway. To me, style is one of the most joyful ways to show who you are.",
      "Studying Human Development deepened my curiosity about people and how they grow; I bring that curiosity to each conversation. I love hearing what excites people and how they want a space to feel special.",
      "I love when someone lights up because they feel heard and can see their idea taking shape. My satisfaction comes from helping people bring dreams to life. That’s what makes this work personal to me.",
    ],
  },
  {
    slug: "natalia-harvey",
    name: "Natalia Harvey",
    title: "Design Manager",
    photo: "natalia-harvey-portrait.jpg",
    email: "natalia@atelierlivinggroup.com",
    bio: [
      "I was born and raised in Colombia, a place full of warmth, color, and life, where people are friendly, music is always playing, and there’s always a reason to find the good in things. Growing up surrounded by that energy gave me an appreciation for beautiful surroundings, quality, and the little details that make a space special.",
      "I’ve always loved nature and finding beauty in its colors, textures, and organic shapes. I’m constantly inspired by it and love bringing those elements into my designs.",
      "Having studied design, I’ve always enjoyed the creative process, especially getting to know clients, listening to their ideas, and helping bring their vision to life. One of the most rewarding parts of what I do is seeing everything come together and knowing the final space feels beautiful, comfortable, and truly personal to the people who will enjoy it.",
    ],
  },
  {
    slug: "murat-temiz",
    name: "Murat Temiz",
    title: "Founder & CEO",
    photo: "murat-temiz-portrait.jpg",
    email: "murat@atelierlivinggroup.com",
    bio: [
      "I grew up in Istanbul, a city where you can run out for bread and come home an hour later because someone invited you in for tea. When I think about what makes a home feel right, I think about that kind of welcome.",
      "I founded Remodel Republic in Atlanta and went on to start Atelier Living Group, where I now lead Poggenpohl Atlanta. What drew me to Poggenpohl was the care in the details, right down to how a drawer feels when you open it for the hundredth time.",
      "My favorite moment is when clients start pointing to places in the drawing. They know where they’ll sit with their morning coffee, where their kids will drop their bags, and where a friend will pull up a chair. They can already picture themselves at home.",
    ],
  },
];
