export type LogoFamily = "core" | "lockup" | "crest" | "micro";

export type SurfaceMode = "auto" | "obsidian" | "paper" | "brand";

export type LogoBond = {
  targetId: string;
  relation: string;
};

export type LogoElement = {
  id: string;
  isotope: string;
  symbol: string;
  name: string;
  family: LogoFamily;
  familyLabel: string;
  familyColor: string;
  src: string;
  filename: string;
  dimensions: string;
  ratio: string;
  fileSize: string;
  polarity: "light-surface" | "dark-surface" | "mono" | "full-bleed";
  polarityLabel: string;
  nativeBg: string;
  summary: string;
  usage: string;
  gridArea: "primary" | "micro" | "mono" | "bolt" | "wordmark-dark" | "wordmark-light" | "seal";
  bonds: LogoBond[];
};

export const LOGO_FAMILIES: {
  id: "all" | LogoFamily;
  label: string;
  color: string;
}[] = [
  { id: "all", label: "All 7", color: "#F2F2F2" },
  { id: "core", label: "Core Marks", color: "#FE5100" },
  { id: "lockup", label: "Wordmarks", color: "#269CEF" },
  { id: "crest", label: "Crests", color: "#FFCC1C" },
  { id: "micro", label: "Micro", color: "#4AB765" },
];

export const logoElements: LogoElement[] = [
  {
    id: "sd-primary",
    isotope: "95.1",
    symbol: "Sd",
    name: "Primary Mark",
    family: "core",
    familyLabel: "Core Mark",
    familyColor: "#FE5100",
    src: "/logos/sd-primary-light.png",
    filename: "shubham-datarkar-sd-primary.png",
    dimensions: "719 × 720 px",
    ratio: "1:1",
    fileSize: "36.4 KB",
    polarity: "light-surface",
    polarityLabel: "Light surface",
    nativeBg: "#FFFFFF",
    summary:
      "The canonical Element 95 mark — bold obsidian perimeter, '95 atomic mark, and signature #FE5100 orange Sd monogram.",
    usage: "Primary brand signature, light headers, avatars, slide decks, and press kits.",
    gridArea: "primary",
    bonds: [
      { targetId: "sd-micro-dark", relation: "Dark twin" },
      { targetId: "sd-wordmark-light", relation: "Lockup" },
      { targetId: "sd-mono", relation: "Mono ink" },
    ],
  },
  {
    id: "sd-micro-dark",
    isotope: "95.2",
    symbol: "Sd⁻",
    name: "Dark Micro",
    family: "micro",
    familyLabel: "Micro Token",
    familyColor: "#4AB765",
    src: "/logos/sd-micro-dark.png",
    filename: "shubham-datarkar-sd-micro-dark.png",
    dimensions: "72 × 72 px",
    ratio: "1:1",
    fileSize: "3.5 KB",
    polarity: "dark-surface",
    polarityLabel: "Dark surface",
    nativeBg: "#0F1111",
    summary:
      "Optical micro-scale tile tuned for dark chrome — softened light-grey frame keeps the orange Sd crisp at 24–48px.",
    usage: "Dark-mode navbars, browser favicons, compact UI badges, and comment avatars.",
    gridArea: "micro",
    bonds: [
      { targetId: "sd-primary", relation: "Light twin" },
      { targetId: "sd-wordmark-dark", relation: "Lockup" },
    ],
  },
  {
    id: "sd-mono",
    isotope: "95.3",
    symbol: "Sd⁰",
    name: "Mono Stamp",
    family: "core",
    familyLabel: "Core Mark",
    familyColor: "#FE5100",
    src: "/logos/sd-mono-stamp.png",
    filename: "shubham-datarkar-sd-mono-stamp.png",
    dimensions: "696 × 711 px",
    ratio: "1:1",
    fileSize: "28.5 KB",
    polarity: "mono",
    polarityLabel: "Monochrome",
    nativeBg: "#000000",
    summary:
      "Zero-color high-contrast inverted stamp — stripped down to pure white geometry on solid black for maximum legibility.",
    usage: "Embossing, merch, single-ink print, watermarks, and monochrome partner strips.",
    gridArea: "mono",
    bonds: [
      { targetId: "sd-primary", relation: "Color base" },
      { targetId: "sd-heritage-bolt", relation: "Crest pair" },
    ],
  },
  {
    id: "sd-heritage-bolt",
    isotope: "95.4",
    symbol: "Sd⚡",
    name: "Heritage Bolt",
    family: "crest",
    familyLabel: "Heritage Crest",
    familyColor: "#FFCC1C",
    src: "/logos/sd-heritage-bolt.png",
    filename: "shubham-datarkar-sd-heritage-bolt.png",
    dimensions: "719 × 720 px",
    ratio: "1:1",
    fileSize: "36.8 KB",
    polarity: "light-surface",
    polarityLabel: "Editorial crest",
    nativeBg: "#FFFFFF",
    summary:
      "High-energy heritage seal featuring EST 1995 flanking a #FE5100 bolt inside a full-orange perimeter.",
    usage: "Stickers, newsletter mastheads, apparel patches, and launch announcements.",
    gridArea: "bolt",
    bonds: [
      { targetId: "sd-botanical-seal", relation: "Crest pair" },
      { targetId: "sd-primary", relation: "Core mark" },
    ],
  },
  {
    id: "sd-wordmark-dark",
    isotope: "95.5",
    symbol: "Sd—d",
    name: "Wordmark · Dark",
    family: "lockup",
    familyLabel: "Wordmark",
    familyColor: "#269CEF",
    src: "/logos/sd-wordmark-dark.png",
    filename: "shubham-datarkar-wordmark-dark.png",
    dimensions: "408 × 68 px",
    ratio: "6:1",
    fileSize: "6.7 KB",
    polarity: "dark-surface",
    polarityLabel: "Dark surface",
    nativeBg: "#0F1111",
    summary:
      "Wide horizontal signature pairing the ghost-framed '95 Sd element tile with full Shubham Datarkar typography for dark canvases.",
    usage: "Dark-mode website headers, keynote title slides, video intros, and GitHub banners.",
    gridArea: "wordmark-dark",
    bonds: [
      { targetId: "sd-wordmark-light", relation: "Light twin" },
      { targetId: "sd-micro-dark", relation: "Compact" },
    ],
  },
  {
    id: "sd-wordmark-light",
    isotope: "95.6",
    symbol: "Sd—l",
    name: "Wordmark · Light",
    family: "lockup",
    familyLabel: "Wordmark",
    familyColor: "#269CEF",
    src: "/logos/sd-wordmark-light.png",
    filename: "shubham-datarkar-wordmark-light.png",
    dimensions: "408 × 68 px",
    ratio: "6:1",
    fileSize: "6.6 KB",
    polarity: "light-surface",
    polarityLabel: "Light surface",
    nativeBg: "#FFFFFF",
    summary:
      "Crisp obsidian-ink horizontal lockup engineered for light surfaces, proposals, invoices, and editorial letterheads.",
    usage: "Client proposals, light-mode navigation bars, Notion docs, and print footers.",
    gridArea: "wordmark-light",
    bonds: [
      { targetId: "sd-wordmark-dark", relation: "Dark twin" },
      { targetId: "sd-primary", relation: "Compact" },
    ],
  },
  {
    id: "sd-botanical-seal",
    isotope: "95.7",
    symbol: "Sd✿",
    name: "Botanical Seal",
    family: "crest",
    familyLabel: "Poster Seal",
    familyColor: "#FF4D93",
    src: "/logos/sd-botanical-seal.png",
    filename: "shubham-datarkar-botanical-seal.png",
    dimensions: "568 × 710 px",
    ratio: "4:5",
    fileSize: "57.0 KB",
    polarity: "full-bleed",
    polarityLabel: "Full poster",
    nativeBg: "#FFFFFF",
    summary:
      "Full vertical collector emblem — solid #FE5100 orange field etched with subtle botanical linework, 1995 stamp, and stacked wordmark.",
    usage: "Book plates, merchandise, vertical posters, packaging seals, and social covers.",
    gridArea: "seal",
    bonds: [
      { targetId: "sd-heritage-bolt", relation: "Crest pair" },
      { targetId: "sd-primary", relation: "Core mark" },
    ],
  },
];
