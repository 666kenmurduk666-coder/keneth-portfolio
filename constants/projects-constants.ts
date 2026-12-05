import { type Transition } from "motion/react";
import { type Project } from "@/types/portfolio-types";

export const MY_PROJECTS: Project[] = [
  {
    id: 1,
    title: "CYBEE PH — Services Platform",
    category: "Live Web App · Philippines",
    description:
      "A live web platform built for local services in the Philippines — social feed, services and marketplace in one app.",
    subDescription: [
      "Social feed with stories, posts, reactions and comments.",
      "Services and Marketplace pages with chat, notifications and profiles.",
      "Workspace sidebar with provider dashboard, analytics, escrow, group deals, referrals and scheduling.",
      "Deployed live on Vercel at cybee-ph.vercel.app.",
    ],
    href: "https://cybee-ph.vercel.app/",
    logo: "",
    image: "/projects/cybee-ph.png",
    accent: "from-aqua/40 to-royal/10",
    tags: [
      { id: 1, name: "JavaScript", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "HTML & CSS", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "Web App", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "Vercel", path: "/assets/logos/javascript.svg" },
    ],
  },
  {
    id: 2,
    title: "DHSI Hyperbaric Presentation Website",
    category: "Client Website · Ongoing",
    description:
      "Presentation website for the Diving and Hyperbaric Safety Institute (DHSI) — hyperbaric training and consultancy services.",
    subDescription: [
      "Multi-section site covering training programs, chamber operations, consultancy services and who DHSI serves.",
      "Credentials showcase with certificates and posters that open full-size, plus awards and field events.",
      "Inquiry form for training and consultancy, with WhatsApp contact.",
      "Also built in a neon cyber version — currently an ongoing project.",
    ],
    href: "https://dhsi-hyperbaric-presentation.vercel.app",
    logo: "",
    image: "/projects/dhsi.png",
    accent: "from-royal/40 to-lavender/10",
    tags: [
      { id: 1, name: "HTML & CSS", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "JavaScript", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "Presentation Website", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "Vercel", path: "/assets/logos/javascript.svg" },
    ],
  },
  {
    id: 3,
    title: "CAA Ops Control HUD — Abby Gale Macasling",
    category: "Admin Dashboard · Attendance System",
    description:
      "A proprietary operations system for attendance, tracker reporting, and real-time monitoring of Abby's team.",
    subDescription: [
      "Admin HUD with data view and dashboard for attendance and tracker records.",
      "Controls for upload, save, backup, restore, and attendance admin.",
      "Distribution and breakdown views for team reporting.",
      "Authorized access only — protected admin entry.",
    ],
    href: "https://abbymc.vercel.app/index.html#ops",
    logo: "",
    image: "/projects/abbymc-ops.jpg",
    accent: "from-coral/40 to-fuchsia/10",
    tags: [
      { id: 1, name: "Admin Dashboard", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "Attendance System", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "JavaScript", path: "/assets/logos/javascript.svg" },
    ],
  },
  {
    id: 4,
    title: "Cybee Office — Virtual AI Agency",
    category: "3D Virtual Office · AI Agency",
    description:
      "An interactive 3D virtual office where AI teammates help create content — drag to move around, scroll to zoom, and click anyone to talk to them.",
    subDescription: [
      "Built a browser-based 3D office with clickable AI teammates, an Ad TV, board and archive room.",
      "Teammates like Luna and Nico take on editing challenges — one supplied product clip, two different styles.",
      "Runs on a Node.js server with JavaScript, HTML/CSS and Three.js.",
      "Demo shared as a public Facebook reel made with Cybee Office.",
    ],
    href: "https://github.com/666kenmurduk666-coder/bot1",
    logo: "",
    image: "/projects/cybee-office.png",
    accent: "from-lavender/40 to-sand/10",
    tags: [
      { id: 1, name: "JavaScript", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "Node.js", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "Three.js", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "HTML & CSS", path: "/assets/logos/javascript.svg" },
    ],
  },
  {
    id: 5,
    title: "Toto Clips",
    category: "YouTube · Roblox Stories",
    description:
      "My YouTube channel where I make Roblox stories and Cyborg Cheebee AI studio videos — 193 videos published and counting.",
    subDescription: [
      "Creates Roblox story videos and AI studio films on the Toto Clips channel.",
      "Home of the Cyborg Cheebee AI Studio series, including Project Tubig.",
      "222 subscribers and growing, with new videos published regularly.",
    ],
    href: "https://www.youtube.com/@TotoClipsCyborgCheebee",
    logo: "",
    image: "/projects/toto-clips.png",
    accent: "from-sand/40 to-coral/10",
    tags: [
      { id: 1, name: "Roblox Stories", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "YouTube", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "AI Studio", path: "/assets/logos/javascript.svg" },
    ],
  },
  {
    id: 6,
    title: 'CYBORG CHEEBEE AI STUDIO "PROJECT TUBIG"',
    category: "AI Video · YouTube",
    description:
      "An AI studio film where Cyborg Cheebee faces Super El Niño — on a mission to help every Filipino through the crisis.",
    subDescription: [
      "Written and produced as part of the Cyborg Cheebee AI Studio series on Toto Clips.",
      "Blends AI-assisted production with storytelling about water crisis resilience in the Philippines.",
      "Watch the full film on YouTube.",
    ],
    href: "https://youtu.be/i07Zk1ZQzvQ",
    logo: "",
    image: "/projects/project-tubig.jpg",
    accent: "from-fuchsia/40 to-royal/10",
    tags: [
      { id: 1, name: "AI Video", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "YouTube", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "Storytelling", path: "/assets/logos/javascript.svg" },
    ],
  },
];

export const TILT_SPRING: Transition = { stiffness: 200, damping: 18 };

export const TILT_RANGE: { x: [number, number]; y: [number, number] } = {
  x: [10, -10],
  y: [-14, 14],
};

export const TRACK_SPRING: Transition = { stiffness: 60, damping: 20 };

export const PREVIEW_WINDOW = 1;
