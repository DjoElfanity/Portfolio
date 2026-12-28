import {
  Code2,
  Database,
  Kanban,
  Layers,
  Medal,
  PackageCheck,
  Star,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export const personalInfo = {
  name: "Jad Elfanity",
  title: "Full-Stack Software Engineer",
  roles: ["Product Owner", "Scrum Master"],
  email: "jadfanitypro@gmail.com",
  phone: "+212 6 44 07 18 87",
  location: "Casablanca, Morocco",
  linkedin: "https://www.linkedin.com/in/jadelfanity",
  github: "https://github.com/DjoElfanity",
  summary:
    "On assignment at Lectra since February 2024, I combine software development, Product Ownership and the Scrum Master role on PLM projects for Auchan, Nelly, Burberry, Stuart Peters and IKS.",
};

export type Achievement = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const achievements: Achievement[] = [
  {
    title: "Fast progression at Lectra",
    description:
      "From work-study to a permanent contract, Scrum Master in 6 months, Product Owner in 1 year.",
    icon: TrendingUp,
  },
  {
    title: "Nelly delivered on time",
    description: "PLM rollout led as Product Owner.",
    icon: PackageCheck,
  },
  {
    title: "IKS, top client rating",
    description:
      "Highest score for project management in client-rated project reviews.",
    icon: Star,
  },
  {
    title: "Top of my class",
    description: "Ranked first in my graduating class.",
    icon: Medal,
  },
];

export type Experience = {
  title: string;
  company: string;
  note?: string;
  location: string;
  period: string;
  highlights: string[];
  missions?: { name: string; role: string; description: string }[];
  technologies: string[];
};

export const experiences: Experience[] = [
  {
    title: "Software Engineer, Product Owner & Scrum Master",
    company: "Akkodis, for Lectra",
    note: "Freelance via IN-CTECH (umbrella company) since Nov 2026 · Permanent contract with Akkodis from Feb 2024 to Oct 2026",
    location: "Casablanca, Morocco",
    period: "Feb 2024 – Present",
    highlights: [
      "Rollout and configuration of the Lectra Kubix Link PLM solution for international fashion and retail brands, including development on the in-house library and its APIs.",
    ],
    missions: [
      {
        name: "Auchan",
        role: "Product Owner, CSO (Customer Service Offer)",
        description:
          "Managing the maintenance contract, follow-up with subsidiaries, change estimates and backlog management. Only engineer based in Morocco on the project.",
      },
      {
        name: "Nelly",
        role: "Product Owner",
        description:
          "Led the PLM rollout through to delivery, completed on time.",
      },
      {
        name: "Stuart Peters and IKS",
        role: "Product Owner",
        description:
          "Led two projects, from estimation to backlog management. IKS received the top client rating for project management.",
      },
      {
        name: "Burberry",
        role: "Backup Product Owner",
        description: "Standing in for the Product Owner when absent.",
      },
      {
        name: "Agile delivery",
        role: "Scrum Master",
        description:
          "Set up agile delivery in Jira (backlog, sprints, tracking) and facilitated dailies, sprint plannings, reviews, retrospectives and Scrum of Scrums.",
      },
    ],
    technologies: ["Lectra Kubix Link", "JavaScript", "MongoDB", "Lodash", "Jira"],
  },
  {
    title: "Freelance Full-Stack Web Developer",
    company: "FBR Cables",
    location: "Casablanca, Morocco",
    period: "Feb 2026 – May 2026",
    highlights: [
      "Designed and developed fbrcables.com for a Moroccan fibre optic cable manufacturer.",
      "Bilingual French / English website (product catalogue, quote requests, contact, news), delivered in 3 months from design to launch.",
    ],
    technologies: ["Next.js", "Supabase", "Tailwind CSS"],
  },
  {
    title: "Freelance E-commerce Developer",
    company: "Mobile Store",
    location: "Casablanca, Morocco",
    period: "Nov 2025 – Jan 2026",
    highlights: [
      "Built a complete e-commerce website for a mobile phone store.",
      "Managed the project end to end in 3 sprints, from planning to client delivery.",
    ],
    technologies: ["Shopify", "Liquid", "Git", "GitHub"],
  },
  {
    title: "Freelance Software Developer",
    company: "Share and Act",
    location: "Casablanca, Morocco",
    period: "Mar 2023 – Jun 2023",
    highlights: [
      "Developed an online exam platform for the TCF Canada certification, covering exam management and candidate assessment.",
    ],
    technologies: ["React", "MongoDB", "Java EE"],
  },
  {
    title: "Software Developer (work-study)",
    company: "HGS",
    location: "Casablanca, Morocco",
    period: "Feb 2023 – Jun 2023",
    highlights: [
      "Developed an internal video conferencing application, including real-time communication and interface components.",
    ],
    technologies: ["React", "MongoDB", "Java EE"],
  },
];

export const internships = [
  {
    title: "End-of-year Intern",
    company: "SYNERGIX SARL",
    location: "Casablanca",
    period: "Jun 2022 – Aug 2022",
    description: "Automated report generation with N8N.",
  },
  {
    title: "Observation Intern",
    company: "Bank of Africa",
    location: "Casablanca",
    period: "Jun 2021 – Jul 2021",
    description: "Banking processes and SQL queries (Transact-SQL).",
  },
];

export const skills: { category: string; icon: LucideIcon; items: string[] }[] = [
  {
    category: "Development",
    icon: Code2,
    items: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "API development",
      "Java EE",
      "Lodash",
      "Tailwind CSS",
      "Shopify / Liquid",
    ],
  },
  {
    category: "Product Management & Agile",
    icon: Kanban,
    items: [
      "Jira",
      "Product Owner",
      "Scrum Master",
      "Backlog management",
      "Prioritisation",
      "Project estimation",
      "Sprint planning",
      "Sprint review",
      "Retrospective",
      "Scrum of Scrums",
      "Client relations",
    ],
  },
  {
    category: "PLM",
    icon: Layers,
    items: [
      "Lectra Kubix Link",
      "PLM rollout",
      "PLM configuration",
      "Application maintenance",
    ],
  },
  {
    category: "Databases & Tools",
    icon: Database,
    items: ["MongoDB", "Supabase", "SQL (Transact-SQL)", "Git", "GitHub"],
  },
];

export type Project = {
  title: string;
  client: string;
  description: string;
  technologies: string[];
  link?: { href: string; label: string };
};

export const projects: Project[] = [
  {
    title: "Company website & catalogue",
    client: "FBR Cables",
    description:
      "Bilingual French / English website for a Moroccan fibre optic cable manufacturer, with product catalogue, quote requests, contact and news.",
    technologies: ["Next.js", "Supabase", "Tailwind CSS"],
    link: { href: "https://fbrcables.com", label: "fbrcables.com" },
  },
  {
    title: "E-commerce store",
    client: "Mobile Store",
    description:
      "Complete e-commerce website for a mobile phone store, delivered in 3 sprints.",
    technologies: ["Shopify", "Liquid", "GitHub"],
  },
  {
    title: "TCF Canada exam platform",
    client: "Share and Act",
    description:
      "Online exam platform for the certification, with exam management and candidate assessment.",
    technologies: ["React", "MongoDB", "Java EE"],
  },
  {
    title: "Video conferencing app",
    client: "HGS",
    description:
      "Internal video conferencing tool with real-time communication.",
    technologies: ["React", "MongoDB", "Java EE"],
  },
];

export const education = [
  {
    degree: "Engineering Degree in Computer Science",
    school: "Mundiapolis University, Casablanca",
    period: "2022 – 2024",
  },
  {
    degree: "Preparatory cycle and first year of engineering, Computer Science",
    school: "International University of Rabat (UIR)",
    period: "2019 – 2022",
  },
  {
    degree: "Baccalaureate in Physical Sciences",
    school: "Val d’Anfa, Casablanca",
    period: "2019",
  },
];

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "French", level: "Fluent" },
  { name: "English", level: "Professional" },
];

export const interests = [
  "Martial arts",
  "Artificial intelligence",
  "Content creation",
];

export const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];
