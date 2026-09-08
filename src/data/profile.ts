export interface ProfileData {
  name: string;
  tagline: string;
  title: string;
  bioHeadline: string;
  bioShort: string;
  bioFull: string[];
  principles: string[];
  skills: string[];
  locations: {
    label: string;
    city: string;
    tz: string;
    offset: string;
  }[];
  status: {
    state: "available" | "exploring" | "building";
    text: string;
  };
  contact: {
    email: string;
    linkedin: string;
    phoneDisplay: string;
  };
  highlights: {
    metric: string;
    label: string;
    detail: string;
  }[];
}

export const profile: ProfileData = {
  name: "Ashesh Thakur",
  title: "Creative Growth & GTM Operator",
  tagline: "Content / Digital Marketing / Strategy / Product Launches / AI Automation",
  bioHeadline: "Give me a problem. I'll figure it out.",
  bioShort: "Operator at the intersection of creative storytelling, market intelligence, and automated go-to-market systems. Proven from building a 23K+ creator audience to driving GTM for UAE AI ecosystems and leading agency campaigns.",
  bioFull: [
    "I started as a teenage creator and self-taught editor breaking down digital business models on YouTube. That obsessive creative curiosity turned into LucidMediax, an independent digital agency where I directed brand identities, performance marketing, and creative production for healthcare clinics, logistics operators, esports collectives, and retail brands.",
    "During my MBA in Dubai, I shifted deep into B2B Go-to-Market strategy and enterprise automation at Revent AI Labs. I mapped the UAE SME digital ecosystem across 550,000+ registered enterprises, engineered a headless competitive content intelligence crawler, and structured GTM positioning across a 4-tier AI adoption framework.",
    "I don't separate creative intuition from analytical rigor. Whether it's crafting high-conversion narrative decks, building automated data scrapers, or orchestrating cross-channel growth sprints, I execute end-to-end with high agency and relentless craft."
  ],
  principles: [
    "High agency: Execution without waiting for permission or complete manuals.",
    "First-principles craft: Understanding the underlying consumer psychology and data pipes.",
    "Bridge the gap: Creative vision without operational distribution is just expensive art.",
    "Pragmatic automation: Using AI and headless workflows to amplify leverage, not add friction."
  ],
  skills: [
    "Canva",
    "Photoshop",
    "Illustrator",
    "Premiere Pro",
    "After Effects",
    "DaVinci Resolve",
    "CapCut",
    "VN",
    "Filmora",
    "Meta Ads",
    "LinkedIn Ads",
    "Google Ads",
    "GA4",
    "Social Media Marketing",
    "Digital Marketing",
    "PPC",
    "SEO",
    "AEO",
    "GEO",
    "Graphic Designing",
    "Content Strategy",
    "Go-to-Market Strategy",
    "Product Launches",
    "AI Automation"
  ],
  locations: [
    { label: "UAE Base", city: "Dubai, UAE", tz: "Asia/Dubai", offset: "GST (UTC+4)" },
    { label: "India Base", city: "India", tz: "Asia/Kolkata", offset: "IST (UTC+5:30)" },
  ],
  status: {
    state: "available",
    text: "Available for the right project"
  },
  contact: {
    email: "work.asheshthakur@gmail.com",
    linkedin: "https://www.linkedin.com/in/asheshthakur/",
    phoneDisplay: "+971 / +91"
  },
  highlights: [
    {
      metric: "550K+",
      label: "UAE SMEs Mapped",
      detail: "Strategic market segmentation and TAM thesis at Revent AI Labs"
    },
    {
      metric: "23,000+",
      label: "Creator Audience",
      detail: "760K+ video impressions across Ashnetr channels"
    },
    {
      metric: "9+",
      label: "Client Ecosystems",
      detail: "End-to-end brand and digital campaigns under LucidMediax"
    },
    {
      metric: "3,090%",
      label: "Reach Velocity",
      detail: "Peak campaign sprint scaling from 6K to 192K+ organic reach"
    }
  ]
};
