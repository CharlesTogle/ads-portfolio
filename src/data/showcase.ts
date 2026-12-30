export interface ReelVariant {
  id: string;
  label: string;
  openingLine: string;
  angle: string;
  src: string;
  poster: string;
}

export type ShowcaseVerticalGroup = "food" | "desserts" | "home";

export type ShowcaseSlug =
  | "frozify"
  | "kanto-wings"
  | "narra-loom"
  | "tala-florals"
  | "gatas-creamery"
  | "mang-lito-tapsi"
  | "velvet-swirl";

export interface ShowcaseBrand {
  slug: ShowcaseSlug;
  brand: string;
  verticalGroup: ShowcaseVerticalGroup;
  language: string;
  specLabel: string;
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

export const SHOWCASE_BRANDS: Record<ShowcaseSlug, ShowcaseBrand> = {
  frozify: {
    slug: "frozify",
    brand: "Frozify",
    verticalGroup: "desserts",
    language: "English",
    specLabel: "Spec commercial",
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
        angle: "Local Pasay & Cavite opener",
        src: "/media/frozify-hook-b.mp4",
        poster: "/media/frozify-hook-b-poster.jpg",
      },
    ],
  },
  "kanto-wings": {
    slug: "kanto-wings",
    brand: "Kanto Wing House",
    verticalGroup: "food",
    language: "Taglish",
    specLabel: "Spec commercial",
    handle: "@kantowinghouse",
    category: "Unli Wings · Marikina & Quezon City",
    location: "Marikina & Quezon City",
    summary:
      "Three-beat sizzling wings commercial in Taglish. Built for barkada dining promos with a cheese-dip pull and two distinct 3-second openings.",
    defaultVariantId: "hook-a",
    specs: [
      { label: "Runtime", value: "10.0s" },
      { label: "Format", value: "1080x1920 · 30fps" },
      { label: "Loudness", value: "-14 LUFS · 48kHz" },
      { label: "Language", value: "Taglish VO · Foley" },
    ],
    variants: [
      {
        id: "hook-a",
        label: "Hook A",
        openingLine: "UNLI WINGS NA MAY LUTONG.",
        angle: "₱299 unli opener",
        src: "/media/kanto-wings-hook-a.mp4",
        poster: "/media/kanto-wings-hook-a-poster.jpg",
      },
      {
        id: "hook-b",
        label: "Hook B",
        openingLine: "SAWA SA MATABANG NA WINGS?",
        angle: "Flavor-frustration opener",
        src: "/media/kanto-wings-hook-b.mp4",
        poster: "/media/kanto-wings-hook-b-poster.jpg",
      },
    ],
  },
  "narra-loom": {
    slug: "narra-loom",
    brand: "Narra & Loom",
    verticalGroup: "home",
    language: "English",
    specLabel: "Spec commercial",
    handle: "@narraandloom",
    category: "Solid-Wood Furniture · Pampanga & Metro Manila",
    location: "Pampanga & Metro Manila",
    summary:
      "Architectural furniture spot in English highlighting hand-joined solid narra timber and satin oil grain under warm Manila daylight.",
    defaultVariantId: "hook-a",
    specs: [
      { label: "Runtime", value: "10.0s" },
      { label: "Format", value: "1080x1920 · 30fps" },
      { label: "Loudness", value: "-14 LUFS · 48kHz" },
      { label: "Language", value: "English VO · Foley" },
    ],
    variants: [
      {
        id: "hook-a",
        label: "Hook A",
        openingLine: "BUILT FOR FIFTY YEARS.",
        angle: "Heirloom longevity opener",
        src: "/media/narra-loom-hook-a.mp4",
        poster: "/media/narra-loom-hook-a-poster.jpg",
      },
      {
        id: "hook-b",
        label: "Hook B",
        openingLine: "SKIP PARTICLEBOARD FURNITURE.",
        angle: "Anti-flatpack contrast opener",
        src: "/media/narra-loom-hook-b.mp4",
        poster: "/media/narra-loom-hook-b-poster.jpg",
      },
    ],
  },
  "tala-florals": {
    slug: "tala-florals",
    brand: "Tala Florals",
    verticalGroup: "home",
    language: "EN + Taglish",
    specLabel: "Spec commercial",
    handle: "@talaflorals.ph",
    category: "Boutique Flower Shop · Makati & BGC",
    location: "Makati & BGC",
    summary:
      "Bilingual floral spot testing an English same-day delivery hook against a Taglish last-minute gift hook over macro dewy rose footage.",
    defaultVariantId: "hook-a",
    specs: [
      { label: "Runtime", value: "10.0s" },
      { label: "Format", value: "1080x1920 · 30fps" },
      { label: "Loudness", value: "-14 LUFS · 48kHz" },
      { label: "Language", value: "EN + Taglish VO · Foley" },
    ],
    variants: [
      {
        id: "hook-a",
        label: "Hook A",
        openingLine: "FRESH STEMS BY NOON.",
        angle: "Same-day delivery opener",
        src: "/media/tala-florals-hook-a.mp4",
        poster: "/media/tala-florals-hook-a-poster.jpg",
      },
      {
        id: "hook-b",
        label: "Hook B",
        openingLine: "HINDI PA HULI ANG SURPRISE.",
        angle: "Last-minute Taglish rescue opener",
        src: "/media/tala-florals-hook-b.mp4",
        poster: "/media/tala-florals-hook-b-poster.jpg",
      },
    ],
  },
  "gatas-creamery": {
    slug: "gatas-creamery",
    brand: "Gatas Creamery",
    verticalGroup: "desserts",
    language: "Taglish",
    specLabel: "Spec commercial",
    handle: "@gatascreamery",
    category: "Carabao Milk Ice Cream · Kapitolyo, Pasig",
    location: "Kapitolyo, Pasig",
    summary:
      "Small-batch ice cream reel in Taglish pairing a slow salted latik pour with blank cream pints and two texture-led hooks.",
    defaultVariantId: "hook-a",
    specs: [
      { label: "Runtime", value: "10.0s" },
      { label: "Format", value: "1080x1920 · 30fps" },
      { label: "Loudness", value: "-14 LUFS · 48kHz" },
      { label: "Language", value: "Taglish VO · Foley" },
    ],
    variants: [
      {
        id: "hook-a",
        label: "Hook A",
        openingLine: "TUNAY NA GATAS NG KALABAW.",
        angle: "Ingredient purity opener",
        src: "/media/gatas-creamery-hook-a.mp4",
        poster: "/media/gatas-creamery-hook-a-poster.jpg",
      },
      {
        id: "hook-b",
        label: "Hook B",
        openingLine: "HINDI MATUBIG. SOLID CREAM.",
        angle: "Texture contrast opener",
        src: "/media/gatas-creamery-hook-b.mp4",
        poster: "/media/gatas-creamery-hook-b-poster.jpg",
      },
    ],
  },
  "mang-lito-tapsi": {
    slug: "mang-lito-tapsi",
    brand: "Tapsi ni Mang Lito",
    verticalGroup: "food",
    language: "Tagalog",
    specLabel: "Spec commercial",
    handle: "@tapsimanglito",
    category: "24-Hour Tapsilogan · Pasig & Sampaloc",
    location: "Pasig & Sampaloc",
    summary:
      "Tagalog late-night diner commercial featuring sizzling cast-iron beef tapa, a crispy sunny-side-up yolk break, and garlic sinangag.",
    defaultVariantId: "hook-a",
    specs: [
      { label: "Runtime", value: "10.0s" },
      { label: "Format", value: "1080x1920 · 30fps" },
      { label: "Loudness", value: "-14 LUFS · 48kHz" },
      { label: "Language", value: "Tagalog VO · Foley" },
    ],
    variants: [
      {
        id: "hook-a",
        label: "Hook A",
        openingLine: "TAPSILOG NA PANALO SA BAWAT SUBO.",
        angle: "Craving payoff opener",
        src: "/media/mang-lito-tapsi-hook-a.mp4",
        poster: "/media/mang-lito-tapsi-hook-a-poster.jpg",
      },
      {
        id: "hook-b",
        label: "Hook B",
        openingLine: "GUTOM NA? TARA SA KANTO.",
        angle: "Late-night hunger opener",
        src: "/media/mang-lito-tapsi-hook-b.mp4",
        poster: "/media/mang-lito-tapsi-hook-b-poster.jpg",
      },
    ],
  },
  "velvet-swirl": {
    slug: "velvet-swirl",
    brand: "Velvet Swirl",
    verticalGroup: "desserts",
    language: "Taglish + EN",
    specLabel: "Spec commercial",
    handle: "@velvetswirl.ph",
    category: "Artisanal Greek Frozen Yogurt · BGC & Makati",
    location: "BGC & Makati",
    summary:
      "One 10-second froyo commercial tested with two different 3-second openings against the same footage and Foley audio.",
    defaultVariantId: "hook-a",
    specs: [
      { label: "Runtime", value: "10.0s" },
      { label: "Format", value: "1080x1920 · 30fps" },
      { label: "Loudness", value: "-14 LUFS · 48kHz" },
      { label: "Language", value: "Taglish + EN VO · Foley" },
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
};

export const BRAND_SLUGS = Object.keys(SHOWCASE_BRANDS) as ShowcaseSlug[];

export const SHOWCASE_LIST: ShowcaseBrand[] = BRAND_SLUGS.map(
  (slug) => SHOWCASE_BRANDS[slug]
);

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
