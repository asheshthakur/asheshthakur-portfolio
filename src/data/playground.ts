export interface PlaygroundItem {
  id: string;
  title: string;
  type: string;
  status: "LIVE SYSTEM" | "INTERNAL TOOL" | "AUTOMATION";
  description: string;
  date: string;
  tags: string[];
  githubUrl: string;
  image?: string;
  notes?: string;
  hypothesis?: string;
  howItWorks?: string[];
}

export const playgroundItems: PlaygroundItem[] = [
  {
    id: "lucidmediax-prospecting",
    title: "LucidMediax Growth Intelligence",
    type: "B2B Prospecting & Lead Engine",
    status: "INTERNAL TOOL",
    description: "Dedicated sales intelligence and client acquisition platform built for LucidMediax to identify and qualify paying digital marketing clients across Dubai (UAE) and India.",
    date: "Nov 2026",
    tags: ["JavaScript", "Lead Intelligence", "UAE & India", "Zero-Cost Stack"],
    githubUrl: "https://github.com/asheshthakur/lucidmediax-prospecting",
    image: "/assets/builds/lucidmediax-prospecting.png",
    notes: "Built to replace manual prospect research with repeatable local qualification workflows.",
    hypothesis: "Consistent outbound client acquisition improves when lead discovery, qualification, and outreach prep live in one lightweight tool.",
    howItWorks: [
      "Collects and structures local business prospect signals across Dubai and India.",
      "Qualifies leads against digital marketing readiness criteria.",
      "Prepares actionable outreach context for agency pitching."
    ]
  },
  {
    id: "revent-task-workspace",
    title: "VEYA: Work & Task Workspace",
    type: "Operations & Team SaaS",
    status: "LIVE SYSTEM",
    description: "Multi-tenant internal task, finance, and operational work management platform engineered for modern teams and distributed organizations.",
    date: "Oct 2026",
    tags: ["Next.js", "TypeScript", "Cloudflare Workers", "Cloudflare D1"],
    githubUrl: "https://github.com/asheshthakur/revent-task-workspace",
    image: "/assets/builds/veya-dashboard.png",
    notes: "Runs on serverless edge infrastructure (Cloudflare Workers + D1) with zero mandatory monthly hosting cost.",
    hypothesis: "Small teams move faster when task tracking, work management, and basic finance live in one fast, distraction-free workspace.",
    howItWorks: [
      "Built with Next.js App Router, Tailwind CSS, and stateless JWT session authentication.",
      "Deployed on Cloudflare Workers with Cloudflare D1 edge SQLite storage.",
      "Supports multi-tenant team workspaces and real-time session presence."
    ]
  },
  {
    id: "revent-content-intel",
    title: "Revent Content Intelligence",
    type: "Competitive Intelligence & Automation",
    status: "AUTOMATION",
    description: "Automated daily competitive content tracker and rolling 7-day content calendar system built for Revent AI Lab across UAE, KSA, and Egypt SME benchmarks.",
    date: "Sep 2026",
    tags: ["Python", "Playwright", "GitHub Actions", "Supabase"],
    githubUrl: "https://github.com/asheshthakur/revent-content-intel",
    image: "/assets/builds/revent-content-intel.png",
    notes: "Scheduled daily via GitHub Actions on zero-paid-API infrastructure.",
    hypothesis: "Content strategy becomes sharper when daily competitor social signals and trend shifts automatically feed into a rolling 7-day calendar.",
    howItWorks: [
      "Automated Playwright & trend scrapers run every 24 hours via GitHub Actions.",
      "Snapshot metrics are stored in Supabase Postgres for historical comparison.",
      "Surfaces competitor benchmarking and rolling 7-day content calendar recommendations."
    ]
  }
];
