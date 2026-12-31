import type { BrandIconName } from "@/components/ui/brand-icon";

/* -------------------------------------------------------------------------- */
/*  Identity                                                                  */
/* -------------------------------------------------------------------------- */

export const site = {
  brand: "Zyphorzen",
  name: "Muhammad Syamsu Niam",
  role: "Fullstack Developer & Software Engineer",
  shortRole: "Fullstack Developer",
  tagline:
    "Building thoughtful digital experiences through clean code, modern technologies, and creative problem-solving.",
  email: "zyphorzen@gmail.com",
  github: "https://github.com/zyphorzen",
  githubLabel: "github.com/zyphorzen",
  education: {
    institution: 'UPN "Veteran" Jawa Timur',
    program: "Informatika",
    year: "2026",
  },
} as const;

export type NavItem = {
  label: string;
  href: `#${string}`;
  id: string;
  /** Section ids that should keep this nav item active. */
  sectionIds: string[];
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home", id: "home", sectionIds: ["home"] },
  { label: "About", href: "#about", id: "about", sectionIds: ["about"] },
  { label: "Projects", href: "#projects", id: "projects", sectionIds: ["projects"] },
  { label: "Skills", href: "#skills", id: "skills", sectionIds: ["skills", "journey"] },
  { label: "Contact", href: "#contact", id: "contact", sectionIds: ["contact"] },
];

/* -------------------------------------------------------------------------- */
/*  About                                                                     */
/* -------------------------------------------------------------------------- */

export const focusAreas = [
  {
    title: "Fullstack development",
    description: "Building complete web applications, from the interface through to the API.",
  },
  {
    title: "Backend engineering",
    description: "Designing clean APIs, data models, and services that stay reliable.",
  },
  {
    title: "Open-source projects",
    description: "Sharing tools, experiments, and games with the developer community.",
  },
  {
    title: "Problem solving",
    description: "Breaking complex requirements down into simple, maintainable solutions.",
  },
  {
    title: "Continuous learning",
    description: "Exploring new languages, systems, and ideas by building real things.",
  },
] as const;

export const aboutMeta = [
  { label: "Name", value: "Muhammad Syamsu Niam" },
  { label: "Focus", value: "Fullstack & backend" },
  { label: "Education", value: "Informatika — UPN Veteran Jatim" },
  { label: "Status", value: "Open to opportunities", accent: true },
] as const;

/* -------------------------------------------------------------------------- */
/*  Projects                                                                  */
/* -------------------------------------------------------------------------- */

export type ProjectLink = {
  label: string;
  href: string;
  type: "github" | "live";
};

export type FeaturedProject = {
  id: string;
  index: string;
  name: string;
  kicker: string;
  description: string;
  stack: string[];
  links: ProjectLink[];
  note?: string;
  image: string;
  imageAlt: string;
};

/**
 * Only verified, publicly reachable links are listed here.
 * `image` files are bespoke cover artwork rendered for this portfolio.
 */
export const featuredProjects: FeaturedProject[] = [
  {
    id: "nexcart",
    index: "01",
    name: "NexCart",
    kicker: "Open Source · E-commerce",
    description:
      "An omnichannel e-commerce platform in active development — a C++23 Drogon REST API backed by MySQL and Redis, paired with React and TypeScript customer and admin frontends.",
    stack: ["C++23", "Drogon", "React", "TypeScript", "MySQL", "Redis", "Docker"],
    links: [
      {
        label: "View repository",
        href: "https://github.com/zyphorzen/NexCart",
        type: "github",
      },
    ],
    image: "/projects/nexcart.png",
    imageAlt:
      "NexCart concept cover — a dark storefront interface beside an API response panel",
  },
  {
    id: "kinikawak",
    index: "02",
    name: "Kinikawak",
    kicker: "Freelance · Client Work",
    description:
      "A real-world freelance project — practical client experience that goes beyond coursework, focused on turning requirements into working software.",
    stack: [],
    links: [],
    note: "Client project — source not publicly available.",
    image: "/projects/kinikawak.png",
    imageAlt: "Kinikawak typographic cover artwork for a freelance client project",
  },
];

export type OpenSourceProject = {
  id: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  href: string;
  image: string;
  imageAlt: string;
};

export const openSourceProjects: OpenSourceProject[] = [
  {
    id: "sidescroller",
    name: "SideScrollerGame",
    category: "Game · C++",
    description:
      "A 2D side-scrolling game built with C++20 and SFML 3 — five levels, sprite animation, enemies, parallax backgrounds, and a complete menu flow.",
    stack: ["C++20", "SFML 3", "CMake"],
    href: "https://github.com/zyphorzen/SideScrollerGame",
    image: "/projects/sidescroller.png",
    imageAlt:
      "Pixel-art style side-scroller game scene with platforms, coins, and a slime enemy",
  },
  {
    id: "hollow-japan",
    name: "The Hollow Japan",
    category: "Game · C++",
    description:
      "An open-world Japanese fantasy RPG in development, built on C++23 and SDL3 with a heavily tested simulation core.",
    stack: ["C++23", "SDL3", "CMake"],
    href: "https://github.com/zyphorzen/the-hollow-japan",
    image: "/projects/hollow-japan.png",
    imageAlt:
      "Atmospheric cover artwork with a torii gate, layered mountains, and a red sun",
  },
  {
    id: "pahamin-ai",
    name: "PahamIn AI",
    category: "Web App · TypeScript",
    description:
      "A mobile-first, accessible web app that turns complex documents into plain-language summaries, deadlines, and action checklists using Google Gemini.",
    stack: ["TypeScript", "React", "Vite", "Express", "Gemini API"],
    href: "https://github.com/zyphorzen/pahamin-ai",
    image: "/projects/pahamin.png",
    imageAlt:
      "Concept interface showing a confusing document turned into a clear summary and checklist",
  },
];

/* -------------------------------------------------------------------------- */
/*  Tech stack                                                                */
/* -------------------------------------------------------------------------- */

export type TechIconName = BrandIconName | "drogon";

export type TechItem = {
  name: string;
  icon: TechIconName;
};

export type TechGroup = {
  id: string;
  title: string;
  caption: string;
  items: TechItem[];
};

export const techGroups: TechGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    caption: "Interfaces that feel fast and considered.",
    items: [
      { name: "Next.js", icon: "nextjs" },
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Tailwind CSS", icon: "tailwind" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    caption: "APIs, services, and data that hold up.",
    items: [
      { name: "PHP", icon: "php" },
      { name: "Laravel", icon: "laravel" },
      { name: "Go", icon: "go" },
      { name: "Drogon", icon: "drogon" },
    ],
  },
  {
    id: "other",
    title: "Other",
    caption: "The tools around the code.",
    items: [
      { name: "C++", icon: "cpp" },
      { name: "Git", icon: "git" },
      { name: "Linux", icon: "linux" },
      { name: "Docker", icon: "docker" },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Experience & education                                                    */
/* -------------------------------------------------------------------------- */

export type TimelineItem = {
  id: string;
  marker: string;
  type: string;
  title: string;
  organization: string;
  description: string;
};

export const timeline: TimelineItem[] = [
  {
    id: "education",
    marker: "2026",
    type: "Education",
    title: "Informatika",
    organization: 'UPN "Veteran" Jawa Timur',
    description:
      "Studying computer science — building a foundation in software engineering, algorithms, and computer systems.",
  },
  {
    id: "freelance",
    marker: "Freelance",
    type: "Experience",
    title: "Freelance Developer",
    organization: "Kinikawak",
    description:
      "A real-world freelance project with a client — practical experience turning requirements into working software.",
  },
  {
    id: "open-source",
    marker: "Ongoing",
    type: "Open Source",
    title: "Open-source builder",
    organization: "GitHub — zyphorzen",
    description:
      "Building and sharing projects across fullstack web, backend services, and games — including NexCart, PahamIn AI, SideScrollerGame, and The Hollow Japan.",
  },
];
