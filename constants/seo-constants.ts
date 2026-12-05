import { HERO_LOCATION, HERO_NAME, HERO_ROLE } from "./hero-constants";
import { CONTACT_EMAIL, MY_SOCIALS } from "./social-constants";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const absoluteUrl = (path: string) =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const SITE_NAME = `${HERO_NAME} | ${HERO_ROLE}`;

export const SITE_TITLE = `${HERO_NAME} | ${HERO_ROLE}`;

export const SITE_DESCRIPTION =
  "Software Developer in Quezon City, Philippines building web applications, automation tools and interactive 3D web experiences with JavaScript and Node.js. Open to freelance and contract work.";

export const SITE_TAGLINE =
  "Web applications, automation tools and interactive 3D experiences built with JavaScript and Node.js.";

export const OG_IMAGE = "/og.jpg";
export const OG_IMAGE_ALT = `${HERO_NAME}, ${HERO_ROLE} portfolio`;
export const OG_LOCALE = "en_US";

export const OG_IMAGES = [
  {
    url: OG_IMAGE,
    width: 1200,
    height: 630,
    alt: OG_IMAGE_ALT,
  },
];

export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "";

export const SITE_KEYWORDS = [
  HERO_NAME,
  "Software Developer",
  "Web Developer",
  "JavaScript Developer",
  "Node.js Developer",
  "Three.js Developer",
  "Web Developer Portfolio",
  "Freelance Developer",
  "Hire Software Developer",
  HERO_LOCATION,
  "Quezon City",
  "Philippines",
  "Remote Developer",
];

export const HOME_TITLE = `${HERO_NAME} | ${HERO_ROLE}`;

export const HOME_DESCRIPTION =
  "Software Developer in Quezon City, Philippines building web applications, automation tools and interactive 3D web experiences with JavaScript and Node.js. Open to freelance and contract work.";

export const ADMIN_TITLE = "Contact submissions";

export const ADMIN_DESCRIPTION =
  "Private dashboard for contact form submissions. Not part of the public site.";

export const ADMIN_LOGIN_TITLE = "Sign in";

export const ADMIN_LOGIN_DESCRIPTION =
  "Sign in to the private contact submissions dashboard.";

export const SITE_SECTIONS = [
  {
    name: "Home",
    hash: "#home",
    description: `${HERO_NAME}, ${HERO_ROLE} building web applications and automation tools.`,
  },
  {
    name: "About",
    hash: "#about",
    description: `Background, stack and working style of ${HERO_NAME}, a ${HERO_ROLE} based in ${HERO_LOCATION}.`,
  },
  {
    name: "Services",
    hash: "#services",
    description:
      "Web and 3D applications, AI content and YouTube creation, computer technician services, and Converge FiberX / PisoWiFi services.",
  },
  {
    name: "Work",
    hash: "#work",
    description:
      "Selected projects and case studies built with JavaScript, Node.js and Three.js.",
  },
  {
    name: "Contact",
    hash: "#contact",
    description: `Get in touch with ${HERO_NAME} about freelance, contract or full-time work.`,
  },
] as const;

export const SOCIAL_PROFILES = MY_SOCIALS.map((social) => social.href);

export const CONTACT_POINT_EMAIL = CONTACT_EMAIL;
