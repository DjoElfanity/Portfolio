import {
  Code2,
  Database,
  Globe,
  Layers,
  GitBranch,
  Users,
  Briefcase,
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
} from "lucide-react";

export const personalInfo = {
  name: "Jad Elfanity",
  title: "Full-Stack Software Engineer",
  email: "jadfanity22@gmail.com",
  phone: "+212 644 071 8887",
  location: "Casablanca, Morocco",
  linkedin: "https://www.linkedin.com/in/jad-elfanity-b1213925a/",
  github: "https://github.com/DjoElfanity",
  summary:
    "Full-Stack Software Engineer with 2+ years of experience in modern web development, combining React/Node.js expertise with backend architecture and agile leadership. Proven track record in developing e-commerce platforms, examination systems, and real-time applications. Currently expanding expertise in Next.js and TypeScript for modern full-stack development.",
};

export const experiences = [
  {
    title: "Software Engineer",
    company: "Akkodis / Lectra",
    location: "Casablanca, Morocco",
    period: "Feb 2024 - Today",
    description:
      "Developed and maintained PLM platforms for Lectra. Evolved into Scrum Master role, facilitating agile ceremonies. Promoted to Product Owner for two projects (Auchan and Nelly).",
    technologies: ["MongoDB", "JavaScript", "Lodash", "Agile/Scrum" , "Jsreport" , "Product Owner"],
  },
  {
    title: "Freelance E-commerce Developer",
    company: "Mobile Store",
    location: "Casablanca, Morocco",
    period: "Nov 2025 - Jan 2026",
    description:
      "Developed a complete e-commerce website for Mobile Store using Shopify platform and Liquid templating language. Managed end-to-end project delivery through 3 agile sprints. Maintained the codebase using GitHub for version control, history tracking, and safe rollbacks.",
    technologies: ["ShopiShopify Theme Development", "Liquid", "GitHub" , "Javascript" , "SEO e-commerce" , ],
  },
  {
    title: "Freelance Software Developer",
    company: "Share and Act",
    location: "Casablanca, Morocco",
    period: "Mar 2023 - Jun 2023",
    description:
      "Developed an online examination platform for TCF Canada certification. Implemented full-stack features for exam management and user assessment functionalities.",
    technologies: ["ReactJS", "MongoDB", "JavaJEE", "Microservices"],
  },
  {
    title: "Software Development Intern",
    company: "HGS",
    location: "Casablanca, Morocco",
    period: "Feb 2023 - Jun 2023",
    description:
      "Developed a video conference project using ReactJS, MongoDB, and JavaJEE. Implemented real-time communication features and user interface components.",
    technologies: ["ReactJS", "MongoDB", "JavaJEE", "WebRTC"],
  },
];

export const skills = [
  {
    category: "Frontend",
    icon: Code2,
    items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Backend",
    icon: Database,
    items: ["Node.js", "MongoDB", "JavaJEE", "REST APIs", "SignalR"],
  },
  {
    category: "Tools & DevOps",
    icon: GitBranch,
    items: ["Git/GitHub", "Shopify/Liquid", "VS Code"],
  },
  {
    category: "Soft Skills",
    icon: Users,
    items: ["Scrum Master", "Product Owner", "Agile", "Team Leadership"],
  },
];

export const projects = [
  {
    title: "E-commerce Mobile Store",
    description:
      "Complete e-commerce solution built with Shopify and Liquid templating. Features product catalog, cart functionality, and payment integration.",
    technologies: ["Shopify", "Liquid", "CSS", "JavaScript"],
    image: "/projects/ecommerce.jpg",
    link: "#",
  },
  {
    title: "TCF Canada Exam Platform",
    description:
      "Online examination platform for TCF Canada certification with exam management, timer, scoring, and user progress tracking.",
    technologies: ["React", "MongoDB", "JavaJEE", "REST API"],
    image: "/projects/exam.jpg",
    link: "#",
  },
  {
    title: "Video Conference App",
    description:
      "Real-time video conferencing solution with WebRTC, screen sharing, and chat functionality for enterprise use.",
    technologies: ["React", "WebRTC", "MongoDB", "Socket.io" ],
    image: "/projects/video.jpg",
    link: "#",
  },
  {
    title: "PLM Platform (Lectra)",
    description:
      "Product Lifecycle Management platform for fashion industry. Managed sprints and delivered features for major clients like Auchan.",
    technologies: ["JavaScript", "MongoDB", "Lodash", "Agile"  ,"Jsreport"],
    image: "/projects/plm.jpg",
    link: "#",
  },
];

export const education = [
  {
    degree: "Engineering Degree in Computer Science",
    school: "University of Mundiapolis Casablanca",
    period: "2022 - 2024",
  },
  {
    degree: "First Year Engineering Cycle - Computer Science",
    school: "International University of Rabat (UIR)",
    period: "2021 - 2022",
  },
  {
    degree: "Preparatory Cycle - Computer Engineering",
    school: "International University of Rabat (UIR)",
    period: "2019 - 2021",
  },
];

export const languages = [
  { name: "French", level: 5 },
  { name: "English", level: 4 },
  { name: "Arabic", level: 4 },
];

export const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];
