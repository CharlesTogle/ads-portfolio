export interface ReelVariant {
  id: string;
  label: string;
  openingLine: string;
  angle: string;
  src: string;
  poster: string;
}

export interface ShowcaseBrand {
  slug: "velvet-swirl" | "frozify";
  brand: string;
  handle?: string;
  tagline?: string;
  category: string;
  location: string;
  summary: string;
  rawPackshot?: string;
  defaultVariantId: string;
  specs: {
    label: string;
    value: string;
  }[];
  variants: ReelVariant[];
}

export interface PricingPackage {
  id: "starter" | "growth" | "scale";
  name: string;
  price: string;
  billing: string;
  summary: string;
  deliverables: string[];
  cta: string;
  primary: boolean;
}

export interface BriefOption {
  id: "sample" | "starter" | "growth" | "scale";
  label: string;
  priceTag: string;
  subjectLabel: string;
}

export const STUDIO = {
  name: "6digits Studio",
  wordmark: "6digits",
  creator: "Charles Nathaniel Togle",
  location: "Metro Manila, Philippines",
  email: "charles3togle@gmail.com",
  github: "https://github.com/CharlesTogle",
  mainSite: "https://6digits.dev",
  domain: "https://portfolio.6digits.dev",
  year: "2026",
} as const;

export const SHOWCASE_BRANDS: Record<ShowcaseBrand["slug"], ShowcaseBrand> = {
  "velvet-swirl": {
    slug: "velvet-swirl",
    brand: "Velvet Swirl",
    category: "Artisanal Greek Frozen Yogurt",
    location: "Spec commercial · F&B",
    summary:
      "One 10-second froyo commercial tested with two different 3-second openings against the same footage and Foley audio.",
    defaultVariantId: "hook-a",
    specs: [
      { label: "Runtime", value: "10.0s" },
      { label: "Format", value: "1080x1920 · 30fps" },
      { label: "Loudness", value: "-14 LUFS · 48kHz" },
      { label: "Audio", value: "Taglish + EN VO · Foley" },
    ],
    variants: [
      {
        id: "hook-a",
        label: "Hook A",
        openingLine: "NOT YOUR MALL FROYO.",
        angle: "Category contrast opener",
        src: "/media/velvet-swirl-hook-a.mp4",
        poster: "/media/velvet-swirl-hook-a-poster.jpg",
      },
      {
        id: "hook-b",
        label: "Hook B",
        openingLine: "WHY PEOPLE LINE UP 45 MINS FOR THIS.",
        angle: "Queue proof opener",
        src: "/media/velvet-swirl-hook-b.mp4",
        poster: "/media/velvet-swirl-hook-b-poster.jpg",
      },
    ],
  },
  frozify: {
    slug: "frozify",
    brand: "Frozify",
    handle: "@frzfy.mnl",
    tagline: "A Flavorful Canvas",
    category: "Local F&B · Villamor Pasay & Cavite",
    location: "Pasay & Cavite",
    summary:
      "Built from one store cup photo. The cup logo stays sharp through the animation, with promo type added after render and two opening hooks.",
    rawPackshot: "/media/frozify-raw-packshot.jpg",
    defaultVariantId: "final",
    specs: [
      { label: "Input", value: "1 store cup photo" },
      { label: "Format", value: "1080x1920 · 30fps" },
      { label: "Loudness", value: "-14 LUFS · 48kHz" },
      { label: "Cuts", value: "Final · Clean · 2 Hooks" },
    ],
    variants: [
      {
        id: "final",
        label: "Final Ad",
        openingLine: "NEW YEAR 2027 CUT",
        angle: "Full motion, typography, and audio mix",
        src: "/media/frozify-ny2027.mp4",
        poster: "/media/frozify-ny2027-poster.jpg",
      },
      {
        id: "clean",
        label: "Clean Motion",
        openingLine: "TEXTLESS MASTER",
        angle: "Raw animated motion before promo overlays",
        src: "/media/frozify-clean.mp4",
        poster: "/media/frozify-clean-poster.jpg",
      },
      {
        id: "hook-a",
        label: "Hook A",
        openingLine: "START 2027 SWEET.",
        angle: "Seasonal impulse opener",
        src: "/media/frozify-hook-a.mp4",
        poster: "/media/frozify-hook-a-poster.jpg",
      },
      {
        id: "hook-b",
        label: "Hook B",
        openingLine: "PASAY & CAVITE'S 2027 CRAVING.",
        angle: "Local geo-targeted opener",
        src: "/media/frozify-hook-b.mp4",
        poster: "/media/frozify-hook-b-poster.jpg",
      },
    ],
  },
};

export const BRAND_SLUGS = Object.keys(
  SHOWCASE_BRANDS
) as ShowcaseBrand["slug"][];

export const METHOD_STEPS = [
  {
    number: "01",
    title: "Send 5 to 10 product photos",
    detail:
      "Share clear front-label phone photos, your top 3 buyer objections, and your current promo. Intake takes 5 minutes.",
  },
  {
    number: "02",
    title: "Keep packaging labels sharp",
    detail:
      "Cup, bottle, and pouch logos stay intact across motion. I add promo text after video render so captions fit TikTok and Reels safe zones.",
  },
  {
    number: "03",
    title: "Test two 3-second hooks",
    detail:
      "Each winning ad includes two opening hooks so you can split-test scroll stop rate on Meta and TikTok Shop.",
  },
  {
    number: "04",
    title: "Mix commercial-safe audio",
    detail:
      "I pair English or conversational Taglish voiceovers with synced Foley sound, mixed to -14 LUFS stereo and cleared for paid spend.",
  },
] as const;

export const PACKAGES: PricingPackage[] = [
  {
    id: "starter",
    name: "Starter Test Pack",
    price: "₱10,000",
    billing: "one-time",
    summary:
      "Four vertical ads for brands testing video before committing to a retainer.",
    deliverables: [
      "4 vertical (9:16) product ads or UGC B-roll (5-15s)",
      "English or Taglish voiceover and Foley sound",
      "Platform-safe captions ready for paid spend",
      "3-4 business day turnaround",
    ],
    cta: "Start a test pack",
    primary: true,
  },
  {
    id: "growth",
    name: "Growth Retainer",
    price: "₱25,000",
    billing: "/ month",
    summary:
      "Twelve fresh vertical ads a month for brands fighting ad fatigue on active campaigns.",
    deliverables: [
      "12 vertical ad creatives a month (3 fresh ads a week)",
      "2 opening hook variations per winning ad",
      "Hook refreshes based on live CTR and ROAS",
      "Priority weekend batch turnaround",
    ],
    cta: "Select Growth Retainer",
    primary: false,
  },
  {
    id: "scale",
    name: "Scale Retainer",
    price: "₱45,000",
    billing: "/ month",
    summary:
      "Twenty-five vertical ads a month for multi-product brands and Metro Manila agencies.",
    deliverables: [
      "25 vertical ad creatives a month",
      "Brand visual and product style lock",
      "Bilingual English and Taglish voiceover variants",
      "White-label delivery for agencies",
    ],
    cta: "Select Scale Retainer",
    primary: false,
  },
];

export const BRIEF_OPTIONS: BriefOption[] = [
  {
    id: "sample",
    label: "Free 5-second spec sample",
    priceTag: "₱0",
    subjectLabel: "5-Second Spec Sample Request",
  },
  {
    id: "starter",
    label: "Starter Test Pack",
    priceTag: "₱10,000",
    subjectLabel: "Starter Test Pack (₱10,000)",
  },
  {
    id: "growth",
    label: "Growth Retainer",
    priceTag: "₱25,000/mo",
    subjectLabel: "Growth Retainer (₱25,000/mo)",
  },
  {
    id: "scale",
    label: "Scale Retainer",
    priceTag: "₱45,000/mo",
    subjectLabel: "Scale Retainer (₱45,000/mo)",
  },
];

export const TERMS_ITEMS = [
  {
    label: "Payment",
    value:
      "GCash or local bank transfer (InstaPay / PESONet). Paid upfront for Starter Test Pack and prepaid every month for retainers.",
  },
  {
    label: "Revisions",
    value: "2 rounds of hook, copy, or pacing changes included per batch.",
  },
  {
    label: "Usage rights",
    value:
      "Commercial-safe visuals, voiceovers, and audio cleared for Meta and TikTok paid spend.",
  },
  {
    label: "Scope",
    value:
      "Paid product ads for skincare, supplements, coffee and F&B, tech accessories, and pet essentials.",
  },
] as const;
