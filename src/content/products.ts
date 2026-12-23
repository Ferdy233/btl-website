import type { LucideIcon } from "lucide-react";
import { Bot, CircuitBoard, Laptop, Puzzle } from "lucide-react";

export type Product = {
  name: string;
  /** Prices are in Ghana cedis (GH₵), whole amounts. Leave out to show "Price on request". */
  price?: number;
  includes?: string;
  /** Product photo, ideally 5:4 */
  image?: string;
  /** One-line tagline */
  description?: string;
  /** Short spec lines shown as a list on the card */
  specs?: string[];
};

export type ProductGroup = {
  id: string;
  title: string;
  /** Short line under the group title, e.g. how it's sold */
  subtitle?: string;
  icon: LucideIcon;
  tint: string;
  products: Product[];
};

// Price list and flyers supplied by Bonwire Tech Lab. The grouping is ours; update prices here.
// Names, taglines, ages and contents come from the product flyers and boxes.
export const productGroups: ProductGroup[] = [
  {
    id: "robotics",
    title: "Robotics Kits",
    subtitle: "Wholesale & retail",
    icon: Bot,
    tint: "bg-tint-green",
    products: [
      {
        name: "Robotics Pro Kit",
        price: 4000,
        image: "/images/kits/robotics-pro.webp",
        description: "Ready to build. Ready to code.",
        specs: ["Ages 12+", "200+ robots", "70+ mechanical and motion parts"],
      },
      {
        name: "Robotics Advanced Kit (Blue)",
        price: 2500,
        image: "/images/kits/robotics-advanced.webp",
        description: "DIY robots to learn coding and robotics.",
        specs: ["Ages 10+", "150-in-1 DIY robots"],
      },
      {
        name: "MEX Robotics Advanced Kit",
        price: 1800,
        image: "/images/kits/mex-robotics-advanced.webp",
        description: "Master robotics, coding & AI.",
        specs: ["Ages 10–16", "500+ parts"],
      },
      {
        name: "Make Robotics Advanced Kit",
        price: 1200,
        image: "/images/kits/make-robotics-advanced.webp",
        specs: ["Ages 10–14", "10-in-1 DIY robotics kit", "30+ parts"],
      },
      {
        name: "ABOT Advanced Kit",
        price: 1200,
        image: "/images/kits/abot-advanced.webp",
        description: "A robotics kit for building, coding and creating.",
        specs: ["Ages 10+", "10-in-1 DIY robotics kit"],
      },
      {
        name: "MEX 3-in-1 Robotic Arm Kit",
        price: 900,
        image: "/images/kits/mex-robotic-arm.webp",
        description: "Build, control and explore robotics with a versatile 3-in-1 robotic arm.",
        specs: ["Ages 8–12", "150+ parts"],
      },
    ],
  },
  {
    id: "electronics-iot",
    title: "Electronics & IoT",
    icon: CircuitBoard,
    tint: "bg-tint-blue",
    products: [
      {
        name: "IoT Starter Kit",
        price: 900,
        image: "/images/kits/iot-starter.webp",
        description: "A kit for building smart IoT projects and gadgets.",
        specs: ["Ages 12+", "100 IoT projects"],
      },
      {
        name: "Make IoT Starter Kit",
        price: 600,
        image: "/images/kits/make-iot-starter.webp",
        description: "Explore electronics, coding and IoT through hands-on projects.",
        specs: ["Ages 10+"],
      },
      {
        name: "Maker Board 3.0",
        price: 300,
        image: "/images/kits/maker-board.webp",
        description: "An all-in-one board for coding, electronics, IoT and robotics.",
      },
    ],
  },
  {
    id: "tweak",
    title: "Tweak",
    icon: Puzzle,
    tint: "bg-tint-purple",
    products: [
      {
        name: "Tweak Set",
        price: 4000,
        image: "/images/kits/tweak-full.webp",
        includes: "Tweak Full Jumpstart to Robotics + Tap and Code",
        specs: ["Ages 5–10", "50+ models"],
      },
    ],
  },
  {
    id: "primebook",
    title: "Primebook 2 Laptops",
    subtitle: "Institutional & retail supply · 1-year warranty",
    icon: Laptop,
    tint: "bg-sky",
    // Specs from the Primebook 2 sheet (Ghana supplier). TODO: add prices when available.
    products: [
      {
        name: "Primebook 2 Neo",
        image: "/images/kits/primebook-2-neo.webp",
        specs: [
          '11.6" HD IPS display (1366 × 768)',
          "6 GB RAM · 128 GB storage",
          "Up to 8 hours battery · 1.06 kg",
          "2 × USB 2.0 · Silver",
        ],
      },
      {
        name: "Primebook 2 Pro",
        image: "/images/kits/primebook-2-pro.webp",
        specs: [
          '14.1" Full HD IPS display (1920 × 1080)',
          "8 GB RAM · 128 GB storage",
          "Up to 12 hours battery · 1.2 kg",
          "2 × USB 2.0 + 1 × USB 3.0 · Gray",
        ],
      },
      {
        name: "Primebook 2 Max",
        image: "/images/kits/primebook-2-max.webp",
        specs: [
          '15.6" Full HD IPS display (1920 × 1080)',
          "8 GB RAM · 256 GB storage",
          "Up to 12 hours battery · 1.3 kg",
          "2 × USB 2.0 + 1 × USB 3.0 · Gray",
        ],
      },
    ],
  },
];

/** Shared by all three Primebook 2 models */
export const primebookStandard = [
  "MediaTek Helio G99 octa-core processor",
  "PrimeOS (Android 15)",
  "Dual-band Wi-Fi · Bluetooth 5.1",
  "Separate USB-C charging and data ports",
  "microSD up to 1 TB · 3.5 mm audio jack",
  "QWERTY keyboard with dedicated AI key",
  "Built-in webcam",
];

export function formatCedis(amount: number) {
  return `GH₵${amount.toLocaleString("en-US")}`;
}
