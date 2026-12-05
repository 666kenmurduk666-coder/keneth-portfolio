import { type Service } from "@/types/portfolio-types";

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Web & 3D Applications",
    description:
      "Interactive web applications and 3D web experiences built with JavaScript, Node.js and Three.js.",
    icon: "/assets/logos/javascript.svg",
    bullets: [
      "Interactive 3D websites & virtual offices",
      "Web applications & automation tools",
      "Node.js backends & REST APIs",
      "Portfolio websites for creators and businesses",
      "Attendance systems for teams and businesses",
      "Admin dashboards & control panels for businesses",
    ],
  },
  {
    id: 2,
    title: "Content Creation, Video & Photography",
    description:
      "AI-assisted videos, professional video editing and photography for content, businesses and events.",
    icon: "/assets/logos/react.svg",
    bullets: [
      "Roblox story videos & AI studio films (Toto Clips)",
      "Video editing for businesses, events & social media",
      "Photography & on-call videography for events and birthdays",
      "Custom songs for businesses, events & birthdays",
    ],
  },
  {
    id: 3,
    title: "Computer Technician Services",
    description:
      "Desktop computer assembly, setup and hardware troubleshooting for home and work setups.",
    icon: "/assets/logos/tailwindcss.svg",
    bullets: [
      "PC assembly & hardware setup",
      "Troubleshooting desktop computers",
      "Monitors, speakers & peripherals setup",
    ],
  },
  {
    id: 4,
    title: "Internet & PisoWiFi Services",
    description:
      "Internet application assistance across NCR, plus PisoWiFi distribution and setup in Quezon City.",
    icon: "/assets/logos/javascript.svg",
    bullets: [
      "Converge FiberX application assistance — NCR, 1-day process",
      "Fiber plan guidance for applicants",
      "PisoWiFi distribution & machine setup",
    ],
  },
];
