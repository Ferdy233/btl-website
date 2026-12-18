import { Cable, Code2, Server, Smartphone } from "lucide-react";

/**
 * The four service cards in the homepage "Technology Solutions" section.
 * The Figma cards still hold placeholder text, so titles come from the About page's
 * service list and the descriptions are draft copy — review before launch.
 */
export const techSolutions = [
  {
    slug: "custom-software",
    title: "Custom Software",
    text: "Tailored software built around the way your organisation works, from internal tools to complete management systems.",
    icon: Code2,
  },
  {
    slug: "web-mobile-apps",
    title: "Web & Mobile Apps",
    text: "Fast, modern websites and mobile applications that help you reach, serve and connect with your audience.",
    icon: Smartphone,
  },
  {
    slug: "hosting-it-support",
    title: "Hosting, Networking & IT Support",
    text: "Reliable hosting, network setup and ongoing IT support that keeps your systems secure and running smoothly.",
    icon: Server,
  },
  {
    slug: "system-integrations",
    title: "System Integrations",
    text: "Connect the tools and platforms you already use so data flows smoothly and your teams save time.",
    icon: Cable,
  },
];
