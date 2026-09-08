export interface ThoughtItem {
  id: string;
  index: string;
  category: string;
  headline: string;
  body: string;
  context: string;
}

export const thoughts: ThoughtItem[] = [
  {
    id: "clarity-over-volume",
    index: "01",
    category: "CONTENT & POSITIONING",
    headline: "Most brands do not have a content problem. They have a clarity problem.",
    body: "When the underlying thesis is vague, doubling content output only accelerates confusion at scale. The best brand narrative is never louder; it is simply sharper, more distinct, and easier to repeat.",
    context: "Observed across 10+ client brand ecosystems and hundreds of campaign audits."
  },
  {
    id: "ai-leverage",
    index: "02",
    category: "AI & OPERATIONAL LEVERAGE",
    headline: "AI can compress execution time from days to minutes. It cannot decide what deserves to matter.",
    body: "Automating headless scrapers and LLM pipelines is straightforward now. The scarce competitive moat is knowing which questions to ask, which data signals actually move revenue, and what taste level the output requires.",
    context: "Reflections from building automated market intelligence crawlers in Dubai."
  },
  {
    id: "meaningful-marketing",
    index: "03",
    category: "MARKETING & CONSUMER PSYCHOLOGY",
    headline: "Good marketing captures fleeting attention. Great marketing gives people language for what they already felt.",
    body: "If your customer cannot explain why your product matters in one clear sentence to a colleague, no paid ad funnel will save you. Positioning is not copywriting; it is shared cognitive shorthand.",
    context: "Learned from full-funnel CRO across both healthcare and B2B."
  },
  {
    id: "creative-numbers",
    index: "04",
    category: "GROWTH & COMMERCE",
    headline: "Growth gets truly interesting when creative intuition shows up inside the unit economics.",
    body: "Creative direction without distribution channels is just expensive art. But analytical funnels without emotional texture die of indifference. The best operators sit squarely between Figma and the P&L.",
    context: "Bridging the gap between agency creative direction and enterprise GTM."
  },
  {
    id: "gtm-truth",
    index: "05",
    category: "GO-TO-MARKET STRATEGY",
    headline: "The strongest GTM strategy begins with what prospective buyers are hesitant to admit out loud.",
    body: "Competitive spreadsheets and TAM forecasts sound impressive in boardrooms. But real adoption occurs when you solve the unspoken friction: the internal political risk, the awkward manual workaround, or the fear of looking uninformed.",
    context: "Framework synthesized from enterprise AI sales cycles and UAE SME mapping."
  }
];
