/**
 * Single source of truth for the portfolio.
 * Edit this file to change copy, work, experience, testimonials,
 * bookshelf, bookmarks, certificates, insights, or links.
 */

export const site = {
  name: "Shubham Datarkar",
  firstName: "Shubham",
  alias: "The Kalamwala",
  role: "Founder · Marketer · Copywriter",
  tagline: "Build what you market. Market what you build.",
  heroSummaryShort:
    "Founder of Rajmudra Media, Meeticulous and Timewheel Studios, and the pen behind The Kalamwala. I write sharp copy, engineer compounding SEO & paid growth systems, and ship internet software in public.",
  heroSummaryMore:
    "Over the last 9+ years across creative agencies, D2C brands, and my own ventures, I've shipped 20+ websites, 30+ campaigns (including an IPL TVC for Disney+ Hotstar), and multiple SaaS products — always pairing crisp positioning with measurable funnels.",
  description:
    "Shubham Datarkar is a founder, marketer and copywriter from Nagpur, India. Founder of Rajmudra Media, Meeticulous and Timewheel Studios, and the pen behind The Kalamwala.",
  email: "hello@shubhamdatarkar.com",
  location: "Nagpur, India",
  url: "https://shubhamdatarkar.com",
  bookingUrl: "https://meeticulous.com/sndatarkar",
  githubUrl: "https://github.com/sndatarkar",
  githubHandle: "@sndatarkar",
  availability: "Available for select projects",
  handle: "@sndatarkar",
  yearsBadge: "9+ yrs",
} as const;

export const navLinks = [
  { label: "Work", href: "/work" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "About", href: "/about" },
] as const;

export const heroTopics = [
  { label: "Growth & SEO", href: "/#stack", color: "#FE5100" },
  { label: "Copywriting", href: "/#case-studies", color: "#FF4D93" },
  { label: "SaaS & AI", href: "/#work", color: "#269CEF" },
  { label: "GitHub", href: "https://github.com/sndatarkar", color: "#4AB765", external: true },
] as const;

export type ShowcaseSlide = {
  id: string;
  tag: string;
  title: string;
  metric: string;
  metricSub: string;
  description: string;
  accent: string;
  href: string;
  external?: boolean;
  bullets: string[];
};

export const showcaseSlides: ShowcaseSlide[] = [
  {
    id: "timewheel",
    tag: "Venture · Studio",
    title: "Timewheel Internet",
    metric: "SaaS Studio",
    metricSub: "Founder & CEO",
    description: "Internet products & calm utilities engineered to compound while you sleep.",
    accent: "#FE5100",
    href: "https://timewheel.co.in",
    external: true,
    bullets: ["Positioning & UI", "Distribution-first", "Next.js & AI"],
  },
  {
    id: "occasion-cakes",
    tag: "Case Study · Local SEO",
    title: "Occasion Cakes",
    metric: "+212%",
    metricSub: "Monthly direct orders",
    description: "40+ top-3 local pack rankings in Dubai via occasion-intent landing architecture.",
    accent: "#4AB765",
    href: "/work/occasion-cakes-local-seo",
    bullets: ["30 intent pages", "+180% GBP calls", "-45% aggregators"],
  },
  {
    id: "book-a-sloth",
    tag: "SaaS · CMO",
    title: "Book A Sloth",
    metric: "Booking SaaS",
    metricSub: "India's calmest scheduler",
    description: "Leading positioning, narrative, and organic distribution for effortless appointments.",
    accent: "#269CEF",
    href: "https://bookasloth.com",
    external: true,
    bullets: ["Product positioning", "Organic loops", "Creator funnels"],
  },
  {
    id: "corart",
    tag: "Case Study · Paid Funnel",
    title: "Corart",
    metric: "4.4x ROAS",
    metricSub: "Up from 1.6x",
    description: "Rebuilt the post-click experience & WhatsApp qualification loop on Meta.",
    accent: "#FF4D93",
    href: "/work/corart-meta-lead-gen",
    bullets: ["-52% CPL", "+168% orders", "Intent filtering"],
  },
  {
    id: "dhawade",
    tag: "Case Study · Franchise",
    title: "Dhawade Vadewale",
    metric: "7 → 19",
    metricSub: "Outlets in 12 months",
    description: "Turned a beloved regional QSR into an investor-ready franchise growth engine.",
    accent: "#FFCC1C",
    href: "/work/dhawade-vadewale-franchise",
    bullets: ["60+ inquiries/qtr", "3x sign rate", "+90% brand search"],
  },
];

export const socials = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/sndatarkar",
    handle: "github.com/sndatarkar",
    copyable: false,
  },
  {
    id: "x",
    label: "X (Twitter)",
    href: "https://x.com/sndatarkar",
    handle: "@sndatarkar",
    copyable: false,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sndatarkar",
    handle: "in/sndatarkar",
    copyable: false,
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/sndatarkar",
    handle: "@sndatarkar",
    copyable: false,
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/@sndatarkar",
    handle: "@sndatarkar",
    copyable: false,
  },
  {
    id: "email",
    label: "Email",
    href: "mailto:hello@shubhamdatarkar.com",
    handle: "hello@shubhamdatarkar.com",
    copyable: true,
  },
] as const;

export type WorkYearGroup = {
  year: string;
  items: {
    name: string;
    description: string;
    tag: string;
    tagColor: string;
    href: string;
    external?: boolean;
  }[];
};

export const workByYear: WorkYearGroup[] = [
  {
    year: "2026",
    items: [
      {
        name: "Meeticulous",
        description: "Booking software for creators, pros & bros — founder",
        tag: "SaaS",
        tagColor: "#FF4D93",
        href: "https://meeticulous.com",
        external: true,
      },
      {
        name: "Rajmudra Media",
        description: "Product studio & agency building systems clients own",
        tag: "Studio",
        tagColor: "#FE5100",
        href: "https://rajmudramedia.com",
        external: true,
      },
      {
        name: "Timewheel Studios",
        description: "Websites, apps and growth from one team",
        tag: "Studio",
        tagColor: "#269CEF",
        href: "https://timewheel.co.in",
        external: true,
      },
      {
        name: "Book A Sloth",
        description: "Led marketing & positioning as CMO (2026)",
        tag: "SaaS",
        tagColor: "#269CEF",
        href: "https://bookasloth.com",
        external: true,
      },
      {
        name: "Timewheel Internet",
        description: "Founded & ran the Pvt. Ltd. studio (Feb – Dec 2026)",
        tag: "Studio",
        tagColor: "#FE5100",
        href: "https://timewheel.co.in",
        external: true,
      },
      {
        name: "Occasion Cakes",
        description: "+212% monthly orders via local SEO architecture",
        tag: "+212%",
        tagColor: "#4AB765",
        href: "/work/occasion-cakes-local-seo",
      },
      {
        name: "Everything Powerlifting",
        description: "3x organic traffic & 887 ranking keywords content engine",
        tag: "3x SEO",
        tagColor: "#FFCC1C",
        href: "/work/everything-powerlifting-seo",
      },
    ],
  },
  {
    year: "2025",
    items: [
      {
        name: "Grey Hawks Media",
        description: "Performance marketing & acquisition systems studio",
        tag: "Agency",
        tagColor: "#FF4D93",
        href: "/about#ventures",
      },
      {
        name: "Dhawade Vadewale",
        description: "Franchise marketing funnel that scaled 7 → 19 outlets",
        tag: "7 → 19",
        tagColor: "#FFCC1C",
        href: "/work/dhawade-vadewale-franchise",
      },
      {
        name: "Stone & Acres",
        description: "Story-led real estate campaigns & 2.6x qualified visits",
        tag: "2.6x",
        tagColor: "#269CEF",
        href: "/work/stone-and-acres-land-stories",
      },
      {
        name: "Corart",
        description: "Post-click funnel rebuild delivering 4.4x Meta ROAS",
        tag: "4.4x",
        tagColor: "#FF4D93",
        href: "/work/corart-meta-lead-gen",
      },
    ],
  },
  {
    year: "2024",
    items: [
      {
        name: "Khiladi Adda",
        description: "Compliant ad-copy testing machine cutting CPI by 34%",
        tag: "-34% CPI",
        tagColor: "#4AB765",
        href: "/work/khiladi-adda-gaming-ua",
      },
      {
        name: "The Bogus Company",
        description: "Creative & advertising studio for unignorable brand ideas",
        tag: "Creative",
        tagColor: "#FE5100",
        href: "/about#ventures",
      },
      {
        name: "The Kalamwala",
        description: "Personal publishing house for non-fiction & essays (acquired)",
        tag: "Exit",
        tagColor: "#FFCC1C",
        href: "/about#experience",
      },
    ],
  },
];

export const stackGroups = [
  {
    index: "01",
    label: "Growth & SEO",
    color: "#FE5100",
    items: [
      { name: "SEO Architecture", icon: "search" },
      { name: "Local SEO", icon: "pin" },
      { name: "Content Engines", icon: "layers" },
      { name: "Conversion Funnels", icon: "funnel" },
    ],
  },
  {
    index: "02",
    label: "Copy & Brand",
    color: "#FF4D93",
    items: [
      { name: "Positioning", icon: "compass" },
      { name: "Ad Copy", icon: "pen" },
      { name: "Landing Pages", icon: "layout" },
      { name: "Editorial Story", icon: "book" },
      { name: "Brand Strategy", icon: "spark" },
    ],
  },
  {
    index: "03",
    label: "Paid & Data",
    color: "#4AB765",
    items: [
      { name: "Meta Ads", icon: "target" },
      { name: "Google Ads", icon: "chart" },
      { name: "GA4 & Attribution", icon: "pulse" },
      { name: "Creative Testing", icon: "flask" },
    ],
  },
  {
    index: "04",
    label: "AI & Shipping",
    color: "#269CEF",
    items: [
      { name: "Next.js", icon: "nextjs" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Claude & AI Workflows", icon: "claude" },
      { name: "Cursor", icon: "cursor" },
    ],
  },
] as const;

export const editorialBullets = [
  {
    lead: "I'm Shubham. I build growth engines & SaaS",
    sticker: "browser" as const,
    rest: "from positioning and sharp copy to the live product flows and organic distribution that compound.",
  },
  {
    lead: "I share the systems, playbooks, and receipts",
    sticker: "notepad" as const,
    rest: "along the way, because a real funnel breakdown beats a hundred recycled marketing threads.",
  },
  {
    lead: "Right now, I'm shipping internet products",
    sticker: "plane" as const,
    rest: "at Rajmudra Media, Meeticulous & Timewheel Studios while advising select founders on compounding acquisition.",
  },
];

export const ventureTiles = [
  {
    name: "Meeticulous",
    short: "ME",
    icon: "meeticulous",
    role: "Founder",
    href: "https://meeticulous.com",
    bg: "#FF4D93",
    fg: "#0F1111",
    external: true,
  },
  {
    name: "Rajmudra Media",
    short: "RM",
    icon: "rajmudra",
    role: "Founder",
    href: "https://rajmudramedia.com",
    bg: "#FE5100",
    fg: "#FFFFFF",
    external: true,
  },
  {
    name: "Timewheel Studios",
    short: "TS",
    icon: "wheel",
    role: "Founder",
    href: "https://timewheel.co.in",
    bg: "#269CEF",
    fg: "#0F1111",
    external: true,
  },
  {
    name: "Grey Hawks Media",
    short: "GH",
    icon: "hawk",
    role: "Co-founder",
    href: "/about#ventures",
    bg: "#FF4D93",
    fg: "#FFFFFF",
    external: false,
  },
  {
    name: "The Bogus Company",
    short: "BC",
    icon: "bogus",
    role: "Founder",
    href: "/about#ventures",
    bg: "#269CEF",
    fg: "#0F1111",
    external: false,
  },
] as const;

export const insightsKpis = [
  { label: "Websites shipped", value: "20+", delta: "+24%", positive: true },
  { label: "Campaigns run", value: "30+", delta: "+18%", positive: true },
  { label: "Content pieces", value: "200+", delta: "+42%", positive: true },
  { label: "Avg. client lift", value: "3.1x", delta: "+12.4%", positive: true },
] as const;

export const insightsSeries = {
  bestLabel: "Best month",
  bestValue: "4.4x ROAS",
  rangeLabel: "Last 7 quarters · Compounding growth index",
  points: [
    { label: "Q3 '24", primary: 42, secondary: 64 },
    { label: "Q4 '24", primary: 58, secondary: 78 },
    { label: "Q1 '25", primary: 54, secondary: 85 },
    { label: "Q2 '25", primary: 71, secondary: 108 },
    { label: "Q3 '25", primary: 88, secondary: 132 },
    { label: "Q4 '25", primary: 112, secondary: 164 },
    { label: "Q1 '26", primary: 126, secondary: 182 },
  ],
};

export type HeatmapMilestone = {
  week: number;
  day: number;
  label: string;
  kind: "bolt" | "spark" | "star" | "rocket" | "flame" | "gem";
  color: string;
};

export const heatmapMilestones: HeatmapMilestone[] = [
  { week: 5, day: 2, label: "Launched Occasion Cakes local SEO engine", kind: "spark", color: "#FFCC1C" },
  { week: 12, day: 5, label: "Shipped Dhawade Vadewale franchise site", kind: "star", color: "#4AB765" },
  { week: 18, day: 0, label: "Co-founded Grey Hawks Media", kind: "bolt", color: "#269CEF" },
  { week: 25, day: 3, label: "Corart Meta funnel crossed 4.4x ROAS", kind: "flame", color: "#FF4D93" },
  { week: 32, day: 1, label: "Founded Timewheel Internet", kind: "rocket", color: "#FE5100" },
  { week: 39, day: 4, label: "Joined Book A Sloth as CMO", kind: "gem", color: "#4AB765" },
  { week: 46, day: 2, label: "Everything Powerlifting hit 3x organic", kind: "star", color: "#FFCC1C" },
];

export type BookItem = {
  id: string;
  title: string;
  author: string;
  subtitle: string;
  spineBg: string;
  spineText: string;
  accent: string;
  coverBg: string;
  coverText: string;
  heightClass: string;
  spineFont?: "serif" | "sans" | "mono";
  note?: string;
  /** Set when the title is in Devanagari. */
  lang?: "hi" | "mr";
};

export const bookshelf: BookItem[] = [
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    subtitle: "Tiny Changes, Remarkable Results",
    spineBg: "#F2F2F2",
    spineText: "#0F1111",
    accent: "#FE5100",
    coverBg: "#F2F2F2",
    coverText: "#0F1111",
    heightClass: "h-[212px]",
    spineFont: "sans",
    note: "Systems beat goals. The operating manual behind compounding work.",
  },
  {
    id: "breakthrough-advertising",
    title: "Breakthrough Advertising",
    author: "Eugene Schwartz",
    subtitle: "Market Awareness & Sophistication",
    spineBg: "#1A1D24",
    spineText: "#FFCC1C",
    accent: "#FFCC1C",
    coverBg: "#1A1D24",
    coverText: "#F2F2F2",
    heightClass: "h-[228px]",
    spineFont: "sans",
    note: "You never create desire — you channel what already exists in the market.",
  },
  {
    id: "shoe-dog",
    title: "Shoe Dog",
    author: "Phil Knight",
    subtitle: "A Memoir by the Creator of Nike",
    spineBg: "#0F1111",
    spineText: "#FE5100",
    accent: "#FE5100",
    coverBg: "#0F1111",
    coverText: "#F2F2F2",
    heightClass: "h-[216px]",
    spineFont: "sans",
    note: "Honest founder chaos before the legend got polished.",
  },
  {
    id: "ogilvy",
    title: "Ogilvy on Advertising",
    author: "David Ogilvy",
    subtitle: "The Craft of Selling with Words",
    spineBg: "#FF4D93",
    spineText: "#FFFFFF",
    accent: "#FFCC1C",
    coverBg: "#FF4D93",
    coverText: "#FFFFFF",
    heightClass: "h-[220px]",
    spineFont: "sans",
    note: "Research deeply, respect the reader's intelligence, measure the response.",
  },
  {
    id: "steve-jobs",
    title: "Steve Jobs",
    author: "Walter Isaacson",
    subtitle: "Taste, Focus & Product Obsession",
    spineBg: "#F2F2F2",
    spineText: "#0F1111",
    accent: "#269CEF",
    coverBg: "#FFFFFF",
    coverText: "#0F1111",
    heightClass: "h-[234px]",
    spineFont: "sans",
    note: "Saying no to a hundred good ideas so one great thing survives.",
  },
  {
    id: "obviously-awesome",
    title: "Obviously Awesome",
    author: "April Dunford",
    subtitle: "How to Nail Product Positioning",
    spineBg: "#FE5100",
    spineText: "#0F1111",
    accent: "#0F1111",
    coverBg: "#FE5100",
    coverText: "#0F1111",
    heightClass: "h-[206px]",
    spineFont: "sans",
    note: "Context changes everything a buyer notices about your product.",
  },
  {
    id: "psychology-of-money",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    subtitle: "Timeless Lessons on Wealth & Patience",
    spineBg: "#4AB765",
    spineText: "#0F1111",
    accent: "#F2F2F2",
    coverBg: "#4AB765",
    coverText: "#0F1111",
    heightClass: "h-[214px]",
    spineFont: "sans",
    note: "Tail events and staying in the game long enough for compounding to show.",
  },
  {
    id: "meditations",
    title: "Meditations",
    author: "Marcus Aurelius",
    subtitle: "Notes to Myself",
    spineBg: "#1A1D24",
    spineText: "#F2F2F2",
    accent: "#FF4D93",
    coverBg: "#1A1D24",
    coverText: "#F2F2F2",
    heightClass: "h-[214px]",
    spineFont: "sans",
    note: "The obstacle is the way. Calm clarity under pressure.",
  },
  {
    id: "zero-to-one",
    title: "Zero to One",
    author: "Peter Thiel",
    subtitle: "Notes on Startups, or How to Build the Future",
    spineBg: "#269CEF",
    spineText: "#0F1111",
    accent: "#0F1111",
    coverBg: "#269CEF",
    coverText: "#0F1111",
    heightClass: "h-[210px]",
    spineFont: "mono",
    note: "Distribution matters as much as product. Escape competition through clarity.",
  },
  {
    id: "naval",
    title: "Almanack of Naval",
    author: "Eric Jorgenson",
    subtitle: "Wealth, Leverage & Specific Knowledge",
    spineBg: "#FFCC1C",
    spineText: "#0F1111",
    accent: "#FE5100",
    coverBg: "#FFCC1C",
    coverText: "#0F1111",
    heightClass: "h-[212px]",
    spineFont: "sans",
    note: "Code and media are permissionless leverage.",
  },
];

export const bookmarks = [
  {
    title: "How to Do Great Work",
    source: "paulgraham.com",
    kind: "essay" as const,
    href: "https://paulgraham.com/greatwork.html",
  },
  {
    title: "The Power of Words & Persuasion",
    source: "youtube.com",
    kind: "youtube" as const,
    href: "https://www.youtube.com",
  },
  {
    title: "Why Positioning Is the Multiplier Behind Every Funnel",
    source: "x.com",
    kind: "x" as const,
    href: "https://x.com/sndatarkar",
  },
  {
    title: "How to Get Rich (Without Getting Lucky)",
    source: "nav.al",
    kind: "essay" as const,
    href: "https://nav.al/rich",
  },
  {
    title: "The Boron Letters — Gary Halbert on Direct Response",
    source: "thegaryhalbertletter.com",
    kind: "book" as const,
    href: "https://www.thegaryhalbertletter.com",
  },
  {
    title: "1,000 True Fans — Kevin Kelly",
    source: "kk.org",
    kind: "essay" as const,
    href: "https://kk.org/thetechnium/1000-true-fans/",
  },
  {
    title: "Good Strategy / Bad Strategy — Kernel Breakdown",
    source: "fs.blog",
    kind: "essay" as const,
    href: "https://fs.blog",
  },
  {
    title: "Building Distribution Before Building Features",
    source: "github.com/sndatarkar",
    kind: "x" as const,
    href: "https://github.com/sndatarkar",
  },
];

export const certificates = [
  {
    title: "Disney+ Hotstar IPL TVC Campaign",
    issuer: "8Spades Advertising",
    year: "2023",
    kind: "award" as const,
    href: "/about#experience",
  },
  {
    title: "Search Engine Optimization & Technical Architecture",
    issuer: "Growth Systems",
    year: "2025",
    kind: "search" as const,
    href: "/work/everything-powerlifting-seo",
  },
  {
    title: "Meta Performance & Paid Acquisition Systems",
    issuer: "Meta Blueprint",
    year: "2024",
    kind: "target" as const,
    href: "/work/corart-meta-lead-gen",
  },
  {
    title: "The Kalamwala — Founder & Acquisition Exit",
    issuer: "Publishing",
    year: "2025",
    kind: "pen" as const,
    href: "/about#experience",
  },
  {
    title: "Google Ads Search & Conversion Measurement",
    issuer: "Google Skillshop",
    year: "2024",
    kind: "chart" as const,
    href: "/work/khiladi-adda-gaming-ua",
  },
  {
    title: "AI-Assisted Product & Workflow Engineering",
    issuer: "Timewheel Internet",
    year: "2026",
    kind: "spark" as const,
    href: "/about#ventures",
  },
];

export const stats = [
  { value: "9+", label: "Years in the trade", sub: "Copy, SEO & growth" },
  { value: "5", label: "Ventures", sub: "Studio · SaaS · media" },
  { value: "20+", label: "Websites shipped", sub: "Designed, built, launched" },
  { value: "30+", label: "Campaigns run", sub: "Across India & beyond" },
] as const;

export const companies = [
  {
    name: "Meeticulous",
    kind: "Booking software",
    icon: "meeticulous",
    role: "Founder",
    since: "2026",
    blurb: "One link to get booked, paid and reminded.",
    url: "https://meeticulous.com",
  },
  {
    name: "Rajmudra Media",
    kind: "Product studio & agency",
    icon: "rajmudra",
    role: "Founder",
    since: "2026",
    blurb: "Websites, apps and growth on systems you own.",
    url: "https://rajmudramedia.com",
  },
  {
    name: "Timewheel Studios",
    kind: "Design & build studio",
    icon: "wheel",
    role: "Founder",
    since: "2026",
    blurb: "One team to design, build and grow you online.",
    url: "https://timewheel.co.in",
  },
  {
    name: "The Bogus Company",
    kind: "Creative & ads studio",
    icon: "bogus",
    role: "Founder",
    since: "2021",
    blurb: "Where ideas dress up as ads and refuse to be ignored.",
    url: null,
  },
  {
    name: "Grey Hawks Media",
    kind: "Performance marketing",
    icon: "hawk",
    role: "Co-founder",
    since: "2025",
    blurb: "Acquisition systems built to scale without losing the plot.",
    url: null,
  },
] as const;

export const capabilities = [
  {
    index: "01",
    title: "Growth systems",
    text: "SEO architecture, content engines and funnels engineered to compound for years — not campaigns that spike and die.",
  },
  {
    index: "02",
    title: "Performance marketing",
    text: "Profitable paid acquisition with a testing system that keeps it profitable after the launch high wears off.",
  },
  {
    index: "03",
    title: "AI workflows",
    text: "Automation that compresses research, drafting and production so one operator can do the work of a team.",
  },
  {
    index: "04",
    title: "SaaS products",
    text: "Internet products shipped end to end — the positioning, the interface, the code and the distribution.",
  },
  {
    index: "05",
    title: "Content & story",
    text: "Editorial systems and copy that demonstrate thinking, earn trust and feed every other channel.",
  },
  {
    index: "06",
    title: "Founder advisory",
    text: "Distribution-first strategy from someone who still has skin in the game and receipts to prove it.",
  },
] as const;

export const principles = [
  {
    title: "Systems over hustle",
    text: "Build mechanisms that compound, then remove yourself from the loop. Effort that depends on your presence is a job, not a system.",
  },
  {
    title: "Compounding over campaigns",
    text: "Own assets that grow without linear effort. Campaigns end; pages that rank, products that sell and audiences that trust do not.",
  },
  {
    title: "Ownership over employment",
    text: "Build things you control. Rented platforms are borrowed leverage, and borrowed leverage can be revoked by an algorithm you did not vote for.",
  },
  {
    title: "Receipts over theories",
    text: "Every framework has a project behind it. If I have not shipped it, I do not sell it. Skin in the game is the credential.",
  },
  {
    title: "Depth over breadth",
    text: "Become the clear best answer to one question before chasing the next. Authority compounds; vague competence does not.",
  },
  {
    title: "Judgement-led AI",
    text: "AI accelerates the work; it never replaces the thinking. It multiplies output when judgement is there and mistakes when it is not.",
  },
] as const;

/** About page intro. Plain first-person copy; edit freely. */
export const aboutIntro = {
  paragraphs: [
    "I'm Shubham N Datarkar — a founder, marketer and copywriter from Nagpur, India. A lot of people know me as The Kalamwala, the pen name behind the writing brand I started in 2020 and sold in 2025.",
    "I started out in 2018 as a content marketer at Nexon Mediatech, then spent the next few years writing for brands at 8Spades Advertising, The Fleek Media and Zest Creative — ad copy, launch campaigns, and an IPL TVC for Disney+ Hotstar along the way.",
    "The founder side came next. I co-founded Grey Hawks Media for performance marketing in 2025, then spent 2026 building Timewheel Internet as Founder & CEO and leading marketing as CMO at Book A Sloth. In December 2026 I moved on from both to start three things of my own: Rajmudra Media, a product studio and agency; Meeticulous, booking software for creators, pros & bros; and Timewheel Studios, a design-and-build studio.",
    "My work sits where writing, growth and software meet: positioning and copy, SEO that compounds, paid funnels that pay back, and the Next.js products that hold it all together. So far that's 20+ websites, 30+ campaigns and 200+ stories.",
  ],
  facts: [
    { label: "Based in", value: "Nagpur, Maharashtra, India" },
    { label: "Building", value: "Rajmudra Media · Meeticulous · Timewheel Studios" },
    { label: "Also running", value: "Grey Hawks Media (co-founder) · The Bogus Company" },
    { label: "Previously", value: "CMO, Book A Sloth · Founder & CEO, Timewheel Internet" },
    { label: "Writes as", value: "The Kalamwala" },
    { label: "Craft", value: "Copywriting · SEO · Performance marketing · Product" },
  ],
  hangoutsLead: "You may find me at",
  hangouts: [
    { name: "Starbucks", icon: "coffee" },
    { name: "Burger King", icon: "burger" },
    { name: "the nearest chai tapri", icon: "coffee" },
  ],
  hangoutsTail: "— laptop open, probably rewriting a headline.",
} as const;

export const experience = [
  {
    period: "Dec 2026 — Present",
    company: "Rajmudra Media",
    role: "Founder",
    detail: "Product studio and digital agency: websites, apps, SEO and ads on systems clients own.",
    current: true,
  },
  {
    period: "Dec 2026 — Present",
    company: "Meeticulous",
    role: "Founder",
    detail: "Booking software for creators and professionals — UPI checkout, WhatsApp reminders, GST invoices.",
    current: true,
  },
  {
    period: "Dec 2026 — Present",
    company: "Timewheel Studios",
    role: "Founder",
    detail: "Design and build studio for websites, apps and the growth that fills them.",
    current: true,
  },
  {
    period: "Feb 2026 — Dec 2026",
    company: "Timewheel Internet Pvt. Ltd.",
    role: "Founder & CEO",
    detail: "Built internet products that helped small businesses make the most of their time.",
    current: false,
  },
  {
    period: "2026 — Dec 2026",
    company: "Book A Sloth",
    role: "Chief Marketing Officer",
    detail: "Led marketing and positioning for India's calmest booking platform.",
    current: false,
  },
  {
    period: "Mar 2025 — Present",
    company: "Grey Hawks Media",
    role: "Co-founder & Marketing Strategy Lead",
    detail: "Led brand, performance, SEO and content systems while building scalable acquisition frameworks.",
    current: true,
  },
  {
    period: "Apr 2024 — Mar 2025",
    company: "Zest Creative",
    role: "Content Marketing Strategist",
    detail: "Planned and executed content and SEM strategies across channels to drive measurable outcomes.",
    current: false,
  },
  {
    period: "Jan 2024 — Apr 2024",
    company: "The Fleek Media",
    role: "Senior Copywriter",
    detail: "Delivered brand, performance and SEO-driven copy across ads, campaigns and digital assets.",
    current: false,
  },
  {
    period: "Jun 2021 — Jan 2024",
    company: "8Spades Advertising",
    role: "Creative Copywriter",
    detail: "Wrote multi-channel campaigns across digital, print and paid media — including an IPL-era TVC for Disney+ Hotstar.",
    current: false,
  },
  {
    period: "Mar 2020 — Jun 2025",
    company: "The Kalamwala",
    role: "Founder (acquired)",
    detail: "Built a personal publishing platform for non-fiction writing, marketing insights and long-form thinking.",
    current: false,
  },
  {
    period: "May 2018 — Oct 2019",
    company: "Nexon Mediatech",
    role: "Content Marketer",
    detail: "Owned content, SEO strategy and social presence to support lead generation and brand visibility.",
    current: false,
  },
] as const;

export type CaseStudy = {
  slug: string;
  client: string;
  sector: string;
  title: string;
  summary: string;
  badge?: string;
  badgeColor: string;
  sticker: "seo" | "franchise" | "story" | "meta" | "gaming" | "strength";
  metric: { value: string; label: string };
  timeline: string;
  budget: string;
  services: string[];
  problem: string;
  approach: string;
  execution: string[];
  results: { kpi: string; before: string; after: string; delta: string }[];
  lesson: string;
  quote?: { text: string; author: string; role: string };
  featured?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "occasion-cakes-local-seo",
    client: "Occasion Cakes",
    sector: "D2C · Bakery (UAE)",
    title: "Ranking a UAE cake shop #1 for 40+ local searches",
    summary:
      "A local-SEO system that turned a Dubai bakery from invisible to the first result customers see.",
    badge: "+212%",
    badgeColor: "#4AB765",
    sticker: "seo",
    metric: { value: "+212%", label: "Online orders / month" },
    timeline: "5 months",
    budget: "₹3L total",
    services: ["Local SEO", "Content", "Google Business"],
    problem:
      "Occasion Cakes baked beautifully but was invisible in local search. Orders came from walk-ins and aggregators that ate the margin. Search for 'birthday cake near me' surfaced everyone but them.",
    approach:
      "Own local intent end to end. Treat the Google Business Profile as the storefront, build occasion-and-location landing pages, and engineer review velocity — instead of chasing one generic 'cake shop Dubai' term.",
    execution: [
      "Rebuilt and optimised the Google Business Profile with categories, photos and posts.",
      "Shipped 30 occasion and location landing pages for birthdays, weddings and corporate orders.",
      "Added LocalBusiness and FAQ schema, plus a review-request system.",
      "Localised key pages for Arabic search intent.",
    ],
    results: [
      { kpi: "Local pack rankings", before: "0 terms", after: "40+ in top 3", delta: "Top 3" },
      { kpi: "Online orders / mo", before: "~70", after: "218", delta: "+212%" },
      { kpi: "GBP calls / mo", before: "90", after: "252", delta: "+180%" },
      { kpi: "Aggregator dependence", before: "65%", after: "36%", delta: "-45%" },
    ],
    lesson:
      "Occasion-intent content — '1st birthday cake Dubai' — outperformed generic head terms by a wide margin. We would start the location-page build in week one next time.",
    quote: {
      text: "We went from invisible to the first result customers see. Most of our orders now come direct, not through aggregators.",
      author: "Fatima A.",
      role: "Owner, Occasion Cakes",
    },
    featured: true,
  },
  {
    slug: "dhawade-vadewale-franchise",
    client: "Dhawade Vadewale",
    sector: "QSR · Maharashtrian",
    title: "Turning a beloved vada shop into a franchise magnet",
    summary:
      "A franchise marketing system that gave a regional favourite the language and funnel to expand.",
    badge: "7 → 19",
    badgeColor: "#FFCC1C",
    sticker: "franchise",
    metric: { value: "7 → 19", label: "Outlets in 12 months" },
    timeline: "12 months",
    budget: "₹6L / year",
    services: ["Franchise Marketing", "Brand", "Content"],
    problem:
      "Dhawade Vadewale had genuine local love but no system to convert that affection into franchise expansion. Interested investors had nowhere to go and nothing to read.",
    approach:
      "Productise the franchise story. Build an inquiry-to-onboarding funnel and prove the operating system, not just the food.",
    execution: [
      "Built a franchise microsite with a clear investor narrative.",
      "Produced an investor deck and a unit-economics one-pager.",
      "Ran story-led local content and PR to build credibility.",
      "Wired an inquiry funnel from form to onboarding call.",
    ],
    results: [
      { kpi: "Outlets", before: "7", after: "19", delta: "+171%" },
      { kpi: "Franchise inquiries / qtr", before: "~8", after: "60+", delta: "+650%" },
      { kpi: "Inquiry → signed", before: "5%", after: "15%", delta: "3x" },
      { kpi: "Brand search volume", before: "Base", after: "+90%", delta: "+90%" },
    ],
    lesson:
      "Investors buy a proven, repeatable system — not nostalgia. The unit-economics one-pager closed more conversations than any ad.",
    quote: {
      text: "We had the product and the love. Shubham gave us the system that made expansion inevitable.",
      author: "Rohit D.",
      role: "Founder, Dhawade Vadewale",
    },
    featured: true,
  },
  {
    slug: "stone-and-acres-land-stories",
    client: "Stone & Acres",
    sector: "Real Estate · Plotted Land",
    title: "Selling land by turning plots into life stories",
    summary:
      "Narrative campaigns and a qualifying funnel that made a commodity plot feel like a future.",
    badge: "2.6x",
    badgeColor: "#269CEF",
    sticker: "story",
    metric: { value: "2.6x", label: "Qualified site visits" },
    timeline: "4 months",
    budget: "₹18L ad + content",
    services: ["Campaign", "Copywriting", "Performance"],
    problem:
      "Plotted land is a commodity, so every competitor sold on price and drowned in low-quality leads. Stone & Acres needed buyers who were serious, not just curious.",
    approach:
      "Stop selling land; start selling the life it makes possible. Pair narrative campaigns with a qualifying funnel so spend chased intent, not clicks.",
    execution: [
      "Wrote story-led ad scripts that turned plots into futures.",
      "Built persona landing pages for retirement, investment and second homes.",
      "Added a lead-qualification step before the sales handoff.",
      "Layered retargeting around the story arc.",
    ],
    results: [
      { kpi: "Cost per qualified lead", before: "₹2,400", after: "₹1,490", delta: "-38%" },
      { kpi: "Qualified site visits", before: "Base", after: "2.6x", delta: "+160%" },
      { kpi: "Lead → site visit", before: "19%", after: "27%", delta: "+44%" },
      { kpi: "Junk leads", before: "High", after: "Low", delta: "-50%" },
    ],
    lesson:
      "Story did the qualifying that discounts never could — it attracted buyers who could already picture themselves there.",
    quote: {
      text: "He didn't write us ads. He wrote the reason people finally said yes to a piece of land.",
      author: "Anjali M.",
      role: "Sales Lead, Stone & Acres",
    },
    featured: true,
  },
  {
    slug: "corart-meta-lead-gen",
    client: "Corart",
    sector: "D2C · Custom Art",
    title: "Meta lead-gen that turned clicks into customers",
    summary:
      "A rebuilt post-click experience that made the same ad budget produce a different business.",
    badge: "4.4x",
    badgeColor: "#FF4D93",
    sticker: "meta",
    metric: { value: "4.4x", label: "Return on ad spend" },
    timeline: "4 months",
    budget: "₹12L spend",
    services: ["Performance", "Landing Pages", "Creative"],
    problem:
      "Corart got clicks but not customers. A high-consideration custom product leaked at every post-click step, and cheap clicks were quietly burning budget.",
    approach:
      "Fix the post-click experience and qualify intent before scaling spend, so every rupee chased a buyer, not a browser.",
    execution: [
      "Rebuilt the landing page around the custom-art journey.",
      "Added intent-qualifying questions to the lead form.",
      "Ran structured creative testing on Meta.",
      "Set up a fast WhatsApp follow-up for warm leads.",
    ],
    results: [
      { kpi: "ROAS", before: "1.6x", after: "4.4x", delta: "+175%" },
      { kpi: "Cost per lead", before: "₹540", after: "₹260", delta: "-52%" },
      { kpi: "Lead → order", before: "12%", after: "21%", delta: "+71%" },
      { kpi: "Monthly orders", before: "44", after: "118", delta: "+168%" },
    ],
    lesson:
      "Qualifying intent upfront beat chasing cheap clicks every time. The WhatsApp follow-up closed the leads ads alone never would.",
    quote: {
      text: "Same budget, completely different business. The funnel finally turned interest into paying customers.",
      author: "Karan V.",
      role: "Founder, Corart",
    },
    featured: true,
  },
  {
    slug: "khiladi-adda-gaming-ua",
    client: "Khiladi Adda",
    sector: "Real-Money Gaming",
    title: "Ad copy that cut cost-per-install for a gaming app",
    summary:
      "A compliant hook library and weekly testing matrix that beat creative fatigue at scale.",
    badge: "-34% CPI",
    badgeColor: "#FE5100",
    sticker: "gaming",
    metric: { value: "-34%", label: "Cost per install" },
    timeline: "6 months",
    budget: "₹40L+ media",
    services: ["Ad Copy", "Performance", "Creative Testing"],
    problem:
      "Khiladi Adda was scaling spend while CPI crept up and creative fatigued fast. In a heavily policy-restricted category, the usual aggressive hooks were not an option.",
    approach:
      "Make copy a system, not a guess. Build a compliant hook library and run a disciplined weekly testing matrix so winners replaced losers before fatigue hit.",
    execution: [
      "Built a hook library of compliant, emotion-led angles.",
      "Ran a weekly variant-testing matrix across Google and Meta.",
      "Tightened message-match between ad and landing page.",
      "Killed fatigued creative on a fixed cadence, not on vibes.",
    ],
    results: [
      { kpi: "Cost per install", before: "₹118", after: "₹78", delta: "-34%" },
      { kpi: "Install volume / mo", before: "21K", after: "46K", delta: "+120%" },
      { kpi: "Ad CTR", before: "1.3%", after: "2.1%", delta: "+61%" },
      { kpi: "Creative lifespan", before: "3 days", after: "9 days", delta: "+200%" },
    ],
    lesson:
      "The hook mattered more than the offer, and the volume of compliant variants is what actually beat fatigue. Systematise creation or the account stalls.",
    quote: {
      text: "He turned our ad copy into a machine. We finally scaled installs without watching CPI run away.",
      author: "Siddharth S.",
      role: "Marketing Head, Khiladi Adda",
    },
    featured: false,
  },
  {
    slug: "everything-powerlifting-seo",
    client: "Everything Powerlifting",
    sector: "D2C · Strength Gear",
    title: "Tripling organic traffic for a powerlifting-gear brand",
    summary:
      "A content engine built around what lifters actually search — then wired into the shop.",
    badge: "3x SEO",
    badgeColor: "#269CEF",
    sticker: "strength",
    metric: { value: "3x", label: "Organic traffic / month" },
    timeline: "9 months",
    budget: "Ongoing retainer",
    services: ["SEO", "Content", "Funnel"],
    problem:
      "Everything Powerlifting made gear serious lifters wanted, but organic search barely knew it existed. Around 290 visits a month, 100 ranking keywords and zero paid traffic meant growth depended entirely on organic they were not capturing.",
    approach:
      "Win the questions before the purchase. Build a content engine around what lifters actually search — squat pain, deadlift variations, workout math — then rank product pages for high-intent commercial terms and interlink readers into the shop.",
    execution: [
      "Built a blog engine targeting lifter informational intent.",
      "Optimised product pages for commercial head terms like 'deadlift shoes' and 'squat shoes'.",
      "Interlinked informational articles into matching product pages.",
      "Added schema and technical fixes to win image and rich-result SERP features.",
    ],
    results: [
      { kpi: "Organic traffic / mo", before: "292", after: "889", delta: "+205%" },
      { kpi: "Organic keywords", before: "100", after: "887", delta: "9x" },
      { kpi: "Ranking keywords tracked", before: "18", after: "80", delta: "+344%" },
      { kpi: "'deadlift shoes' (2.9K vol)", before: "#5", after: "#2", delta: "Top 2" },
    ],
    lesson:
      "Informational content built the top of the funnel that product-page SEO alone never could. Interlinking turned readers into shoppers — and AI citations nearly tripled as the library grew.",
    featured: false,
  },
];

export const featuredCaseStudies = caseStudies.filter((study) => study.featured);

export type TestimonialItem = {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  accent: string;
  caseStudySlug?: string;
};

export const testimonials: TestimonialItem[] = [
  {
    quote: "Shubham brings rare clarity. His strategies are grounded, actionable, and built for scale.",
    name: "Sri",
    role: "Founder & CEO",
    company: "Ad Agency",
    initials: "SR",
    accent: "#FE5100",
  },
  {
    quote: "No fluff. No jargon. Just systems that work.",
    name: "Siddharth Shrivastava",
    role: "Marketing Head",
    company: "Khiladi Adda",
    initials: "SS",
    accent: "#4AB765",
    caseStudySlug: "khiladi-adda-gaming-ua",
  },
  {
    quote:
      "He thinks like a strategist and writes like a storyteller. That combination is dangerous in a good way.",
    name: "Arjun Ravikumar",
    role: "Agency Partner",
    company: "TGH",
    initials: "AR",
    accent: "#FF4D93",
  },
  {
    quote:
      "A quirky copywriter whose ideas always come with a twist that makes brands stand out — clever, memorable, and full of personality.",
    name: "Sandhiya Dharshini",
    role: "Key Account Manager",
    company: "8Spades",
    initials: "SD",
    accent: "#269CEF",
  },
  {
    quote:
      "We went from invisible to the first result customers see. Most of our orders now come direct, not through aggregators.",
    name: "Fatima A.",
    role: "Owner",
    company: "Occasion Cakes",
    initials: "FA",
    accent: "#FFCC1C",
    caseStudySlug: "occasion-cakes-local-seo",
  },
  {
    quote:
      "We had the product and the love. Shubham gave us the system that made expansion inevitable.",
    name: "Rohit D.",
    role: "Founder",
    company: "Dhawade Vadewale",
    initials: "RD",
    accent: "#4AB765",
    caseStudySlug: "dhawade-vadewale-franchise",
  },
  {
    quote:
      "He didn't write us ads. He wrote the reason people finally said yes to a piece of land.",
    name: "Anjali M.",
    role: "Sales Lead",
    company: "Stone & Acres",
    initials: "AM",
    accent: "#FE5100",
    caseStudySlug: "stone-and-acres-land-stories",
  },
  {
    quote:
      "Same budget, completely different business. The funnel finally turned interest into paying customers.",
    name: "Karan V.",
    role: "Founder",
    company: "Corart",
    initials: "KV",
    accent: "#FF4D93",
    caseStudySlug: "corart-meta-lead-gen",
  },
  {
    quote:
      "He turned our ad copy into a machine. We finally scaled installs without watching CPI run away.",
    name: "Siddharth S.",
    role: "Marketing Head",
    company: "RMG",
    initials: "SM",
    accent: "#269CEF",
    caseStudySlug: "khiladi-adda-gaming-ua",
  },
];

/** Footer sentence: each list is a tap-to-cycle chip. First item shows first. */
export const footerIntro = {
  names: [
    { label: "Shubham N Datarkar", image: "/profile.webp" },
    { label: "The Kalamwala", icon: "pen" },
  ],
  professions: [
    { label: "marketer", icon: "chart" },
    { label: "copywriter", icon: "pen" },
    { label: "product builder", icon: "layers" },
  ],
  cities: ["Nagpur", "Pune", "Mumbai", "Chennai"],
  // photo: shown on hover of "like this". Placeholder until real shots land in /public.
  places: [
    { label: "Starbucks", icon: "coffee", photo: "/profile.webp" },
    { label: "Burger King", icon: "burger", photo: "/profile.webp" },
    { label: "a chai tapri", icon: "coffee", photo: "/profile.webp" },
    { label: "Eureka Coworking", icon: "bulb", photo: "/profile.webp" },
    { label: "my desk at home", icon: "home", photo: "/profile.webp" },
  ],
} as const;

export const footerQuote = {
  text: "The soul becomes dyed with the color of its thoughts.",
  author: "Marcus Aurelius",
} as const;

export const portfolioCounts = [
  { count: "20+", label: "Websites crafted" },
  { count: "8+", label: "SaaS products rolled out" },
  { count: "200+", label: "Content pieces penned" },
  { count: "30+", label: "Campaigns launched" },
  { count: "6+", label: "Personal projects deployed" },
] as const;

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

export function getNextCaseStudy(slug: string) {
  const index = caseStudies.findIndex((study) => study.slug === slug);
  return caseStudies[(index + 1) % caseStudies.length];
}

/* ------------------------------------------------------------------ */
/*  Homepage profile (X-style above-the-fold)                           */
/*  Edit these to change the profile card, right rail, and numbers.     */
/* ------------------------------------------------------------------ */

export const profile = {
  displayName: "Shubham Datarkar",
  handle: "@sndatarkar",
  countryTag: "IN",
  bio: "Writer at the core. I build what I market and market what I build — founder of Rajmudra Media, Meeticulous and Timewheel Studios, and the pen behind The Kalamwala.",
  role: "Founder & Copywriter",
  location: "Nagpur, Maharashtra",
  link: {
    label: "github.com/sndatarkar",
    href: "https://github.com/sndatarkar",
  },
  since: "Building since 2017",
  /**
   * Optional cover photo. Drop a ~1500×500 image into /public and set the
   * path here (e.g. "/cover.jpg"). When null, the brand palette cover is used.
   */
  coverImage: null as string | null,
  stats: [
    { value: "20+", label: "Websites" },
    { value: "30+", label: "Campaigns" },
    { value: "200+", label: "Stories" },
    { value: "9+", label: "Years" },
  ],
  trustedCompanies: ["Occasion Cakes", "Dhawade Vadewale", "Corart"],
} as const;

export type RecentUpdate = {
  category: string;
  title: string;
  href: string;
  external?: boolean;
};

export const recentUpdates: RecentUpdate[] = [
  {
    category: "Now building · Meeticulous",
    title: "Booking software for creators, pros & bros",
    href: "https://meeticulous.com",
    external: true,
  },
  {
    category: "Founded · Rajmudra Media",
    title: "A product studio building systems you own",
    href: "https://rajmudramedia.com",
    external: true,
  },
  {
    category: "Launched · Timewheel Studios",
    title: "Websites, apps & growth from one team",
    href: "https://timewheel.co.in",
    external: true,
  },
  {
    category: "Case study · Local SEO",
    title: "Occasion Cakes: +212% direct orders",
    href: "/work/occasion-cakes-local-seo",
  },
  {
    category: "Case study · Meta funnel",
    title: "Corart: 1.6x → 4.4x ROAS",
    href: "/work/corart-meta-lead-gen",
  },
  {
    category: "Open source · GitHub",
    title: "Experiments & tools on @sndatarkar",
    href: "https://github.com/sndatarkar",
    external: true,
  },
];
