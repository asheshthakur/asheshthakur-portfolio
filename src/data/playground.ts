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
  hypothesis?: string;
  howItWorks?: string[];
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
    notes: "Evaluating sentiment drift across B2B SaaS positioning.",
    hypothesis: "When B2B teams quietly rewrite their hero headlines or primary CTAs, it usually signals an ICP pivot weeks before any public announcement.",
    howItWorks: [
      "Scheduled headless browser snapshots capture clean DOM copy from target enterprise domains.",
      "Text embeddings compare week-over-week positioning changes against baseline snapshots.",
      "Filtered diffs are logged to Supabase for rapid competitive intelligence review."
    ]
  },
  {
    id: "narrative-deck-parser",
    title: "Deck Hook & Pacing Auditor",
    type: "Content Strategy Tool",
    status: "BUILDING",
    description: "Internal heuristic script assessing executive presentation decks for narrative drag, redundant slide density, and clarity of thesis.",
    date: "Jan 2026",
    tags: ["LLM Prompting", "Visual Hierarchy", "Pacing"],
    notes: "Stress-testing against B2B sales decks.",
    hypothesis: "Most B2B decks lose the room by slide 4 not because the product is weak, but because the problem statement takes too long to land.",
    howItWorks: [
      "Parses slide-by-slide copy density and structural transitions across pitch decks.",
      "Flags consecutive text-heavy slides where narrative momentum drops.",
      "Scores each section against a clear problem-to-proof arc."
    ]
  },
  {
    id: "attention-heatmap-sandbox",
    title: "Micro-Hook Attention Simulator",
    type: "Creator Psychology",
    status: "EXPERIMENT",
    description: "Interactive visual tool testing thumbnail color contrast and visual focal points under simulated 0.5-second scroll speeds.",
    date: "Nov 2025",
    tags: ["Canvas API", "Eye-Tracking Heuristics", "YouTube"],
    notes: "Synthesized from 760K+ organic impressions.",
    hypothesis: "If a viewer cannot parse the emotional hook and focal subject within 500ms at mobile feed scale, packaging optimization is the bottleneck.",
    howItWorks: [
      "Renders candidate thumbnails at realistic mobile feed dimensions alongside neutral feed clutter.",
      "Applies brief 500ms flash-exposure and contrast checks to test instant readability.",
      "Highlights competing focal points that dilute click intent."
    ]
  },
  {
    id: "sme-segmentation-matrix",
    title: "550K SME Cluster Explorer",
    type: "Market Intelligence",
    status: "ARCHIVED",
    description: "Exploratory clustering model grouping UAE trade-license registries by digital maturity, ad-spend indicators, and software adoption readiness.",
    date: "Sep 2025",
    tags: ["Pandas", "Clustering", "GTM TAM Analysis"],
    notes: "Informed the Revent AI Labs enterprise GTM thesis.",
    hypothesis: "Broad TAM counts hide massive variance in digital readiness; clustering by observable digital footprint reveals which SMEs can actually adopt AI workflows.",
    howItWorks: [
      "Normalized trade-license registry attributes alongside public web and social presence signals.",
      "Grouped accounts into 4 practical digital maturity tiers for GTM prioritization.",
      "Used the resulting segmentation to sharpen outbound channel selection."
    ]
  }
];
