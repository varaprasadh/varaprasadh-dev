export const SITE_TITLE = 'varaprasadh.dev';
export const SITE_DESCRIPTION = 'Associate Software Architect and AI engineer. Building agentic systems and enterprise platforms, from design to deployment.';

export const SOCIAL_LINKS = {
  github: 'https://github.com/varaprasadh',
  twitter: 'https://twitter.com/consious_coder',
  linkedin: 'https://www.linkedin.com/in/varaprasadh',
};

export type Project = {
  title: string;
  desc: string;
  /** omit for internal/private work — the row renders without a link */
  url?: string;
  /** short label shown as a pill, e.g. "Now", "Featured", "Hackathon winner" */
  badge?: string;
  /** featured side project gets the big card on the homepage */
  featured?: boolean;
  /** short feature chips, shown on featured cards */
  tags?: string[];
};

export const PROFESSIONAL_PROJECTS: Project[] = [
  {
    title: "Fleetenable",
    desc: "Fleet management platform. Currently building Able — the AI engine powering fleet intelligence and automation.",
    url: "https://fleetenable.com/",
    badge: "Now",
  },
  {
    title: "StackEnable · Digital Warehouse",
    desc: "3D digital twin for the StackEnable WMS — 2D blueprint editor, interactive rack-and-bin view in Three.js, inventory search, dock-to-bin travel paths, and barcode labels, embedded via a JS SDK.",
  },
  {
    title: "PGT Services",
    desc: "Built the platform from foundation — load board, rating, BOL generation.",
    url: "https://www.pgt-services.com/",
  },
  {
    title: "Uber Freight × Transplace",
    desc: "Logistics solutions for managing supply chain and transportation.",
    url: "https://www.uberfreight.com/",
  },
  {
    title: "Becker Logistics",
    desc: "Rating engine that streamlines pricing team's rating and bidding workflows.",
    url: "https://www.beckerlogistics.com/",
  },
  {
    title: "Blended Sense",
    desc: "Media production platform for brands and agencies to create content at scale.",
    url: "https://www.blendedsense.com/",
  },
  {
    title: "Leverage",
    desc: "Automated end-to-end supply chain visibility across purchase orders, shipments, and inventory.",
    url: "https://www.tryleverage.ai/",
  },
];

export const PERSONAL_PROJECTS: Project[] = [
  {
    title: "Sparkly",
    desc: "Your Chrome new tab, finally at full power. Universal search across tabs, history, and the web. Google Workspace integration, tab manager, dev news feed, launchpad — all in one free extension.",
    url: "https://sparklytab.dev",
    badge: "Featured",
    featured: true,
    tags: ["Universal search", "Tab manager", "Google Workspace", "Feed hub", "Launchpad"],
  },
  {
    title: "Packify",
    desc: "3D container load planner that solves the bin packing problem and visualizes every load in the browser.",
    url: "https://github.com/varaprasadh/Packify",
    badge: "Hackathon winner",
  },
  {
    title: "AlienBook",
    desc: "Open-source social platform: posts and re-shares, reactions, threaded comments, and activity notifications.",
    url: "https://github.com/varaprasadh/Alienbook",
  },
  {
    title: "Chain Reaction 3D",
    desc: "The classic strategy game in 3D. Explosions cascade across the board with BFS, rendered in Three.js.",
    url: "https://github.com/varaprasadh/ChainReaction-web-algorithm",
  },
];

export type SkillGroup = { label: string; items: string[] };

export const SKILLS: SkillGroup[] = [
  { label: "AI", items: ["Agentic systems", "RAG", "LLM tooling", "Agent-to-agent (A2A)", "Prompt & eval design"] },
  { label: "Backend", items: ["Node.js", "Java · Spring Boot", "Python", "GraphQL", "Rust"] },
  { label: "Frontend & apps", items: ["TypeScript", "React · Next.js", "Vue", "React Native", "Electron", "Browser extensions"] },
  { label: "Cloud & data", items: ["Google Cloud", "Docker", "CI/CD", "PostgreSQL", "MongoDB"] },
];

export type Certification = { title: string; issued: string; until: string; expired?: boolean; url?: string };

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Google Cloud Professional Cloud Architect",
    issued: "Mar 2025",
    until: "Mar 2027",
    url: "https://www.credly.com/badges/8be11753-a2f8-4483-8c1d-7dc36de93a2e",
  },
  { title: "Google Cloud Professional Cloud Developer", issued: "Apr 2022", until: "Apr 2024", expired: true },
];
