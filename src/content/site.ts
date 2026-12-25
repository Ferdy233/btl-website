export const site = {
  name: "Bonwire Tech Lab",
  shortName: "BTL",
  tagline: "Building Innovation. Empowering Futures.",
  description:
    "Bonwire Tech Lab is a technology and innovation company making technology practical, accessible and meaningful through STEAM education, robotics and digital solutions.",
  contact: {
    address: "Spintex Road, Rainbow, Accra, Ghana",
    landmark: "Same yard as Chickenman",
    phone: "059 197 2399",
    phoneHref: "tel:+233591972399",
    whatsappHref: "https://wa.me/233591972399",
    email: "info@bonwiretechlab.com",
  },
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/share/1AhVLjuL9E/" },
    { label: "Instagram", href: "https://www.instagram.com/bonwiretechlab" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/bonwire-tech-lab/" },
    { label: "TikTok", href: "https://www.tiktok.com/@bonwiretechlab" },
  ],
} as const;

/**
 * The registration and fees system (a separate app). "Enroll" buttons open its registration form,
 * and the contact and newsletter forms post to its /api/public endpoints.
 * Both can be changed at build time with NEXT_PUBLIC_REGISTER_URL and NEXT_PUBLIC_FORMS_API.
 */
export const registerUrl = process.env.NEXT_PUBLIC_REGISTER_URL || "https://register.bonwiretechlab.com";
/** The registration form with one class already chosen (values from learningModes[].programme). */
export const enrolUrl = (programme?: string) => (programme ? `${registerUrl}/?programme=${programme}` : registerUrl);

export const formsApi = (process.env.NEXT_PUBLIC_FORMS_API || registerUrl).replace(/\/$/, "");

export type NavLink = { label: string; href: string };

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Schools & Institutions", href: "/schools" },
  { label: "Products", href: "/products" },
  { label: "Technology Solutions", href: "/technology-solutions" },
  { label: "Competitions", href: "/competitions" },
];

export const moreNav: NavLink[] = [
  { label: "Saturday STEAM Classes", href: "/programs#saturday-classes" },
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
    { label: "International Competitions", href: "/competitions" },
  ],
  programmes: [
    { label: "Robotics & Automation", href: "/programs#robotics-automation" },
    { label: "Coding & Programming", href: "/programs#coding-programming" },
    { label: "Electronics & IoT", href: "/programs#electronics-iot" },
    { label: "Artificial Intelligence", href: "/programs#artificial-intelligence" },
    { label: "3D Design & Printing", href: "/programs#3d-design-printing" },
    { label: "Game Development", href: "/programs#game-development" },
    { label: "Saturday STEAM Classes", href: "/programs#saturday-classes" },
  ],
  support: [
    { label: "Help Center", href: "/contact#faq" },
    { label: "Contact Us", href: "/contact" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ],
} satisfies Record<string, NavLink[]>;
