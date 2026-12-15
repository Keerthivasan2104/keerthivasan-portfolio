export const site = {
  name: "Keerthivasan Annadurai",
  shortName: "Keerthivasan",
  role: "UI/UX Designer",
  disciplines: "UI/UX Designer · HRTech, SaaS & B2B",
  tagline: "I design complex enterprise products that people can actually use.",
  description:
    "UI/UX designer with 3+ years simplifying role-based enterprise workflows across HRTech, healthcare IoT, and retail. Case studies in IoT monitoring and point-of-sale systems.",
  email: "keerthivasanuix@gmail.com",
  phone: "+91 8778748084",
  phoneHref: "+918778748084",
  location: "Thanjavur, Tamil Nadu, India",
  // TODO: add your LinkedIn profile URL
  linkedin: "https://www.linkedin.com/in/keerthivasan-annadurai",
  // TODO: update once you pick your final Vercel project name
  url: "https://keerthivasan-portfolio-ten.vercel.app",
  availability: "Available for New Opportunities",
  resume: "/resume.pdf",
} as const;

export const nav = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "work", label: "Work", href: "/#work" },
  { id: "about", label: "About", href: "/#about" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;

export type SectionId = (typeof nav)[number]["id"];

export const footerNav = [
  { label: "Home", href: "/#home" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

export const processSteps = [
  {
    title: "Discover",
    body: "Understand the business goal, the constraints, and the people who will actually use the thing.",
  },
  {
    title: "Define",
    body: "Turn messy requirements into flows, information architecture, and role-based logic.",
  },
  {
    title: "Design",
    body: "Wireframes into high-fidelity UI, with a system behind it so it stays consistent.",
  },
  {
    title: "Validate",
    body: "Test with real users, watch where they hesitate, then iterate on what broke.",
  },
  {
    title: "Handoff",
    body: "Annotated specs, states, and documentation developers can build from without guessing.",
  },
] as const;

export const experience = [
  {
    company: "VVASAI Software Solutions",
    role: "UI/UX Designer",
    period: "Mar 2024 — May 2026",
    location: "Thanjavur, India",
    summary:
      "Designed web and mobile products for healthcare, HR, and retail. Focused on simplifying complex, role-based workflows and improving usability across multi-branch operations.",
    highlights: [
      "IoT sensor monitoring for 500+ hospital sensors",
      "Employee management system for HR admins and employees",
      "Point-of-sale and inventory across multiple retail branches",
      "Corporate website design and content structure",
    ],
  },
  {
    company: "Design Monkeys",
    role: "UI/UX Design Intern",
    period: "Jan 2023 — Jan 2024",
    location: "Remote",
    summary:
      "Worked on a consulting website and a B2C fashion shopping app, improving navigation, content structure, and the overall shopping experience.",
    highlights: [
      "IT consulting website navigation and content organization",
      "B2C fashion e-commerce app concept and flows",
    ],
  },
] as const;

export const skillGroups = [
  {
    title: "Product & UX",
    items: [
      "User-Centered Design",
      "User Research",
      "Requirements Analysis",
      "User Flows",
      "Information Architecture",
      "Personas",
      "Competitive Analysis",
      "Wireframing",
      "Interactive Prototyping",
      "Interaction Design",
    ],
  },
  {
    title: "UI & Design Systems",
    items: [
      "High-Fidelity UI",
      "Visual Design",
      "Responsive Web Design",
      "Mobile App Design",
      "Design Systems",
      "Reusable Components",
      "Style Guides",
    ],
  },
  {
    title: "Testing & Delivery",
    items: [
      "Usability Testing",
      "User Feedback",
      "Design Iteration",
      "Stakeholder Collaboration",
      "Developer Handoff",
      "Design Documentation",
    ],
  },
  {
    title: "Context",
    items: [
      "HRTech",
      "B2B & B2C",
      "SaaS Workflows",
      "Role-Based Interfaces",
      "Dashboards",
      "Healthcare & IoT",
      "Retail & E-commerce",
    ],
  },
] as const;

export const tools = [
  "Figma",
  "FigJam",
  "Figma Make",
  "Adobe XD",
  "Illustrator",
  "Photoshop",
  "Framer",
  "Google Stitch",
  "Uizard",
  "ChatGPT",
  "Claude",
  "Gemini",
  "HTML",
  "CSS",
  "VS Code",
  "Git",
  "GitHub",
] as const;

export const education = {
  degree: "Bachelor of Bank Management (BBM)",
  school: "AVASC Arts & Science College, Thanjavur",
  period: "2017 — 2020",
} as const;

/* Résumé page content — mirrors the PDF, kept in one place. */
export const resumeSummary =
  "UI/UX designer with 3+ years of experience turning complex, role-based enterprise products into clear interfaces across HRTech, healthcare IoT, and retail. I work from research and requirements through high-fidelity UI, design systems, and developer handoff — with a bias for making complicated things feel obvious.";

export const resumeSkills = [
  {
    label: "Design",
    items: [
      "UI/UX Design",
      "Design Systems",
      "Responsive Web Design",
      "Mobile App Design",
      "Interactive Prototyping",
      "Visual Design",
    ],
  },
  {
    label: "Research and strategy",
    items: [
      "User Research",
      "User Flows",
      "Information Architecture",
      "Usability Testing",
      "Requirements Analysis",
      "Personas",
    ],
  },
  {
    label: "Front-end",
    items: ["HTML", "CSS"],
  },
  {
    label: "Tools",
    items: [
      "Figma",
      "FigJam",
      "Adobe XD",
      "Illustrator",
      "Photoshop",
      "Framer",
      "Google Stitch",
      "Claude",
      "ChatGPT",
    ],
  },
] as const;
