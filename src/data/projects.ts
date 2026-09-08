export interface AgencyProject {
  id: string;
  name: string;
  client: string;
  category: string;
  year: string;
  logo: string;
  logoLight?: string;
  tagline: string;
  description: string;
  services: string[];
  narrative?: {
    challenge: string;
    solution: string;
    impact: string;
  };
  slides?: {
    index: number;
    title: string;
    image: string;
    caption: string;
  }[];
}

export const agencyProjects: AgencyProject[] = [
  {
    id: "aatma",
    name: "AATMA",
    client: "The Center For Mind-Body Medicine",
    category: "Healthcare & Integrative Wellness",
    year: "2023 - 2024",
    logo: "/assets/brand-logos/aatma-logo.png",
    tagline: "Bridging clinical psychiatry with integrative healing through compassionate brand architecture",
    description: "End-to-end brand identity, digital communication strategy, and patient acquisition funnel for an integrative medical facility. We synthesized clinical authority with an empathetic aesthetic to destigmatize mental wellness consultation.",
    services: [
      "Logo Designing",
      "Social Media Marketing",
      "Email Marketing",
      "Google & Meta Ads",
      "SEO",
      "Graphic Designing",
      "Video Editing",
      "Video Recording"
    ],
    narrative: {
      challenge: "Mental wellness in clinical settings often feels intimidating, sterile, or overly medicalized, causing hesitation during the initial consultation stage.",
      solution: "Developed an approachable visual identity grounded in organic earth tones, paired with structured psycho-educational short-form content that answers vulnerable questions before booking.",
      impact: "Positioned AATMA as a premium reference center for mind-body therapies, creating a steady stream of organic patient consultations with high retention."
    }
  },
  {
    id: "team-txt",
    name: "Team TxT",
    client: "Team TxT Esports Collective",
    category: "Esports, Gaming & Creator Culture",
    year: "2022 - 2023",
    logo: "/assets/brand-logos/teamtxt-logo.jpg",
    tagline: "Scaling competitive gaming brand identity into high-velocity creator culture",
    description: "Brand identity overhaul and social distribution strategy for an emerging competitive esports organization. Engineered explosive short-form gaming clip workflows and tournament highlight packaging.",
    services: [
      "Logo Designing",
      "Social Media Marketing",
      "Email Marketing",
      "Google & Meta Ads",
      "SEO",
      "Graphic Designing",
      "Video Editing",
      "Video Recording",
      "Digital Marketing"
    ],
    narrative: {
      challenge: "Esports teams often struggle to sustain attention between tournament cycles without a dedicated creator-first social engine.",
      solution: "Trained players on personality-led streaming highlights and built rapid-turnaround video templates that turned gameplay clutch moments into viral shorts within 2 hours.",
      impact: "Attracted competitive sponsorships and solidified Team TxT as one of the fastest-growing regional rosters in its category."
    }
  },
  {
    id: "rediscover-health",
    name: "Rediscover Health",
    client: "Rediscover Health Diagnostics",
    category: "Metabolic Health & Preventive Diagnostics",
    year: "2023",
    logo: "/assets/brand-logos/rediscover-health-trans.png",
    logoLight: "/assets/brand-logos/rediscover-health-white.png",
    tagline: "Translating complex biomarker diagnostics into actionable lifestyle choices",
    description: "Creative direction and digital performance marketing strategy for preventive health screening packages, focused on habit reformation and early metabolic risk mitigation.",
    services: [
      "Social Media Marketing",
      "Meta Ads",
      "SEO",
      "Graphic Designing",
      "Video Editing",
      "Video Recording"
    ],
    narrative: {
      challenge: "Consumers procrastinate preventive diagnostics because medical reports are cryptic, alarming, and boring.",
      solution: "Created visual biomarker guides highlighting metabolic longevity and designed relatable video hooks focused on daily energy and sleep quality.",
      impact: "Reduced customer acquisition costs significantly while driving recurring annual health panel bookings."
    }
  },
  {
    id: "big-bars",
    name: "Big Bars",
    client: "Big Bars Artisanal Hampers",
    category: "Luxury Gifting & Corporate Hampers",
    year: "2023",
    logo: "/assets/brand-logos/bigbars-logo-trans.png",
    tagline: "Crafting a high-ticket corporate gifting brand with bespoke presentation collateral",
    description: "Comprehensive brand positioning and commercial pitch deck design for a luxury hamper brand targeting corporate executive gifting, high-net-worth festive orders, and bespoke celebratory occasions.",
    services: [
      "Logo Designing",
      "Banner Designing",
      "Flyer Designing"
    ],
    narrative: {
      challenge: "Corporate gifting is crowded with generic, forgettable baskets that fail to convey prestige or authentic appreciation for corporate partners.",
      solution: "Engineered a compelling visual pitch deck emphasizing artisanal craftsmanship, custom branding inserts, luxury tactile textures, and white-glove logistics.",
      impact: "Supplied the brand with a persuasive, high-converting presentation system used to close bulk B2B gifting contracts with corporate accounts."
    },
    slides: [
      { index: 1, title: "Cover & Vision", image: "/assets/lucidmediax/bigbars/bigbars_p1_Image2.jpg", caption: "Welcome to Big Bars: The Art of Bespoke Luxury Gifting" },
      { index: 2, title: "The Philosophy", image: "/assets/lucidmediax/bigbars/bigbars_p2_Image3.jpg", caption: "Beyond Hampers: Creating Memorable Unboxing Moments" },
      { index: 3, title: "Artisanal Curation", image: "/assets/lucidmediax/bigbars/bigbars_p3_Image4.jpg", caption: "Handpicked Gourmet Delicacies & Heritage Confectionery" },
      { index: 4, title: "Packaging Architecture", image: "/assets/lucidmediax/bigbars/bigbars_p4_Image5.jpg", caption: "Handcrafted Rigid Boxes with Gold Foil Accents" },
      { index: 5, title: "Tiered Collections", image: "/assets/lucidmediax/bigbars/bigbars_p5_Image6.jpg", caption: "Curated Tiers for Executive, Festive & Intimate Moments" },
      { index: 6, title: "Corporate Co-Branding", image: "/assets/lucidmediax/bigbars/bigbars_p6_Image7.jpg", caption: "Custom Ribbons, Wax Seals & Embossed Executive Notes" },
      { index: 7, title: "Logistics & Care", image: "/assets/lucidmediax/bigbars/bigbars_p7_Image8.jpg", caption: "Temperature-Controlled Dispatch & Nationwide Delivery" },
      { index: 8, title: "Volume Pricing Guide", image: "/assets/lucidmediax/bigbars/bigbars_p8_Image9.jpg", caption: "Transparent Institutional Tiers with Dedicated Account Execs" },
      { index: 9, title: "Get in Touch", image: "/assets/lucidmediax/bigbars/bigbars_p9_Image10.jpg", caption: "Direct Concierge Booking & Custom Order Formats" }
    ]
  },
  {
    id: "teach-for-india",
    name: "Teach For India",
    client: "Teach For India Non-Profit Initiative",
    category: "Education Equity & Social Impact",
    year: "2022",
    logo: "/assets/brand-logos/teach-for-india-logo.png",
    tagline: "Amplifying educational equity with human-centered storytelling",
    description: "Volunteer recruitment content strategy and documentary-style short clips highlighting the impact of classroom educators in low-income schools.",
    services: [
      "Social Media Marketing",
      "Social Media Post Designing"
    ],
    narrative: {
      challenge: "Inspiring ambitious university graduates to commit to full-time teaching in underserved municipal schools.",
      solution: "Showcased raw moments of breakthrough inside the classrooms, highlighting reciprocal growth for both student and mentor.",
      impact: "Drove record-breaking fellowship applications in the targeted regional cohort."
    }
  },
  {
    id: "glitz-gloss",
    name: "Glitz & Gloss",
    client: "Glitz & Gloss Auto Aesthetics",
    category: "Luxury Automotive Detailing & Ceramic Coatings",
    year: "2022 - 2023",
    logo: "/assets/lucidmediax/glitz-gloss-logo.png",
    tagline: "Showcasing automotive craftsmanship through cinematic macro videography",
    description: "Visual identity and logo design for a high-end vehicle detailing studio specializing in ceramic coating, paint protection film (PPF), and interior restoration.",
    services: [
      "Logo Designing"
    ],
    narrative: {
      challenge: "Detailing studios depend on hyper-local trust, but generic car photos fail to demonstrate why ceramic coatings command premium pricing.",
      solution: "Used 4K macro lens videography capturing water-beading hydrophobic tests and paint correction reflections under studio lighting.",
      impact: "Turned the detailing studio into a destination workshop for luxury vehicle owners across the region."
    }
  },
  {
    id: "express-yours",
    name: "Express Yours",
    client: "Express Yours Logistics",
    category: "Logistics & Express Courier Services",
    year: "2023",
    logo: "/assets/brand-logos/express-yours-logo.jpg",
    tagline: "Modernizing express parcel logistics with humanized digital communication",
    description: "Brand refresh, logo generation, and B2B sales collateral for an express courier and e-commerce fulfillment company.",
    services: [
      "Logo Generation"
    ],
    narrative: {
      challenge: "Standing out against multinational courier corporations by highlighting localized care and dedicated account management.",
      solution: "Positioned Express Yours as the agile, high-touch fulfillment partner for regional e-commerce merchants.",
      impact: "Won recurring delivery contracts with regional apparel and confectionery merchants."
    }
  },
  {
    id: "shahi-enterprises",
    name: "Shahi Enterprises",
    client: "Shahi Enterprises Industrial Trading",
    category: "Industrial Trading & Commercial Supplies",
    year: "2023",
    logo: "/assets/brand-logos/shahi-enterprises-logo.png",
    tagline: "Elevating traditional industrial trade with modern corporate positioning",
    description: "Corporate visual identity modernization, logo generation, and graphic designing for an industrial materials distributor.",
    services: [
      "Logo Generation",
      "Graphic Designing"
    ],
    narrative: {
      challenge: "A 20-year-old family trading firm with strong offline relationships but an outdated brand identity hindering institutional tenders.",
      solution: "Modernized their brand identity with crisp vector typography and structured a clear digital catalog for institutional procurement officers.",
      impact: "Passed corporate vendor compliance audits with multinational construction contractors."
    }
  },
  {
    id: "moustache",
    name: "Moustache",
    client: "Moustache Experiential Stays",
    category: "Hospitality & Experiential Hostels",
    year: "2022",
    logo: "/assets/lucidmediax/moustache-logo.png",
    tagline: "Fueling backpacker wanderlust with community-driven short-form storytelling",
    description: "Promotional banner design, print collateral, and event marketing for an experiential hospitality brand catering to digital nomads and travelers.",
    services: [
      "Flyers & Promo Banners"
    ],
    narrative: {
      challenge: "Capturing the authentic community vibe of traveler hostels without feeling staged or commercial.",
      solution: "Filmed unscripted evenings: guitar jam sessions, rooftop sunsets, and morning hiking departures with travelers.",
      impact: "Spiked direct room bookings, reducing third-party platform commission drain."
    }
  },
  {
    id: "the-unplugged",
    name: "The Unplugged",
    client: "The Unplugged Acoustic Sessions",
    category: "Live Entertainment & Nightlife Events",
    year: "2022 - 2023",
    logo: "/assets/brand-logos/the-unplugged-logo.webp",
    tagline: "Curating intimate acoustic music nights with magnetic nightlife creative",
    description: "Event branding, promotional flyer design, and social media marketing for recurring live acoustic music nights.",
    services: [
      "Social Media Marketing",
      "Graphic Designing"
    ],
    narrative: {
      challenge: "Selling out intimate live gigs in a market saturated with loud nightlife venues.",
      solution: "Emphasized authentic unplugged musical talent, warm candlelit ambiance, and limited-seat exclusivity in teaser designs.",
      impact: "Achieved a reliable repeat audience who booked tickets before artist lineups were announced."
    }
  }
];
