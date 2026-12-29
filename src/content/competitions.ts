export type Photo = { src: string; alt: string; portrait?: boolean };

export type Competition = {
  /** Web address: /competitions/<slug> */
  slug: string;
  /** Short label, e.g. "India 2025" */
  label: string;
  /** Headline of the story */
  title: string;
  /** Where and when, e.g. "New Delhi, India · January 2025" */
  when: string;
  /** The award or result */
  result?: string;
  /** Shown instead of a result for trips that weren't competitions, e.g. "Educational tour" */
  tag?: string;
  /** One or two sentences for the card on the Competitions page */
  summary: string;
  /** The full story, one paragraph per item. An item starting with "## " is a subheading. */
  story: string[];
  cover: Photo;
  /** Which part of the cover to keep in view on the wide banner, e.g. "center 25%" (default "center 30%") */
  coverPosition?: string;
  gallery: Photo[];
  /** Optional: show the gallery in titled groups (e.g. one per place visited) instead of one grid */
  gallerySections?: { title: string; photos: Photo[] }[];
  /** Optional video clip (.mp4) with a still image shown before it plays */
  video?: { src: string; poster: string; caption: string; portrait?: boolean };
};

const india = (n: number, alt: string, portrait = false): Photo => ({
  src: `/images/competitions/india-2025/${String(n).padStart(2, "0")}.webp`,
  alt,
  portrait,
});

const india26 = (n: number, alt: string, portrait = false): Photo => ({
  src: `/images/competitions/india-2026/${String(n).padStart(2, "0")}.webp`,
  alt,
  portrait,
});

const singapore = (n: number, alt: string, portrait = true): Photo => ({
  src: `/images/competitions/singapore-2026/${String(n).padStart(2, "0")}.webp`,
  alt,
  portrait,
});

const sgScience = [
  singapore(6, "Students at the entrance to Science Centre Singapore"),
  singapore(11, "Students at the make-your-own submarine activity"),
  singapore(12, "A Science Centre educator showing students how a submarine dives and surfaces"),
  singapore(10, "Students working on a hands-on science activity"),
  singapore(9, "Students listening to a Science Centre educator"),
  singapore(5, "A robot guide at Science Centre Singapore"),
  singapore(8, "Students with a humanoid robot at the Science Centre"),
  singapore(7, "A mentor with a humanoid robot at the Science Centre"),
  singapore(3, "A student at an outdoor science exhibit"),
  singapore(16, "Students together inside the Science Centre"),
  singapore(13, "A student at an exhibit made of brooms and mops"),
  singapore(14, "A student at an exhibit made of brooms and mops"),
  singapore(15, "A student at an exhibit made of brooms and mops"),
  singapore(17, "Students and a mentor outside the Science Centre"),
  singapore(4, "Students looking at a garden display"),
  singapore(2, "Students on the tour in Singapore"),
  singapore(1, "Students on a street in Singapore"),
];

const sgSutd = [
  singapore(19, "Students with university staff and a mentor in the SUTD robotics lab"),
  singapore(20, "Students learning about robots in the SUTD lab"),
  singapore(23, "A VEX robot being driven in the SUTD lab"),
  singapore(18, "A robotics competition field in the SUTD lab", false),
  singapore(21, "Students in a workspace at SUTD"),
  singapore(22, "Students at the SUTD sign"),
];

const malaysia = (n: number, alt: string, portrait = false): Photo => ({
  src: `/images/competitions/malaysia-2026/${String(n).padStart(2, "0")}.webp`,
  alt,
  portrait,
});

const dubai = (n: number, alt: string, portrait = false): Photo => ({
  src: `/images/competitions/dubai-2026/${String(n).padStart(2, "0")}.webp`,
  alt,
  portrait,
});

const zimbabwe = (n: number, alt: string, portrait = false): Photo => ({
  src: `/images/competitions/zimbabwe-2025/${String(n).padStart(2, "0")}.webp`,
  alt,
  portrait,
});

/**
 * International competitions, newest first. To add one: put its photos (web-sized .webp) in
 * /public/images/competitions/<slug>/ and add an entry here. It gets a card on /competitions and its own page.
 */
export const competitions: Competition[] = [
  {
    slug: "singapore-2026",
    label: "Singapore 2026",
    title: "Science and Robotics in Action: Our Singapore Educational Tour",
    when: "Singapore · June 2026 · After the Avishkaar competition in Malaysia",
    tag: "Educational tour",
    summary:
      "After the competition in Malaysia, students from Unique Child International School explored Science Centre Singapore and the Singapore University of Technology and Design (SUTD).",
    story: [
      "Following the June 2026 Avishkaar robotics competition in Malaysia, students from Unique Child International School continued their learning journey in Singapore. The educational tour, organised by Appipa Solutions, now Bonwire Tech Lab, took them to Science Centre Singapore and the Singapore University of Technology and Design (SUTD).",
      "## Exploring science at Science Centre Singapore",
      "The students learnt how submarines dive, stay underwater and return to the surface. It was a practical way to understand buoyancy, water pressure and how ballast tanks help control a submarine’s depth.",
      "The visit opened up other questions for the students to explore. How does light change direction? How do forces affect the way objects move? How can electricity power a machine? These ideas helped connect the science they learn in class to things they can observe, test and build.",
      "## Seeing engineering in action at SUTD",
      "At SUTD, the students interacted with VEX Robotics kits, experienced 3D printing and explored real-world applications of robotics. Working with the kits gave them a chance to see how mechanical parts and code work together. Seeing 3D printing in action showed them how a digital design can become a physical part they can hold, test and improve.",
      "The university visit also helped them see where the skills they practise in robotics sessions can lead, from designing a prototype to developing machines that solve everyday problems. It was a fitting next step after the competition and a chance for our learners to come home with new ideas for what they might build next.",
    ],
    cover: singapore(6, "Students at the entrance to Science Centre Singapore"),
    coverPosition: "center 40%",
    gallery: [...sgScience, ...sgSutd],
    gallerySections: [
      { title: "Science Centre Singapore", photos: sgScience },
      { title: "Singapore University of Technology and Design (SUTD)", photos: sgSutd },
    ],
  },
  {
    slug: "malaysia-2026",
    label: "Malaysia 2026",
    title: "Appipa Solutions, Now Bonwire Tech Lab, Earns Best from Africa in Malaysia",
    when: "Avishkaar International Robotics Competition (IRC) · Malaysia · 13 June 2026",
    result: "Best from Africa",
    summary:
      "Students from Unique Child International School represented Ghana at the Avishkaar International Robotics Competition in Malaysia and earned the Best from Africa award.",
    story: [
      "On 13 June 2026, students from Unique Child International School represented Ghana at the Avishkaar International Robotics Competition (IRC) in Malaysia and earned the Best from Africa award. The team competed as Appipa Solutions, now Bonwire Tech Lab.",
      "In the arena, our learners put their robot designs, coding and teamwork to the test alongside teams from around the world. Every competition run drew on the work they had done together before travelling: building, testing and refining their robots one adjustment at a time.",
      "We’re proud of the students for representing their school and Ghana and bringing home this honour. Congratulations to the team, and thank you to the parents, teachers and mentors who supported them from practice to competition day.",
    ],
    cover: malaysia(10, "Team members with their medals and certificates"),
    coverPosition: "center 18%",
    gallery: [
      malaysia(8, "The team with the Ghana flag and their certificates, alongside another country's team"),
      malaysia(10, "Team members with their medals and certificates", true),
      malaysia(11, "A mentor holding the team's award and certificate", true),
      malaysia(9, "The team with the Ghana flag and certificates, with another country's team", true),
      malaysia(2, "Team members with their robots and the Ghana flag", true),
      malaysia(1, "Team members setting up their robot on the competition mat"),
      malaysia(5, "Team members watching their robot's run", true),
      malaysia(6, "A judge checking the team's robot run", true),
      malaysia(4, "Team members with their robots in the arena", true),
      malaysia(7, "Team members with students from other countries and their flags"),
      malaysia(12, "Teams from many countries at the Avishkaar League Internationals in Malaysia"),
    ],
    video: {
      src: "/images/competitions/malaysia-2026/highlights.mp4",
      poster: "/images/competitions/malaysia-2026/highlights-poster.webp",
      caption: "Our team with the Ghana flag and their certificates, alongside another country's team.",
      portrait: true,
    },
  },
  {
    slug: "dubai-2026",
    label: "Dubai 2026",
    title: "From the Avishkaar Competition to Dubai",
    when: "Dubai · 2026 · After the Avishkaar Robotics Competition",
    tag: "Educational tour",
    summary:
      "After earning two awards in India, our young innovators continued their journey with a tour of Dubai, exploring a new city together.",
    story: [
      "After earning two awards at the Avishkaar Robotics Competition in India in January 2026, our young innovators continued their journey with a tour of Dubai. They travelled as Appipa Solutions, now Bonwire Tech Lab.",
      "In India, the team had spent their time building, coding and testing their ideas in the competition arena. Dubai gave them a chance to slow down, explore a new city together and look at the world around them with the same curiosity they bring to robotics. A tour like this opens up new questions: How do people design a city? What makes its buildings work? What would we build if we had the chance?",
      "We’re proud of what our learners achieved in India and glad they had time to share a different experience together in Dubai. Thank you to the parents, teachers and mentors who made the entire journey possible.",
    ],
    cover: dubai(5, "The team and mentors on the desert tour"),
    gallery: [
      dubai(1, "The team and mentors at the desert camp", true),
      dubai(6, "The team and mentors together in the desert"),
      dubai(5, "The team and mentors on the desert tour"),
      dubai(7, "Team members on a camel ride", true),
      dubai(2, "Team members and a mentor on quad bikes in the desert"),
      dubai(3, "A team member on a quad bike", true),
      dubai(8, "A team member riding a quad bike on the dunes", true),
      dubai(4, "A team member holding a falcon in the desert", true),
      dubai(9, "A team member at an indoor waterfall", true),
      dubai(10, "A team member at an indoor waterfall", true),
      dubai(11, "A team member at an indoor waterfall", true),
      dubai(12, "The team and mentors out in the city at night", true),
    ],
  },
  {
    slug: "india-2026",
    label: "India 2026",
    title: "Appipa Solutions, Now Bonwire Tech Lab, Wins Two Awards at the 2026 Avishkaar Robotics Competition",
    when: "Avishkaar Robotics Competition · India · January 2026",
    result: "Two International Awards",
    summary:
      "Our team represented Ghana at the Avishkaar Robotics Competition in India and earned the International Stellar Award and the International Middle Level Award.",
    story: [
      "In January 2026, our team represented Ghana at the Avishkaar Robotics Competition in India under the name Appipa Solutions. Our young innovators earned two honours: the International Stellar Award and the International Middle Level Award.",
      "The trip marked our return to India a year after earning the Best International Run award at the January 2025 Avishkaar competition. This time, our learners brought another year of practice to the competition floor. Every round of building, coding and testing helped them learn to solve problems together and trust their own ideas.",
      "Today, we continue that work as Bonwire Tech Lab. These awards are part of the story we began as Appipa Solutions and a proud reminder of what young people can do when they have the space to build, make mistakes and try again.",
      "Congratulations to our learners for representing Ghana with pride, and thank you to the parents, teachers and mentors who helped them get there.",
    ],
    cover: india26(14, "The team and mentors with their awards on the Avishkaar stage"),
    gallery: [
      india26(14, "The team and mentors with their awards on the Avishkaar stage"),
      india26(9, "Team members with their medals and prizes in front of the Avishkaar League backdrop"),
      india26(13, "The team and mentors with their medals, prizes and certificates in the arena"),
      india26(1, "A team member with a medal and a prize robotics kit", true),
      india26(10, "A team member with a medal and a prize robotics kit", true),
      india26(11, "A team member with a medal and a prize robotics kit", true),
      india26(12, "A team member with a medal and a prize robotics kit", true),
      india26(8, "The team with their robots and a mentor in the arena"),
      india26(7, "Robots on the competition field in the arena"),
      india26(3, "The team at the Avishkaar sign"),
      india26(2, "Team members and a mentor outside the venue"),
      india26(5, "The team with young competitors from another school"),
      india26(4, "Team members visiting other teams' projects"),
      india26(6, "Team members and a mentor at another team's project display"),
    ],
    video: {
      src: "/images/competitions/india-2026/highlights.mp4",
      poster: "/images/competitions/india-2026/highlights-poster.webp",
      caption: "Our team being shown another school's smart-city robotics project at the exhibition.",
    },
  },
  {
    slug: "zimbabwe-2025",
    label: "Zimbabwe 2025",
    title: "Appipa Solutions (Now Bonwire Tech Lab) Places Third in the Intermediate Category in Zimbabwe",
    when: "Zimbabwe · July 2025",
    result: "Third Place, Intermediate Category",
    summary:
      "Our young innovators travelled to Zimbabwe to put their robotics skills to the test, and earned third place in the Intermediate category.",
    story: [
      "In July 2025, our young innovators travelled to Zimbabwe to put their robotics skills to the test. They earned third place in the Intermediate category, a proud moment for the team and for Bonwire Tech Lab.",
      "A competition run may last only minutes, but it draws on hours of work together. Our learners had to look closely at what their robot was doing, explain their ideas to one another and decide what to try next. Zimbabwe gave them the chance to put that teamwork into practice alongside other young builders.",
      "We’re proud of the team for how they represented Ghana and for the work they put in together. To the parents, teachers and mentors who made the trip possible, thank you for giving our learners the chance to see what they could do on an international stage.",
    ],
    cover: zimbabwe(10, "The team and mentors with their robot in front of the national flags"),
    gallery: [
      zimbabwe(3, "The team holding the Ghana flag"),
      zimbabwe(10, "The team and mentors with their robot in front of the national flags"),
      zimbabwe(15, "Team members setting up their robot on the competition track"),
      zimbabwe(16, "Team members watching their robot's run"),
      zimbabwe(14, "Team members working on their robot at their table"),
      zimbabwe(12, "Team members working on their robot as an adult looks on"),
      zimbabwe(13, "Team members at their work table with visitors"),
      zimbabwe(17, "The team gathered around a mentor"),
      zimbabwe(1, "Two team members with small Ghana flags"),
      zimbabwe(4, "Four team members in their team hoodies"),
      zimbabwe(2, "The team together at the event"),
      zimbabwe(7, "The team on stage with guests"),
      zimbabwe(9, "The team on stage with guests and mentors"),
      zimbabwe(11, "The team on stage"),
      zimbabwe(8, "A guest talking with team members"),
      zimbabwe(6, "Guests arriving at the event", true),
    ],
  },
  {
    slug: "india-2025",
    label: "India 2025",
    title: "Appipa Solutions (Now Bonwire Tech Lab) Wins Best International Run in India",
    when: "Avishkaar Robotics Competition · India · January 2025",
    result: "Best International Run",
    summary:
      "Our young robotics team travelled from Ghana to India to compete on an international stage, and returned with the Best International Run award.",
    story: [
      "In January 2025, our young robotics team travelled from Ghana to India to compete on an international stage. They returned with the Best International Run award and a memory they had built together, one line of code and one practice run at a time.",
      "The award marked a moment that every young builder works towards: watching a robot do what the team imagined, designed and programmed it to do. Behind that moment were the quieter lessons of robotics: spotting what went wrong, listening to a teammate’s idea and trying again.",
      "For Bonwire Tech Lab, the trip was a proud milestone. It gave our learners a chance to test their skills alongside teams from other countries and see how far an idea first explored in a classroom could take them.",
      "Congratulations to our young innovators, and thank you to the parents, teachers and mentors who supported them along the way. You helped turn a robotics project into an experience they can carry into whatever they build next.",
    ],
    cover: india(20, "The Ghana team holding their award certificates with their mentor"),
    gallery: [
      india(3, "The team holding the Ghana flag"),
      india(20, "The team holding their award certificates with their mentor"),
      india(12, "A team member setting the robot on the competition field"),
      india(14, "The team watching their robot's run on the competition field"),
      india(13, "Robots on the competition fields in the arena"),
      india(11, "Two team members showing their robots"),
      india(4, "The team with the Ghana flag among teams from other countries"),
      india(18, "The team on stage at the awards"),
      india(19, "The team being recognised on stage"),
      india(21, "The team with their certificates and an event host"),
      india(1, "The team with their robots outside the Yamuna Sports Complex"),
      india(2, "The team with their robots at the event entrance with other young competitors"),
      india(8, "The team and their mentor at the event's welcome entrance"),
      india(7, "The team and their mentor with their robots"),
      india(9, "Three team members with the Ghana flag in the arena stands", true),
      india(10, "The team and mentors in the arena"),
      india(5, "The team with students from another country's team"),
      india(6, "The team with young competitors from other countries"),
      india(16, "A team member and mentor at the Ghana display"),
      india(17, "The team in front of the Ghana display"),
      india(15, "The team visiting an exhibition stand"),
      india(23, "Team members in a hands-on robotics session"),
      india(24, "A team member testing a robot on a practice mat"),
      india(22, "Team members visiting the Taj Mahal"),
    ],
  },
];

export const findCompetition = (slug: string) => competitions.find((c) => c.slug === slug);
