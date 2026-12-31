/* -------------------------------------------------------------------------- */
/*  Identity                                                                  */
/* -------------------------------------------------------------------------- */

export const site = {
  brand: "Zyphorzen",
  name: "Muhammad Syamsu Niam",
  role: "Fullstack Developer & Software Engineer",
  shortRole: "Fullstack Developer",
  statement:
    "I build software with curiosity, precision, and a focus on solving real problems.",
  email: "zyphorzen@gmail.com",
  github: "https://github.com/zyphorzen",
  githubLabel: "github.com/zyphorzen",
  availability: "Open to opportunities",
  education: {
    institution: 'UPN "Veteran" Jawa Timur',
    program: "Informatika",
  },
} as const;

/* -------------------------------------------------------------------------- */
/*  Navigation                                                                */
/* -------------------------------------------------------------------------- */

export type NavItem = {
  label: string;
  href: `#${string}`;
  id: string;
};

export const navItems: NavItem[] = [
  { label: "Work", href: "#work", id: "work" },
  { label: "Stack", href: "#stack", id: "stack" },
  { label: "About", href: "#about", id: "about" },
  { label: "Contact", href: "#contact", id: "contact" },
];

/* -------------------------------------------------------------------------- */
/*  Work                                                                      */
/* -------------------------------------------------------------------------- */

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  index: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  link?: ProjectLink;
  note?: string;
};

export const featuredProjects: Project[] = [
  {
    id: "nexcart",
    index: "01",
    name: "NexCart",
    category: "Open source · E-commerce",
    description:
      "An omnichannel e-commerce platform in active development — a C++23 Drogon REST API backed by MySQL and Redis, paired with React and TypeScript customer and admin frontends.",
    stack: ["C++23", "Drogon", "React", "TypeScript", "MySQL", "Redis", "Docker"],
    link: {
      label: "View repository",
      href: "https://github.com/zyphorzen/NexCart",
    },
  },
  {
    id: "kinikawak",
    index: "02",
    name: "Kinikawak",
    category: "Freelance · Client work",
    description:
      "A real-world freelance project built with a client — practical experience turning requirements into working software, outside the classroom.",
    stack: [],
    note: "Client project — source is not publicly available.",
  },
];

export const openSourceProjects: Project[] = [
  {
    id: "pahamin-ai",
    index: "03",
    name: "PahamIn AI",
    category: "Web app · TypeScript",
    description:
      "A mobile-first, accessible web app that turns complex documents into plain-language summaries, deadlines, and action checklists using Google Gemini.",
    stack: ["TypeScript", "React", "Vite", "Express", "Gemini API"],
    link: {
      label: "View repository",
      href: "https://github.com/zyphorzen/pahamin-ai",
    },
  },
  {
    id: "sidescroller",
    index: "04",
    name: "SideScrollerGame",
    category: "Game · C++",
    description:
      "A 2D side-scrolling game built with C++20 and SFML 3 — five levels, sprite animation, enemies, parallax backgrounds, and a complete menu flow.",
    stack: ["C++20", "SFML 3", "CMake"],
    link: {
      label: "View repository",
      href: "https://github.com/zyphorzen/SideScrollerGame",
    },
  },
  {
    id: "hollow-japan",
    index: "05",
    name: "The Hollow Japan",
    category: "Game · C++",
    description:
      "An open-world Japanese fantasy RPG in development, built on C++23 and SDL3 with a heavily tested simulation core.",
    stack: ["C++23", "SDL3", "CMake"],
    link: {
      label: "View repository",
      href: "https://github.com/zyphorzen/the-hollow-japan",
    },
  },
];

/* -------------------------------------------------------------------------- */
/*  Stack                                                                     */
/* -------------------------------------------------------------------------- */

export type TechGroup = {
  id: string;
  title: string;
  caption: string;
  items: string[];
};

export const techGroups: TechGroup[] = [
  {
    id: "frontend",
    title: "Interface",
    caption: "Interfaces that stay fast, clear, and accessible.",
    items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Server & data",
    caption: "APIs, services, and data models that hold up.",
    items: ["PHP", "Laravel", "Go", "Drogon"],
  },
  {
    id: "systems",
    title: "Systems & tools",
    caption: "Where I go when the problem gets closer to the metal.",
    items: ["C++", "Git", "Linux", "Docker"],
  },
];

/* -------------------------------------------------------------------------- */
/*  About                                                                     */
/* -------------------------------------------------------------------------- */

export const aboutFacts = [
  { label: "Name", value: "Muhammad Syamsu Niam" },
  { label: "Focus", value: "Fullstack & backend engineering" },
  { label: "Education", value: 'Informatika — UPN "Veteran" Jawa Timur' },
  { label: "Status", value: "Open to opportunities" },
] as const;

export const pathItems = [
  {
    id: "education",
    label: "Education",
    title: "Informatika",
    organization: 'UPN "Veteran" Jawa Timur',
    description:
      "Studying computer science — building a foundation in software engineering, algorithms, and computer systems.",
  },
  {
    id: "freelance",
    label: "Experience",
    title: "Freelance Developer",
    organization: "Kinikawak",
    description:
      "Worked directly with a client, turning requirements into working software and carrying the project through delivery.",
  },
  {
    id: "open-source",
    label: "Open source",
    title: "Builder & maintainer",
    organization: "GitHub — zyphorzen",
    description:
      "Building and sharing projects across fullstack web, backend services, and games — including NexCart, PahamIn AI, SideScrollerGame, and The Hollow Japan.",
  },
] as const;
