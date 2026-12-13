// Placeholder content. Later this moves to Firestore.
export type Category = "UGC" | "Reels" | "Podcast" | "AI Video" | "Explainer";
export type VideoSource =
  | "upload"
  | "drive"
  | "youtube"
  | "vimeo"
  | "instagram"
  | "tiktok";
export type Reel = {
  id?: string;
  title: string;
  category: Category;
  color: string;
  source?: VideoSource;
  url?: string;
  thumbUrl?: string;
  storagePath?: string;
  thumbPath?: string;
  orientation?: "portrait" | "landscape";
};
export type CaseStudy = {
  id?: string;
  title: string;
  meta: string;
  tags: string[];
  color: string;
  thumbUrl?: string;
  thumbPath?: string;
  link?: string;
};

export const categories = [
  "All",
  "UGC",
  "Reels",
  "Podcast",
  "AI Video",
  "Explainer",
] as const;

export const featured: CaseStudy[] = [
  {
    title: "Glow Skincare",
    meta: "UGC ad campaign, 2026",
    tags: ["UGC", "Hooks", "Captions"],
    color: "#e8b4a0",
  },
  {
    title: "Riverside Bistro",
    meta: "Monthly reels, 2026",
    tags: ["Reels", "Food", "Local"],
    color: "#2f3e46",
  },
  {
    title: "Nova Tech",
    meta: "AI video launch, 2026",
    tags: ["AI Video", "Generative", "Ads"],
    color: "#8a5cf6",
  },
  {
    title: "Explainer: How It Works",
    meta: "Explainer video, 2026",
    tags: ["Explainer", "How-to", "Product"],
    color: "#4a90e2",
  },
];

export const reels: Reel[] = [
  { title: "Skincare Unboxing", category: "UGC", color: "#e8b4a0" },
  { title: "Bistro Friday Night", category: "Reels", color: "#2f3e46" },
  { title: "Protein Shake Hook", category: "UGC", color: "#7fb685" },
  { title: "Café Latte Art", category: "Reels", color: "#a0785a" },
  { title: "Podcast: Big Idea", category: "Podcast", color: "#3a3a6a" },
  { title: "Sneaker Drop Ad", category: "UGC", color: "#d64933" },
  { title: "Barbershop Glow-up", category: "Reels", color: "#454545" },
  { title: "Founder Story", category: "Podcast", color: "#6b8fa3" },
  { title: "AI Product Spot", category: "AI Video", color: "#8a5cf6" },
  { title: "AI Avatar Explainer", category: "AI Video", color: "#00b3a4" },
  { title: "Explainer: How It Works", category: "Explainer", color: "#4a90e2" },
];

export const clients = [
  "GLOW",
  "Riverside",
  "PEAK FIT",
  "Kape Co.",
  "Urban Cuts",
  "NOVA",
  "Bloom",
  "Tide",
];

export const steps = [
  {
    title: "Brief",
    text: "Goals, audience, platform and the one action viewers should take.",
  },
  {
    title: "Hook",
    text: "Pick the strongest first 3 seconds and build the story around it.",
  },
  {
    title: "Edit",
    text: "Cut, captions, sound design and color, tuned for each platform.",
  },
  {
    title: "Deliver",
    text: "Exports in every format you need, with one round of revisions included.",
  },
];

export const faqs = [
  {
    q: "What do you edit?",
    a: "UGC ads, reels and TikToks, and podcast clips for brands and local businesses.",
  },
  {
    q: "How do you price?",
    a: "Per video or monthly packages, quoted up front so nothing changes mid-project.",
  },
  {
    q: "How fast is delivery?",
    a: "Most short-form videos are delivered in 2–4 days.",
  },
  {
    q: "How many revisions?",
    a: "One full round is included; extra rounds are available.",
  },
  {
    q: "What is AI video editing?",
    a: "I combine AI tools (generated visuals, voices and avatars) with hands-on editing to make fast, scroll-stopping ads.",
  },
  {
    q: "Do you work remotely?",
    a: "Yes. I’m in the Philippines (UTC+8) and work with clients worldwide.",
  },
];

export const budgets = ["<$500", "$500–2k", "$2k+"];
