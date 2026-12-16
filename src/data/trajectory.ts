export interface TrajectoryMilestone {
  era: string;
  title: string;
  location: string;
  role: string;
  summary: string;
  skills: string[];
  takeaway: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  location: string;
  year: string;
  src: string;
  caption: string;
  aspect: "portrait" | "landscape" | "square";
}

export const trajectoryMilestones: TrajectoryMilestone[] = [
  {
    era: "2020-2021",
    title: "Social Media Marketing",
    location: "India · Remote",
    role: "Social Media Marketing Intern, Eliquard (Dec 2020 - Feb 2021)",
    summary: "Early foundational marketing internship focusing on organic distribution, keyword discovery, and media strategy. Built initial intuition on search intent, audience engagement hooks, and content architecture.",
    skills: ["Media Marketing", "Keyword Research", "Content Planning", "Audience Research"],
    takeaway: "Distribution begins with understanding how search intent and content hooks intersect."
  },
  {
    era: "2021",
    title: "Video Editing & Storytelling",
    location: "India · Remote",
    role: "Video Editor Intern, StudyRoom (Sep 2021 - Oct 2021)",
    summary: "Intensive 2-month video editing and content development role. Handled fast-turnaround video cuts, narrative pacing, and asset assembly for educational digital modules.",
    skills: ["Content Development", "Video Editing", "Pacing & Retention", "Asset Assembly"],
    takeaway: "Retention is engineered second by second; narrative momentum is everything."
  },
  {
    era: "2017-2025",
    title: "Creator Sandbox",
    location: "New Delhi, India",
    role: "Solo Creator & Video Editor (@ashnetr & @simplyashnetr)",
    summary: "Dedicated years to mastering storytelling, Premiere Pro, After Effects, and YouTube packaging. Built an organic community of 23,000+ subscribers and generated 760,000+ views through pure content pacing and hook optimization.",
    skills: ["Video Production", "Scriptwriting", "Thumbnail Psychology", "Community Building", "Live Broadcasting"],
    takeaway: "Taught me the brutal truth of the open attention market: if your hook is weak, nothing else matters."
  },
  {
    era: "2022-2025",
    title: "Founding LucidMediax & B2B Expansion",
    location: "India & Remote",
    role: "Founder & Creative Director",
    summary: "Turned creative skills into an independent digital agency. Led end-to-end creative direction, performance marketing, full-funnel CRO, corporate presentation decks, and executive storytelling for 10 client brands spanning integrative medicine (AATMA), corporate gifting (Big Bars), healthcare (Rediscover Health), and esports (Team TxT).",
    skills: ["Creative Direction", "Brand Identity", "Performance Marketing", "Full-Funnel CRO", "B2B Sales Collateral"],
    takeaway: "Great creative only compounds when connected directly to distribution, pipeline generation, and P&L."
  },
  {
    era: "Jun 2026-Present",
    title: "Dubai, AI Systems & Enterprise GTM",
    location: "Dubai, United Arab Emirates",
    role: "GTM Strategist, Revent AI Labs & MBA",
    summary: "Formulated GTM frameworks across the 550,000+ UAE SME ecosystem, conducted market intelligence, and engineered headless web scraping automation for real-time market signals.",
    skills: ["B2B Go-to-Market", "TAM & Market Segmentation", "Headless Web Scraping", "Python / Supabase", "AI Agent Positioning"],
    takeaway: "The future belongs to operators who can write the code, structure the business model, and articulate the brand story."
  }
];

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "lucy-lucidmediax",
    title: "The Inspiration Behind LucidMediax",
    location: "Home",
    year: "May 28, 2017 - March 9, 2025",
    src: "/assets/personal/lucy.jpg",
    caption: "Lucy came into our lives on May 28, 2017, at three months old, and stayed until March 9, 2025. She was my constant companion through every high and low, and the heart of our family. Before any medical test detected it, she refused to leave my father's side until we pushed for repeated tests and caught his cancer in time for him to survive. When I started my agency, I named LucidMediax after her so her name and what she meant to us would live on in everything I build.",
    aspect: "portrait"
  }
];
