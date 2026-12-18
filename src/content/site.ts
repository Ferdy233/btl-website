export const site = {
  name: "Bonwire Tech Lab",
  shortName: "BTL",
  tagline: "Building Tomorrow's Innovators Today.",
  description:
    "Bonwire Tech Lab is a technology and innovation company making technology practical, accessible and meaningful through STEM education, robotics and digital solutions.",
  contact: {
    address: "Spintex Road, Rainbow, Accra, Ghana",
    phone: "059 197 2399",
    phoneHref: "tel:+233591972399",
    email: "info@bonwiretechlab.com",
  },
  // TODO: replace with the real social profile URLs.
  socials: [
    { label: "Facebook", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "X", href: "#" },
  ],
} as const;

export type NavLink = { label: string; href: string };

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Schools & Institutions", href: "/schools" },
  { label: "Products", href: "/products" },
  { label: "Technology Solutions", href: "/technology-solutions" },
];

export const moreNav: NavLink[] = [
  { label: "Saturday STEM Classes", href: "/programs#saturday-classes" },
  { label: "Learning Pathways", href: "/programs#pathways" },
  { label: "Contact Us", href: "/contact" },
];

export const footerNav = {
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Programmes", href: "/programs" },
    { label: "Schools & Institutions", href: "/schools" },
    { label: "Products", href: "/products" },
    { label: "Technology Solutions", href: "/technology-solutions" },
  ],
  programmes: [
    { label: "Robotics & Automation", href: "/programs#robotics-automation" },
    { label: "Coding & Programming", href: "/programs#coding-programming" },
    { label: "Electronics & IoT", href: "/programs#electronics-iot" },
    { label: "Artificial Intelligence", href: "/programs#artificial-intelligence" },
    { label: "3D Design & Printing", href: "/programs#3d-design-printing" },
    { label: "Game Development", href: "/programs#game-development" },
    { label: "Saturday STEM Classes", href: "/programs#saturday-classes" },
  ],
  support: [
    { label: "Help Center", href: "/contact#faq" },
    { label: "Contact Us", href: "/contact" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ],
} satisfies Record<string, NavLink[]>;
