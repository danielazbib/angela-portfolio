// Presentation layer for the redesign ("Queens-born scrapbook" meets theatre).
// Case-study copy and images stay in projects.js; this file only adds how each
// project is shown: order, featured "acts", filter tags, colors and headline stats.
// Every stat here comes from Angela's own case-study copy in projects.js.

import projects from "./projects";

const img = (path) => `https://static.wixstatic.com/media/${path}`;

export const portrait = `${import.meta.env.BASE_URL}images/angela-portrait.jpg`;

export const colors = {
  powder: "#97C8E4",
  lime: "#DCDA7F",
  petal: "#E8C7CB",
  coral: "#DC7058",
  sand: "#E9E2D4",
};

// Display order on the Work page and for "Next project" links.
const meta = {
  "gabbys-dollhouse": {
    featured: true,
    client: "The LEGO Group",
    kind: "Paid media",
    filters: ["Paid", "Strategy"],
    color: colors.powder,
    stat: { value: "2×", label: "online sales" },
    blurb:
      "An 8-week paid flight across cinema, Meta and Pinterest sold a toy line that was off most retail shelves.",
    facts: [
      ["Client", "The LEGO Group"],
      ["Year", "2025"],
      ["Channels", "Cinema, Meta, Pinterest"],
    ],
    results: [
      { value: "2×", label: "online sales vs. the weeks before launch" },
      { value: "8 weeks", label: "campaign flight across cinema, Meta and Pinterest" },
      { value: "↑ YoY", label: "beat the same period last year, without retail shelves" },
    ],
  },
  "lego-youtube-shorts": {
    featured: true,
    client: "The LEGO Group",
    kind: "Global social",
    filters: ["Content"],
    color: colors.lime,
    stat: { value: "3M+", label: "views" },
    blurb: "30 Shorts in nine months on LEGO’s global YouTube channel.",
    facts: [
      ["Client", "The LEGO Group"],
      ["Channel", "YouTube Shorts"],
    ],
    results: [
      { value: "3M+", label: "views" },
      { value: "30", label: "Shorts published" },
      { value: "9 months", label: "on LEGO’s global channel" },
    ],
  },
  "keep-playing-see-what-happens": {
    featured: true,
    client: "The LEGO Group",
    kind: "Organic social",
    filters: ["Content", "Community"],
    color: colors.petal,
    stat: { value: "Global", label: "rollout" },
    blurb:
      "A 45-second mural time-lapse that took an Americas-only campaign to LEGO’s global channels.",
    extraImage: img(
      "26e8d4_0761eec1729b4efb91ca0b862b7abf65~mv2.png/v1/fill/w_780,h_1096,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/26e8d4_0761eec1729b4efb91ca0b862b7abf65~mv2.png"
    ),
    facts: [
      ["Client", "The LEGO Group"],
      ["Channels", "Meta, global"],
      ["Format", "45-second time-lapse"],
    ],
  },
  "meme-gallery": {
    client: "The LEGO Group",
    kind: "Reactive social",
    filters: ["Community", "Content"],
    color: colors.sand,
    blurb: "Reactive memes for comment replies and cultural moments.",
    results: [{ value: "40%+", label: "share rate on the channel’s most shared post of the past year" }],
  },
  "sex-after-covid": {
    client: "NYC Dept. of Health",
    kind: "Public health",
    filters: ["Content"],
    color: colors.sand,
    blurb: "Copy and translation for a sexual-health campaign for Latino and queer audiences.",
  },
  "black-scientists": {
    client: "STEAM Urban",
    kind: "Educational content",
    filters: ["Strategy", "Content"],
    color: colors.sand,
    blurb: "Research, strategy and copy for a series on Black scientists’ inventions.",
  },
  "motel-6": {
    client: "MAIP Fellowship",
    kind: "Strategy",
    filters: ["Strategy"],
    color: colors.sand,
    blurb: "A mock creative campaign for Barkley, summer 2023.",
  },
  "cuny-cheap-eats": {
    client: "CUNY",
    kind: "Instagram content",
    filters: ["Community", "Content"],
    color: colors.sand,
    blurb: "Posts that spotlight small businesses near CUNY campuses.",
  },
  "88-international": {
    client: "Nonprofit",
    kind: "Brand and social",
    filters: ["Strategy", "Content"],
    color: colors.sand,
    blurb: "Brand book, logo, palette and social for a music-education nonprofit.",
  },
};

const order = Object.keys(meta);

export const showcase = order
  .map((slug) => {
    const project = projects.find((p) => p.slug === slug);
    return project ? { ...project, ...meta[slug] } : null;
  })
  .filter(Boolean);

export const featured = showcase.filter((p) => p.featured);

export const filters = ["All", "Strategy", "Content", "Community", "Paid"];

export const proofPoints = [
  { value: "2×", label: "online sales, Gabby’s Dollhouse" },
  { value: "3M+", label: "views on LEGO YouTube Shorts" },
  { value: "Global", label: "Keep Playing, from the Americas to global" },
];

export const brands = [
  { name: "The LEGO Group", color: colors.powder, tilt: -2 },
  { name: "NYC Dept. of Health", color: colors.lime, tilt: 1.5 },
  { name: "UBS", color: colors.petal, tilt: -1 },
  { name: "Blue Cross Blue Shield", color: colors.coral, tilt: 2 },
];

export const howIWork = [
  {
    title: "Spot the culture",
    body: "Watch comments, communities and trends for what people already care about.",
    color: colors.coral,
    tilt: -1.5,
  },
  {
    title: "Find the idea",
    body: "Turn that insight into one brand idea that is simple to say.",
    color: colors.powder,
    tilt: 1,
  },
  {
    title: "Make it native",
    body: "Shape the idea for each platform’s feed, format and audience.",
    color: colors.lime,
    tilt: -0.5,
  },
  {
    title: "Test and learn",
    body: "Measure what lands, then put more behind what works.",
    color: colors.petal,
    tilt: 1.5,
  },
];
