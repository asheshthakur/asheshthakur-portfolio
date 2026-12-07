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
    role: "Social Media Marketing Intern, Eliquard (Dec 2020 – Feb 2021)",
    summary: "Early foundational marketing internship focusing on organic distribution, keyword discovery, and media strategy. Built initial intuition on search intent, audience engagement hooks, and content architecture.",
    skills: ["Media Marketing", "Keyword Research", "Content Planning", "Audience Research"],
    takeaway: "Distribution begins with understanding how search intent and content hooks intersect."
  },
  {
    era: "2021",
    title: "Video Editing & Storytelling",
    location: "India · Remote",
    role: "Video Editor Intern, StudyRoom (Sep 2021 – Oct 2021)",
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
    title: "Founding LucidMediax",
    location: "India & Remote",
    role: "Founder & Creative Director",
    summary: "Turned creative skills into an independent digital agency. Led end-to-end creative direction, performance marketing, and digital identity for 9+ brand clients spanning integrative medicine (AATMA), corporate gifting (Big Bars), and esports (Team TxT).",
    skills: ["Creative Direction", "Brand Identity", "Performance Marketing", "Client Pitching", "Team Leadership"],
    takeaway: "Realized that great creative is meaningless without a distribution channel and commercial strategy."
  },
  {
    era: "2023-2025",
    title: "Performance & B2B Expansion",
    location: "India & Remote",
    role: "Growth & Brand Strategist",
    summary: "Deepened capabilities into full-funnel acquisition: customer journey mapping, conversion rate optimization, corporate presentation decks, and executive storytelling.",
    skills: ["Full-Funnel CRO", "B2B Sales Collateral", "Patient Acquisition", "Paid Social Architecture"],
    takeaway: "Connecting creative intuition directly to P&L and pipeline generation."
  },
  {
    era: "2025-Present",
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
    id: "dubai-frame",
    title: "At the Dubai Frame",
    location: "Dubai, UAE",
    year: "2024",
    src: "/assets/personal/dubai-frame.jpg",
    caption: "Standing in front of the iconic golden Dubai Frame, symbolizing the bridge between heritage and ambitious future-building.",
    aspect: "portrait"
  },
  {
    id: "seated-portrait",
    title: "The Workbench Portrait",
    location: "Studio",
    year: "2024",
    src: "/assets/personal/portrait-seated.png",
    caption: "Direct, focused, and ready to solve problems from first principles.",
    aspect: "portrait"
  },
  {
    id: "sunset-editorial",
    title: "Golden Hour Reflection",
    location: "India",
    year: "2024",
    src: "/assets/personal/sunset-editorial.jpg",
    caption: "Quiet evenings after intense strategy sprints. Thinking through systems and narrative clarity.",
    aspect: "portrait"
  },
  {
    id: "lifestyle-thar",
    title: "All-Terrain Exploration",
    location: "Off-Road Terrain",
    year: "2023",
    src: "/assets/personal/lifestyle-thar.jpg",
    caption: "High agency translates to the physical world: taking the path with no preexisting pavement.",
    aspect: "portrait"
  },
  {
    id: "coffee-ash",
    title: "Deep Work Fuel",
    location: "Kolkata, during bachelor's at iLEAD",
    year: "2022",
    src: "/assets/personal/coffee-ash.jpg",
    caption: "The daily morning fuel before diving into data pipelines, decks, and creative research.",
    aspect: "portrait"
  },
  {
    id: "standing-portrait",
    title: "Studio Profile",
    location: "Studio",
    year: "2024",
    src: "/assets/personal/portrait-standing.jpg",
    caption: "Clean, approachable, and grounded.",
    aspect: "portrait"
  },
  {
    id: "my-first-inspiration",
    title: "My First Inspiration",
    location: "India",
    year: "2024",
    src: "/assets/personal/parents.jpg",
    caption: "The people who shaped the values I carry into everything I build.",
    aspect: "landscape"
  },
  {
    id: "lucy-lucidmediax",
    title: "The Inspiration Behind LucidMediax",
    location: "Home",
    year: "2021",
    src: "/assets/personal/lucy.jpg",
    caption: "A little inspiration behind the name, spirit, and story of LucidMediax.",
    aspect: "portrait"
  }
];
