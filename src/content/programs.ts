export type Programme = {
  slug: string;
  title: string;
  summary: string;
  /** Longer copy used on the Programs page. Copy beyond the Figma file is draft — review before launch. */
  details: string;
  topics: string[];
  image?: string;
};

export const programmes: Programme[] = [
  {
    slug: "robotics-automation",
    title: "Robotics & Automation",
    summary:
      "Explore robotics, mechanical systems and automation through hands-on building and programming.",
    details:
      "Learners design, build and program robots, discovering how motors, sensors and mechanical systems work together to complete real tasks.",
    topics: ["Mechanical design", "Sensors & motors", "Robot programming", "Automation challenges"],
    image: "/images/teach-robotics.webp",
  },
  {
    slug: "coding-programming",
    title: "Coding & Programming",
    summary:
      "Develop computational thinking and learn how to create digital solutions through programming.",
    details:
      "From block-based coding to text-based languages, learners build games, apps and programs while developing logical, step-by-step thinking.",
    topics: ["Block-based coding", "Python fundamentals", "Web basics", "Problem solving"],
    image: "/images/teach-coding.webp",
  },
  {
    slug: "electronics-iot",
    title: "Electronics & IoT",
    summary: "Understand electronic components, circuits, sensors and connected devices.",
    details:
      "Learners wire circuits, work with microcontrollers and connect devices to the internet to build smart, data-driven projects.",
    topics: ["Circuits & components", "Microcontrollers", "Sensors & data", "Connected devices"],
    image: "/images/teach-electronics.webp",
  },
  {
    slug: "artificial-intelligence",
    title: "Artificial Intelligence",
    summary:
      "Discover how machines learn, recognise patterns and make decisions, and how to use AI responsibly.",
    details:
      "Through age-appropriate projects, learners train simple models, explore computer vision and voice, and talk about the ethics of AI.",
    topics: ["How AI learns", "Image & voice recognition", "Training simple models", "Responsible AI"],
  },
  {
    slug: "3d-design-printing",
    title: "3D Design & Printing",
    summary: "Turn ideas into physical objects with 3D modelling software and 3D printers.",
    details:
      "Learners sketch, model and print their own designs, learning to iterate on prototypes like real engineers and product designers.",
    topics: ["3D modelling", "Prototyping", "Printing & finishing", "Design thinking"],
  },
  {
    slug: "game-development",
    title: "Game Development",
    summary: "Design and build playable games while learning logic, storytelling and creativity.",
    details:
      "Learners plan game mechanics, create characters and levels, and program interactive experiences they can share with friends and family.",
    topics: ["Game design", "Characters & levels", "Game logic", "Publishing & sharing"],
  },
];

export type Pathway = {
  number: string;
  ages: string;
  title: string;
  description: string;
  tint: string;
  cta: string;
};

export const pathways: Pathway[] = [
  {
    number: "01",
    ages: "AGES 6–8",
    title: "Little explorers",
    description:
      "A fun introduction to technology where young learners explore, experiment and discover through creative activities, simple robotics and hands-on learning.",
    tint: "bg-tint-green",
    cta: "Explore Little Explorers",
  },
  {
    number: "02",
    ages: "AGES 9–12",
    title: "Robotics lab",
    description:
      "Young creators develop their problem-solving skills through robotics, coding and hands-on projects that turn their ideas into working creations.",
    tint: "bg-tint-blue",
    cta: "Explore Robotics Lab",
  },
  {
    number: "03",
    ages: "AGES 13–18",
    title: "Future innovators",
    description:
      "Take technology learning further through advanced robotics, programming and innovative projects that challenge learners to think critically and build real-world solutions.",
    tint: "bg-tint-purple",
    cta: "Explore Future Innovators",
  },
];

export const saturdaySessions = [
  { label: "Morning Session", time: "9:00 AM – 12:00 PM" },
  { label: "Afternoon Session", time: "1:00 PM – 5:00 PM" },
];
