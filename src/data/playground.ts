export interface PlaygroundItem {
  id: string;
  title: string;
  type: string;
  status: "EXPERIMENT" | "BUILDING" | "TESTING" | "ARCHIVED";
  description: string;
  date: string;
  tags: string[];
  externalUrl?: string;
  notes?: string;
}

export const playgroundItems: PlaygroundItem[] = [
  {
    id: "crawler-signals",
    title: "Headless Content Signal Extractor",
    type: "AI & Market Automation",
    status: "TESTING",
    description: "Automated Playwright script tracking competitor landing page messaging shifts and CTA changes across UAE enterprise domains in real time.",
    date: "Feb 2026",
    tags: ["Python", "Playwright", "Supabase", "Text Embeddings"],
    notes: "Evaluating sentiment drift across B2B SaaS positioning."
  },
  {
    id: "narrative-deck-parser",
    title: "Deck Hook & Pacing Auditor",
    type: "Content Strategy Tool",
    status: "BUILDING",
    description: "Internal heuristic script assessing executive presentation decks for narrative drag, redundant slide density, and clarity of thesis.",
    date: "Jan 2026",
    tags: ["LLM Prompting", "Visual Hierarchy", "Pacing"],
    notes: "Stress-testing against B2B sales decks."
  },
  {
    id: "attention-heatmap-sandbox",
    title: "Micro-Hook Attention Simulator",
    type: "Creator Psychology",
    status: "EXPERIMENT",
    description: "Interactive visual tool testing thumbnail color contrast and visual focal points under simulated 0.5-second scroll speeds.",
    date: "Nov 2025",
    tags: ["Canvas API", "Eye-Tracking Heuristics", "YouTube"],
    notes: "Synthesized from 760K+ organic impressions."
  },
  {
    id: "sme-segmentation-matrix",
    title: "550K SME Cluster Explorer",
    type: "Market Intelligence",
    status: "ARCHIVED",
    description: "Exploratory clustering model grouping UAE trade-license registries by digital maturity, ad-spend indicators, and software adoption readiness.",
    date: "Sep 2025",
    tags: ["Pandas", "Clustering", "GTM TAM Analysis"],
    notes: "Informed the Revent AI Labs enterprise GTM thesis."
  }
];
