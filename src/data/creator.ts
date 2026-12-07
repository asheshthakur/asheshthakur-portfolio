export interface CreatorChannel {
  platform: "YouTube" | "Twitch" | "Facebook" | "Instagram";
  handle: string;
  url: string;
}

export interface CreatorData {
  handle: string;
  headline: string;
  tagline: string;
  story: string;
  channels: CreatorChannel[];
  stats: {
    metric: string;
    label: string;
    sublabel: string;
  }[];
  learnings: {
    title: string;
    insight: string;
    gtmApplication: string;
  }[];
  assets: {
    title: string;
    type: string;
    path: string;
    caption: string;
  }[];
}

export const creatorData: CreatorData = {
  handle: "@ashnetr & @simplyashnetr",
  headline: "Understanding Attention from the Inside Out",
  tagline: "Before advising brands on GTM and distribution, I spent years competing in the open creator arena.",
  story: "As a solo creator across @ashnetr and @simplyashnetr, I built an audience of 23,000+ across YouTube, Instagram, Twitch, and Facebook from scratch. I didn't have an ad budget or an agency team - every subscriber was earned through rigorous script pacing, psychological thumbnail packaging, audio design, and real-time live stream audience retention. That battle-tested experience is the foundation of my GTM philosophy: value without distribution is invisible, and distribution without retention is waste.",
  channels: [
    {
      platform: "YouTube",
      handle: "@ASHNETR",
      url: "https://www.youtube.com/@ASHNETR"
    },
    {
      platform: "YouTube",
      handle: "@SIMPLYASHNETR",
      url: "https://www.youtube.com/@SIMPLYASHNETR"
    },
    {
      platform: "Twitch",
      handle: "twitch.tv/ashnetr",
      url: "https://www.twitch.tv/ashnetr"
    },
    {
      platform: "Facebook",
      handle: "facebook.com/ashnetr",
      url: "https://www.facebook.com/ashnetr"
    },
    {
      platform: "Instagram",
      handle: "@ashnetr",
      url: "https://www.instagram.com/ashnetr"
    },
    {
      platform: "Instagram",
      handle: "@simplyashnetr",
      url: "https://www.instagram.com/simplyashnetr"
    }
  ],
  stats: [
    {
      metric: "23,000+",
      label: "Cross-Platform Audience",
      sublabel: "Organic subscribers and followers across YouTube & social"
    },
    {
      metric: "760,000+",
      label: "Organic Video Impressions",
      sublabel: "High-retention video views and stream impressions"
    },
    {
      metric: "3,090%",
      label: "Viral Reach Acceleration",
      sublabel: "Peak campaign sprint scaling from 6K to 192,000+ views"
    },
    {
      metric: "₹400,000+",
      label: "Brand Deals & Sponsorships",
      sublabel: "Direct commercial partnerships negotiated with tech & gaming brands"
    },
    {
      metric: "1,600+",
      label: "Live Event Community",
      sublabel: "Offline and virtual event attendees mobilized directly"
    }
  ],
  learnings: [
    {
      title: "Packaging Precedes Value",
      insight: "A masterpiece of a video or product will die in obscurity if the thumbnail and title fail to trigger an immediate cognitive curiosity gap.",
      gtmApplication: "B2B SaaS landing pages and sales collateral require the same visceral clarity as a top-performing YouTube title."
    },
    {
      title: "Retention is Structural, Not Accidental",
      insight: "Audience drop-off happens at predictable rhythm points: unearned pauses, predictable transitions, or broken promises from the hook.",
      gtmApplication: "User onboarding funnels and sales demos must be paced with constant open loops and milestone rewards."
    },
    {
      title: "Real-Time Community Feedback Loops",
      insight: "Livestreaming with an active chat teaches you within seconds when your pacing drags or an idea falls flat.",
      gtmApplication: "Rapid customer interview sprints and continuous feedback collection trump multi-month speculative roadmaps."
    }
  ],
  assets: [
    {
      title: "OBS Streaming & Production Command Center",
      type: "Live Workstation Photograph",
      path: "/assets/creator/creator-obs-setup.jpg",
      caption: "Real photo of the OBS streaming workstation, multi-track audio routing, and live broadcast monitor."
    },
    {
      title: "High-Conversion Thumbnail Case Breakdown",
      type: "Packaging Case Study",
      path: "/assets/creator/creator-thumbnail-case.png",
      caption: "'YOU WILL FAIL' E-commerce & business analytics breakdown thumbnail engineered for high CTR."
    }
  ]
};
