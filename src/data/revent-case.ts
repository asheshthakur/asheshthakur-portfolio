export interface ReventCaseStudy {
  title: string;
  subtitle: string;
  company: string;
  role: string;
  timeframe: string;
  location: string;
  thesis: string;
  overview: string;
  tamMetrics: {
    value: string;
    label: string;
    subtext: string;
  }[];
  gtmFramework: {
    step: string;
    stage: string;
    title: string;
    description: string;
    components: string[];
    kpiTarget: string;
  }[];
  marketIntelligence: {
    quadrant: string;
    profile: string;
    friction: string;
    strategy: string;
  }[];
  contentIntelSystem: {
    title: string;
    summary: string;
    architecture: {
      layer: string;
      tech: string;
      role: string;
    }[];
    codeSnippet: string;
    features: string[];
  };
}

export const reventCase: ReventCaseStudy = {
  title: "Go-to-Market Strategy & Market Intelligence",
  subtitle: "GTM Penetration Framework for Enterprise AI Automation in the UAE SME Sector",
  company: "Revent AI Labs",
  role: "GTM & Growth Strategist",
  timeframe: "Dubai, UAE · June 2026 - Present",
  location: "Dubai, UAE",
  thesis: "While enterprise leaders prioritize AI, over 91% of SMEs remain paralyzed between high-cost developer consultancies and fragile no-code templates. GTM success requires a structured adoption bridge: progressing from low-risk workflow ingestion to bespoke autonomous agents.",
  overview: "Formulated a rigorous market penetration framework across 550,000+ UAE SMEs, conducted structured competitive intelligence, and engineered an automated headless intelligence crawler to monitor regional narrative shifts and procurement triggers in real time.",
  tamMetrics: [
    {
      value: "550,000+",
      label: "Registered UAE SMEs",
      subtext: "94% of total companies contributing over 60% of non-oil GDP"
    },
    {
      value: "$2.1B+",
      label: "Projected SME Tech Spend",
      subtext: "Accelerated by UAE National AI Strategy 2031 and Dubai D33 agenda"
    },
    {
      value: "91.4%",
      label: "Implementation Gap",
      subtext: "SMEs seeking automation but lacking specialized internal engineering capacity"
    },
    {
      value: "5-Stage",
      label: "GTM Framework",
      subtext: "Systematic penetration model from ICP identification to measurable KPI validation"
    }
  ],
  gtmFramework: [
    {
      step: "01",
      stage: "ICP",
      title: "Target Enterprise Profiling",
      description: "Segmented SMEs by operational friction rather than arbitrary headcounts: high-volume logistics dispatch, cross-border invoicing, and multilingual customer communications.",
      components: ["Logistics & Fulfillment", "Private Healthcare & Clinics", "Specialized B2B Distribution"],
      kpiTarget: "High-friction daily processes"
    },
    {
      step: "02",
      stage: "PROBLEM",
      title: "Friction Root-Cause Audit",
      description: "Identified high-cost latency in manual data reconciliation, asynchronous WhatsApp customer triage, and multi-system data silos causing revenue leakage.",
      components: ["Manual Sheet Copy-Paste", "Unstructured Document Triage", "Fragmented Channel Inquiries"],
      kpiTarget: "Eliminating 15+ hours/week friction"
    },
    {
      step: "03",
      stage: "AI AGENT",
      title: "Bespoke Agentic Architecture",
      description: "Constructed targeted agent workflows with structured tool-calling, document OCR parsing, and persistent memory to handle end-to-end task execution autonomously.",
      components: ["Tool-Calling Autonomous Agents", "Localized Document Ingestion", "Continuous Validation Loops"],
      kpiTarget: "Zero hallucination verification"
    },
    {
      step: "04",
      stage: "CHANNEL",
      title: "GTM Distribution Vectors",
      description: "Engineered rapid sprint pilots with 14-day ROI payback proof, co-marketing through regional ecosystem channels, and direct founder-to-founder outreach.",
      components: ["14-Day Sprint Deployments", "Ecosystem Integration Programs", "Warm Trigger Ingestion"],
      kpiTarget: "Compressing RFP from 60 to 14 days"
    },
    {
      step: "05",
      stage: "KPI",
      title: "Measurable Business Outcomes",
      description: "Delivered tangible efficiency metrics that executive decision-makers evaluate: cost reduction, process velocity acceleration, and zero workflow disruption.",
      components: ["Measurable Hours Reclaimed", "Near-Zero Processing Lag", "Accelerated Pipeline Conversion"],
      kpiTarget: "Measurable 3x - 5x ROI payback"
    }
  ],
  marketIntelligence: [
    {
      quadrant: "Bespoke Development",
      profile: "Custom Consultancies & Boutique Dev Shops",
      friction: "Prohibitive upfront retainers ($50K+) and 6-month delivery cycles that standard SMEs cannot justify.",
      strategy: "Position as a standardized, sprint-based deployment with immediate prototype delivery."
    },
    {
      quadrant: "Off-the-Shelf SaaS",
      profile: "Generic Automation Tools & Rule-Based Bots",
      friction: "Brittle logic that breaks on edge cases and fails with non-standardized Arabic/English mixed inputs.",
      strategy: "Deliver localized tool-calling agents capable of handling non-linear, real-world business context."
    },
    {
      quadrant: "Enterprise Suites",
      profile: "Legacy ERP Add-ons & Cloud Behemoths",
      friction: "Multi-year lock-in contracts requiring extensive IT restructuring and internal change management.",
      strategy: "Non-invasive API layer operating seamlessly alongside existing accounting and CRM stacks."
    },
    {
      quadrant: "The Strategic Advantage",
      profile: "Vertical Agentic Systems",
      friction: "Bridging the gap with rapid deployment, full data sovereignty, and high operational leverage.",
      strategy: "The Sweet Spot: Turnkey agent deployment in days with measurable ROI validation."
    }
  ],
  contentIntelSystem: {
    title: "Headless Market & Content Intelligence Platform",
    summary: "An automated internal crawler engineered in Python, Playwright, and Supabase PostgreSQL with an executive dashboard interface. Built to track market shifts, public tenders, and trending SME operational priorities in real time.",
    architecture: [
      { layer: "Scraper Daemon", tech: "Playwright Headless + AsyncIO", role: "Daily scheduled web scraping across public news feeds, regulatory notices & industry reports" },
      { layer: "Data Layer", tech: "Supabase PostgreSQL + pgvector", role: "Structured storage with categorization tagging, semantic search & deduplication" },
      { layer: "Interface", tech: "Executive Dashboard", role: "Filterable view with trend velocity metrics, keyword monitoring & automated reporting" }
    ],
    codeSnippet: `# Headless Scraping Pipeline: Core Dispatcher Logic
import asyncio
from playwright.async_api import async_playwright
from supabase import create_client

async def extract_gtm_intelligence(source_url: str):
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()
        await page.goto(source_url, wait_until="networkidle")
        
        # Extract public headline signals and publication metadata
        signals = await page.evaluate('''() => {
            return Array.from(document.querySelectorAll('article, .news-item')).map(el => ({
                headline: el.querySelector('h2, h3')?.innerText || '',
                summary: el.querySelector('p')?.innerText || '',
                link: el.querySelector('a')?.href || '',
                timestamp: new Date().toISOString()
            }));
        }''')
        
        await browser.close()
        return signals`,
    features: [
      "Zero-latency automated parsing of public industry announcements and reports",
      "Automatic keyword categorization for UAE regulatory mandates and SME initiatives",
      "Interactive executive control center with live trend signals",
      "Deduplication pipeline filtering noise from high-value opportunities"
    ]
  }
};
