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

/* Résumé page content — mirrors public/resume.pdf word for word. */
export const resume = {
  headline: "UI/UX Designer | Product Designer | B2B & B2C Digital Products",
  summary:
    "UI/UX Designer with 3+ years of experience designing user-centered B2B and B2C web and mobile products across healthcare, IoT, HR technology, retail, and e-commerce. Experienced in complex business applications and SaaS-oriented workflows, including role-based dashboards, operational monitoring, employee self-service, and billing, as well as consumer shopping experiences. Skilled in end-to-end product design, user research, information architecture, wireframing, high-fidelity UI, interactive prototyping, usability testing, and developer handoff. Translate user needs and business requirements into intuitive, responsive digital experiences through cross-functional collaboration.",
  experience: [
    {
      role: "UI/UX Designer",
      company: "VVASAI Software Solutions",
      period: "Mar 2024 – May 2026",
      projects: [
        {
          name: "IoT Sensor Monitoring Platform",
          context: "Healthcare / IoT",
          bullets: [
            "Designed a mobile monitoring experience for 500+ hospital sensors, consolidating real-time sensor status and critical alerts into accessible workflows.",
            "Mapped monitoring and alert-handling user flows to improve visibility into sensor conditions and support timely issue response.",
          ],
        },
        {
          name: "Employee Management System (EMS)",
          context: "HRTech / B2B",
          bullets: [
            "Designed web and mobile workflows for attendance, leave, shifts, payroll, performance, and employee management across HR admin and employee roles.",
            "Structured information architecture, role-based navigation, and task flows to simplify multi-step HR operations and employee self-service.",
          ],
        },
        {
          name: "Point of Sale (POS) System",
          context: "Retail / B2B",
          bullets: [
            "Redesigned billing and inventory workflows for responsive web and mobile applications supporting multi-branch retail operations.",
            "Incorporated technician and stakeholder feedback to simplify high-frequency tasks and align interactions with business requirements.",
          ],
        },
        {
          name: "VVASAI Software Solutions Website",
          context: "Corporate Website",
          bullets: [
            "Designed the company website with responsive layouts, clear navigation, and organized content to present VVASAI Software Solutions and its services.",
          ],
        },
      ],
    },
    {
      role: "UI/UX Design Intern",
      company: "Design Monkeys",
      period: "Jan 2023 – Jan 2024",
      projects: [
        {
          name: null,
          context: null,
          bullets: [
            "Supported design of an IT consulting website, improving content organization and navigation with senior designer guidance.",
            "Designed a B2C fashion e-commerce mobile app concept, including the “Wear Now” shopping experience, user flows, wireframes, UI screens, and prototypes.",
          ],
        },
      ],
    },
  ],
  skills: [
    {
      label: "Product & UX",
      items:
        "User-Centered Design, User Research, Requirements Analysis, User Flows, Task Flows, Information Architecture, User Personas, Competitive Analysis, Wireframing, Prototyping, Interaction Design",
    },
    {
      label: "UI & Design Systems",
      items:
        "UI Design, Visual Design, Responsive Web Design, Mobile App Design, Design Systems, Components, Style Guides",
    },
    {
      label: "Testing & Delivery",
      items:
        "Usability Testing, User Feedback, Design Iteration, Stakeholder Collaboration, Developer Handoff, Design Documentation",
    },
    {
      label: "Product Context",
      items:
        "B2B Applications, B2C Experiences, SaaS-Oriented Workflows, Role-Based Interfaces, Dashboards, Healthcare, IoT, HRTech, Retail, E-commerce",
    },
  ],
  tools: [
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
  ],
} as const;
