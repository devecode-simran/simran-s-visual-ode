export type ProjectKind = "product" | "client";

export type ProjectPreview = "churn" | "mendit" | "finance";

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  company: string;
  period: string;
  impact: string;
  kind: ProjectKind;
  featured?: boolean;
  preview?: ProjectPreview;
  image?: string;
  gallery: string[];
  tags: string[];
  overview: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  /** Code and live demos. Only URLs that resolve to this work. */
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: "churn",
    title: "RetainIQ",
    subtitle: "Churn risk, revenue exposure, campaign simulator",
    company: "Product",
    period: "2025",
    kind: "product",
    featured: true,
    preview: "churn",
    gallery: [],
    tags: ["React", "TypeScript", "FastAPI", "PostgreSQL", "scikit-learn"],
    impact:
      "A retention workspace for quick-commerce: it scores customers for 30-day lapse risk, prices rupee exposure, and simulates coupon, delivery, and nudge campaigns before money is spent.",
    overview:
      "RetainIQ is a full-stack analytics product. The React workspace talks to a layered FastAPI service, PostgreSQL, and a calibrated scikit-learn churn model. Insights are ranked from live customer metrics, not a generic chat wrapper.",
    highlights: [
      "Time-respecting label: features at T−30 predict no order in the next 30 days, with calibrated probabilities and permutation importance.",
      "Revenue at risk in INR, plus a policy that maps risk drivers to coupons, delivery offers, or nudges.",
      "Campaign simulator compares baseline and projected retention, cost, net value, and ROI.",
      "Layered API (routers, services, core) with health checks and CORS for a separate frontend host.",
      "Analytics UI with a risk radar, customer 360, and explicit loading, empty, and error states.",
    ],
    metrics: [
      { label: "Book scored", value: "10k" },
      { label: "Horizon", value: "30 days" },
      { label: "Model", value: "Calibrated" },
    ],
    links: [
      { label: "GitHub", href: "https://github.com/devecode-simran/churn" },
      { label: "API repo", href: "https://github.com/devecode-simran/churn-api" },
    ],
  },
  {
    slug: "mendit",
    title: "Mendit",
    subtitle: "MediDash — quick-commerce pharmacy demo",
    company: "Product",
    period: "2025",
    kind: "product",
    featured: true,
    preview: "mendit",
    gallery: [],
    tags: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Tailwind CSS"],
    impact:
      "A Blinkit-style pharmacy flow: browse, cart, prescription upload, checkout, and tracking — with JWT accounts and a FastAPI backend. It is a portfolio demo, not a real pharmacy.",
    overview:
      "Mendit (MediDash) shows end-to-end product engineering: a typed React app, a layered FastAPI service, shared pricing rules, and an ops view. The UI is deployed on Vercel and the API is a separate Vercel project.",
    highlights: [
      "Customer and admin accounts, user-scoped orders, and a seeded catalogue.",
      "Shared pricing (free delivery and 5% off at ₹499) on the client and the server, covered by tests.",
      "Lazy routes, error boundaries, a real 404, and an HTTP client with timeouts.",
      "Prescription upload is UI-only — nothing is medically validated, and the app does not process payments.",
      "Product-metrics drawer (⌘K) writes events the admin dashboard can read.",
    ],
    metrics: [
      { label: "UI", value: "Vercel" },
      { label: "ETA", value: "18–25m" },
      { label: "Auth", value: "JWT" },
    ],
    links: [
      { label: "Vercel", href: "https://mendit.vercel.app" },
      { label: "GitHub", href: "https://github.com/devecode-simran/mendit" },
      { label: "API repo", href: "https://github.com/devecode-simran/mendit-api" },
      { label: "API", href: "https://mendit-api.vercel.app" },
    ],
  },
  {
    slug: "finance-tracker",
    title: "Finance Tracker",
    subtitle: "Accounts, budgets, goals, and analytics",
    company: "Product",
    period: "2025",
    kind: "product",
    featured: true,
    preview: "finance",
    gallery: [],
    tags: ["React", "TypeScript", "TanStack Query", "FastAPI", "PostgreSQL"],
    impact:
      "A personal finance app with JWT auth, transactions, budgets, savings goals, and charts. Server state stays in TanStack Query; session state stays in Zustand.",
    overview:
      "Finance Tracker is split into a React frontend and a FastAPI backend so each side can deploy on its own. Features are grouped by domain — auth, accounts, transactions, budgets, goals — instead of a single controllers folder.",
    highlights: [
      "Dashboard for balance, income, spend, budget progress, and recent transactions.",
      "Zod-checked environment variables so a missing API URL fails at startup instead of calling undefined.",
      "Backend layering per feature: router, service, repository, with Alembic migrations.",
      "Bearer access and refresh tokens, chosen so the SPA and API can live on different origins.",
      "Design tokens for a consistent neutral UI, with light and dark theme applied before first paint.",
    ],
    metrics: [
      { label: "UI state", value: "Query + Zustand" },
      { label: "API", value: "FastAPI" },
      { label: "Data", value: "Postgres" },
    ],
    links: [
      { label: "GitHub", href: "https://github.com/devecode-simran/finance-tracker-web" },
      { label: "API repo", href: "https://github.com/devecode-simran/finance-tracker-api" },
    ],
  },
  {
    slug: "frontend-crm",
    title: "High-Performance CRM Interface",
    subtitle: "Frontend Engineering & UI Systems",
    company: "Tech Up High",
    period: "2023 — 2025",
    kind: "client",
    image: "/images/project-crm.jpg",
    gallery: ["/images/project-crm.jpg", "/images/project-frontend.jpg"],
    tags: ["React.js", "TypeScript", "Tailwind CSS", "Core Web Vitals", "UI/UX"],
    impact:
      "Engineered lazy loading, code splitting, and React.memo for a 40%+ Lighthouse gain. Improved lead capture by 25% through polished form UX and real-time API sync.",
    overview:
      "A CRM-integrated product focused on fast interfaces, intuitive workflows, and measurable frontend performance — built for real users, not demos.",
    highlights: [
      "Built responsive React interfaces with clean component architecture and reusable patterns.",
      "Achieved 40%+ Lighthouse improvement via lazy loading, code splitting, and React.memo.",
      "Improved lead capture by 25% by refining form UX and real-time validation flows.",
      "Lifted organic SEO by 18% through metadata structure and Core Web Vitals optimization.",
      "Designed data-heavy views that stay readable, fast, and accessible under load.",
    ],
    metrics: [
      { label: "Lighthouse", value: "+40%" },
      { label: "Lead capture", value: "+25%" },
      { label: "SEO", value: "+18%" },
    ],
    links: [],
  },
  {
    slug: "realtime-product-ui",
    title: "Real-Time Product Dashboard",
    subtitle: "React UI & Component Systems",
    company: "Manentia AI",
    period: "2025 — Present",
    kind: "client",
    image: "/images/project-ui.jpg",
    gallery: ["/images/project-ui.jpg", "/images/hero-workspace.jpg"],
    tags: ["React.js", "Design Systems", "WebSockets", "Figma", "TypeScript"],
    impact:
      "Designed and shipped a real-time product interface with a reusable React component library — scaled to 300+ users with sub-1-second interactions and 15% higher dashboard engagement.",
    overview:
      "A production-grade real-time web product — pairing thoughtful UI craft with performant React architecture, component reuse, and live data experiences.",
    highlights: [
      "Built and maintained a reusable React component library adopted across multiple dashboards.",
      "Increased dashboard engagement by 15% through cleaner layouts, motion, and interaction design.",
      "Reduced UI-related production incidents by 20% with error boundaries and validation layers.",
      "Delivered real-time interfaces over WebSockets with sub-1-second response times.",
      "Collaborated with product and design to ship polished, scalable frontend features on tight timelines.",
    ],
    metrics: [
      { label: "Engagement", value: "+15%" },
      { label: "UI incidents", value: "−20%" },
      { label: "Response", value: "<1s" },
    ],
    links: [],
  },
  {
    slug: "payment-system",
    title: "Full-Stack Payment Experience",
    subtitle: "Interface Design & Backend Integration",
    company: "MCA Project",
    period: "2024",
    kind: "client",
    image: "/images/project-payment.jpg",
    gallery: ["/images/project-payment.jpg", "/images/project-frontend.jpg"],
    tags: ["React.js", "UI/UX", "Python", "MySQL", "REST APIs"],
    impact:
      "Crafted a secure payment and messaging flow end-to-end — from React UI to Python APIs — with relational data modeling for sub-100ms responses.",
    overview:
      "An end-to-end payment product with a focus on clear user flows, trustworthy UI patterns, and reliable real-time messaging under the hood.",
    highlights: [
      "Designed and built the full payment journey in React with responsive, accessible layouts.",
      "Implemented real-time messaging UX backed by Python services and MySQL.",
      "Modeled relational schemas with composite indexes for fast, predictable queries.",
      "Achieved sub-100ms API responses through frontend–backend performance tuning.",
    ],
    metrics: [
      { label: "Response", value: "<100ms" },
      { label: "Stack", value: "Full-stack" },
      { label: "Scope", value: "End-to-end" },
    ],
    links: [],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function featuredProjects() {
  return projects.filter((project) => project.featured);
}
