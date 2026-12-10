/**
 * Every word on the site lives here, so updating the portfolio never means
 * touching markup. In `bullets`, wrap a phrase in **double asterisks** to
 * render it bold (see components/RichText.tsx).
 */

export const profile = {
  firstName: "Shiwam",
  lastName: "Vishwakarma",
  initials: "SV",
  role: "Software Engineer — Full-Stack",
  location: "Gurugram, India",
  city: "Gurugram",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  current: "SDE 1 @ Adda247",
  experience: "3+ years",
  email: "beingsamvis@gmail.com",
  linkedin: "https://linkedin.com/in/beingsv/",
  github: "https://github.com/beingsv",
  description:
    "Full-stack engineer with 3+ years shipping production web apps end-to-end — React and Next.js interfaces, Node.js and Express services, real-time APIs and data.",
} as const;

export const nav = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export const marquee = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express",
  "MongoDB",
  "Redis",
  "Docker",
  "Kubernetes",
  "D3.js",
  "Tailwind CSS",
  "Redux Toolkit",
  "React Query",
  "Firebase",
  "MySQL",
  "Storybook",
];

export type Stat = { value: string; label: string; source: string };

export const stats: Stat[] = [
  {
    value: "90+",
    label: "Lighthouse scores from code-splitting and lean state management",
    source: "Adda247",
  },
  {
    value: "5K+",
    label: "Users on Google Calendar sync — OAuth, event sync and reminders",
    source: "Trigvent Solutions",
  },
  {
    value: "40%",
    label: "Faster content-to-live with a zero-downtime CMS for LearnR",
    source: "Adda247",
  },
  {
    value: "30%",
    label: "Faster delivery with Anthology, a multi-theme design system across 4 platforms",
    source: "Adda247",
  },
  {
    value: "14",
    label: "Production repos made agent-ready with CLAUDE.md and spec-driven workflows",
    source: "Adda247",
  },
  {
    value: "50%",
    label: "Less environment setup time through Docker and Kubernetes automation",
    source: "CloudEQ",
  },
];

export type Job = {
  id: string;
  company: string;
  title: string;
  period: string;
  location: string;
  bullets: string[];
};

export const jobs: Job[] = [
  {
    id: "adda247",
    company: "Adda247",
    title: "Software Development Engineer 1",
    period: "Aug 2025 — Present",
    location: "Gurugram, India",
    bullets: [
      "Own backend development for **PrepInsta** — Node.js and Express services and REST APIs that power core product features.",
      "Built a centralized **error-tracking platform** with a custom TypeScript SDK and a real-time SSE dashboard, grouping errors by fingerprint and tracking affected users.",
      "Launched a full-scale **CMS for LearnR** with zero-downtime publishing, cutting the content-to-live lifecycle by 40%.",
      "Resolved critical **P1 production incidents** through root-cause analysis, cutting recurring incidents by 25%.",
      "Engineered **Anthology**, a type-safe design language system on Atomic Design with token-driven, multi-theme engines — one brand across 4 platforms, 30% more velocity.",
      "Architected machine-readable docs (**CLAUDE.md**) across 14 production repos, with a spec-driven LLM coding-agent workflow that turns PRDs into reviewable implementations.",
    ],
  },
  {
    id: "trigvent",
    company: "Trigvent Solutions",
    title: "Software Engineer 1",
    period: "Dec 2024 — Aug 2025",
    location: "Mohali, India",
    bullets: [
      "Built the backend logic for a **dynamic pricing engine** with configurable rules (seasonality, exclusivity), computing quotes server-side and cutting quotation errors by 40%.",
      "Developed **REST APIs** with Node.js and Express for event management, pricing and calendar features, with RBAC across 3 user roles.",
      "Led a **multilingual event-management platform** in React and Material-UI, making admin workflows 25% more efficient.",
      "Integrated **Google Calendar sync** for 5K+ users — OAuth, event sync and automated reminders — reducing missed meetings by 25%.",
      "Reached **95+ Lighthouse scores** through code-splitting and efficient state management, lifting speed and SEO.",
    ],
  },
  {
    id: "cloudeq",
    company: "CloudEQ",
    title: "Software Engineer 1",
    period: "Mar 2023 — Dec 2024",
    location: "Chandigarh, India",
    bullets: [
      "Engineered a high-performance **shopping cart** with React and Redux Toolkit, raising engagement by 30% through optimized API handling and persistent cart storage.",
      "Streamlined containerization with **Docker and Kubernetes**, improving deployment reliability and halving environment setup time.",
      "Implemented **New Relic Command Centers** for real-time full-stack monitoring, reducing mean time to detection by 40%.",
      "Built **DevOps dashboards** tracking CI/CD pipelines and SonarQube checks, cutting deployment-related errors by 20%.",
    ],
  },
];

export type Project = {
  id: "logger" | "commerce";
  number: string;
  category: string;
  name: string;
  bullets: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    id: "logger",
    number: "01",
    category: "Observability",
    name: "Logger Management System",
    bullets: [
      "Custom TypeScript SDK capturing exceptions, failed requests and session data for real-time debugging.",
      "Fingerprint-based grouping with regression detection that reopens recurring issues.",
      "Live analytics dashboard on React and Recharts, fed by Server-Sent Events and MongoDB aggregation.",
      "High-throughput ingestion on MongoDB Time-Series, with API-key auth and automated retention.",
    ],
    stack: ["React", "Node.js", "TypeScript", "MongoDB", "SSE"],
  },
  {
    id: "commerce",
    number: "02",
    category: "Commerce",
    name: "Wholesale E-commerce",
    bullets: [
      "Separate user and admin apps with role-based access control.",
      "Dynamic pricing, cross-item stock validation and automated quotations for high-volume orders.",
      "Admin dashboard for catalog management, user approvals and publish/unpublish lifecycle.",
      "React Query for server state; Joi validation, Helmet and rate limiting for high availability on Vercel.",
    ],
    stack: ["React", "Node.js", "MongoDB", "React Query", "Ant Design", "Vercel"],
  },
];

/** Illustrative lines for the Logger card's animated feed. */
export const logLines = [
  { level: "ERR", text: "TypeError at /checkout · fp:a91f → grouped" },
  { level: "SSE", text: "stream → dashboard · live" },
  { level: "WRN", text: "POST /api/orders 429 · rate limited" },
  { level: "ERR", text: "regression detected · issue reopened" },
  { level: "OK", text: "batch ingested → time-series" },
  { level: "ERR", text: "unhandled rejection · fp:7c02 → grouped" },
] as const;

export const skills = [
  { label: "Languages", items: ["JavaScript", "TypeScript", "HTML", "CSS"] },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Redux Toolkit", "React Query", "Tailwind CSS", "D3.js", "Material-UI", "Storybook"],
  },
  {
    label: "Backend / DevOps",
    items: ["Node.js", "Express.js", "Docker", "Kubernetes", "Firebase", "MongoDB", "MySQL", "Redis"],
  },
  { label: "Tools", items: ["Git / GitHub", "New Relic", "Vitest", "Figma", "Kiro", "Claude"] },
];

export const education = [
  {
    school: "Chandigarh University",
    degree: "Master of Computer Applications",
    years: "2021 — 2023",
    place: "Punjab, India",
  },
  {
    school: "School of Management Sciences",
    degree: "Bachelor of Computer Applications",
    years: "2018 — 2021",
    place: "Varanasi, India",
  },
];

export const certifications = [
  { name: "New Relic Partner — Practitioner", issuer: "New Relic", date: "June 2024" },
  { name: "New Relic Partner — Advanced Practitioner", issuer: "New Relic", date: "June 2024" },
];
