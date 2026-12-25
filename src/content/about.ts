/**
 * About-page copy. Headings and intros are verbatim from the Figma ABOUT US frame.
 * Card bodies marked DRAFT still held placeholder text in Figma — review before launch.
 */

export const purpose = [
  {
    title: "OUR MISSION",
    text: "To equip children and young people with practical skills in robotics, coding, artificial intelligence and engineering through hands-on learning, innovation, collaboration and global exposure.",
    icon: "mission" as const,
  },
  {
    title: "OUR VISION",
    text: "To be a leading global technology and innovation hub, nurturing young minds to create solutions and transform communities to shape the future positively.",
    icon: "vision" as const,
  },
];

export const aboutServices = [
  {
    title: "STEAM Education & Robotics",
    text: "We introduce young learners to robotics, coding, electronics, artificial intelligence and other emerging technologies through practical, engaging learning experiences.",
    bullets: ["Robotics & coding", "Electronics, IoT & AI", "3D design & game development", "School STEAM implementation"],
    cta: { label: "Explore Programmes", href: "/programs" },
    image: "/images/teach-robotics.webp",
    alt: "Children assembling a robot together in a STEAM class",
  },
  {
    title: "Technology & Digital Solutions",
    text: "We design and develop digital solutions that help businesses and institutions work smarter, connect better and bring their ideas to life.",
    bullets: ["Custom software", "Web & mobile apps", "System integrations", "Hosting, networking & IT support"],
    cta: { label: "View Tech Solutions", href: "/technology-solutions" },
    image: "/images/professional-laptop.webp",
    alt: "Professionals collaborating on software at their desks",
  },
];

// DRAFT copy
export const whyBtl = [
  {
    title: "Learning by doing",
    text: "Every session is built around hands-on projects. Learners don't just hear about technology — they build, test and improve real creations, which makes ideas stick.",
  },
  {
    title: "Education and technology under one roof",
    text: "Because we also build software and systems for organisations, our teaching reflects how technology is really used, and our solutions are shaped by a love of learning.",
  },
  {
    title: "A pathway for every learner",
    text: "From first-time explorers aged six to teenagers building advanced projects, our programmes grow with each learner and meet them where they are.",
  },
  {
    title: "Rooted in Ghana, ready for the world",
    text: "We nurture local talent with globally relevant skills — robotics, AI and coding — so young people can solve problems in their communities and beyond.",
  },
];

// DRAFT copy
export const approach = [
  {
    title: "Explore",
    text: "We start with curiosity — asking questions, discovering how things work and seeing what technology makes possible.",
  },
  {
    title: "Build",
    text: "Ideas become projects. Learners and clients design, prototype and test, learning from every iteration along the way.",
  },
  {
    title: "Innovate",
    text: "Finished projects become real solutions — confident learners, stronger schools and organisations that work smarter.",
  },
];

// DRAFT copy
export const audiences = [
  {
    title: "Young Learners",
    text: "Children and teenagers aged 6–18 who want to explore robotics, coding and emerging technologies through fun, practical programmes.",
    image: "/images/teach-coding.webp",
    alt: "Boy coding on a laptop in a bright classroom",
  },
  {
    title: "Parents",
    text: "Families looking for meaningful weekend and after-school learning that builds their child's confidence, creativity and future-ready skills.",
    image: "/images/child-building-robot.webp",
    alt: "Child concentrating while building a robot",
  },
  {
    title: "Schools & Educators",
    text: "Schools and institutions that want to strengthen STEAM learning with equipment, curriculum support, teacher training and technical help.",
    image: "/images/schools-2.webp",
    alt: "Teacher guiding pupils as they program a robot car",
  },
  {
    title: "Businesses & Organisations",
    text: "Organisations that need websites, apps, custom software or IT support to work smarter and better serve the people they reach.",
    image: "/images/professional-laptop.webp",
    alt: "Team collaborating around laptops",
  },
];
