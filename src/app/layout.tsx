import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Poppins } from "next/font/google";

import { Analytics } from "@/components/analytics";
import { AppShell } from "@/components/app-shell";
import { CommandPalette } from "@/components/command-palette";
import { FrameGutters } from "@/components/frame-gutters";
import { ThemeProvider } from "@/components/theme-provider";
import { TorchOverlay } from "@/components/torch-overlay";
import { site, socials } from "@/lib/content";

import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Headings: same face as meeticulous.com
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? site.url;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Shubham Datarkar — Founder, Marketer & Copywriter",
    template: "%s — Shubham Datarkar",
  },
  description: site.description,
  applicationName: "Shubham Datarkar",
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  category: "portfolio",
  keywords: [
    "Shubham Datarkar",
    "The Kalamwala",
    "Rajmudra Media",
    "Meeticulous",
    "Timewheel Studios",
    "copywriter Nagpur",
    "digital marketer India",
    "SEO consultant",
    "performance marketing",
    "SaaS founder",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title: "Shubham Datarkar — Founder, Marketer & Copywriter",
    description:
      "I write the copy, run the growth, and build the software. Founder of Rajmudra Media, Meeticulous and Timewheel Studios, and the pen behind The Kalamwala.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubham Datarkar — Founder, Marketer & Copywriter",
    description:
      "Build what you market. Market what you build. Nine years of copy, SEO, growth and shipping.",
    creator: "@sndatarkar",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAF8" },
    { media: "(prefers-color-scheme: dark)", color: "#0F1111" },
  ],
  colorScheme: "light dark",
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.alias,
  url: siteUrl,
  email: site.email,
  jobTitle: "Founder, Marketer & Copywriter",
  description: site.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nagpur",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  sameAs: socials.filter((s) => !s.copyable).map((social) => social.href),
  knowsAbout: [
    "Search Engine Optimization",
    "Content Marketing",
    "Performance Marketing",
    "Copywriting",
    "SaaS Product Development",
    "Brand Strategy",
  ],
  worksFor: [
    { "@type": "Organization", name: "Rajmudra Media", url: "https://rajmudramedia.com" },
    { "@type": "Organization", name: "Meeticulous", url: "https://meeticulous.com" },
    { "@type": "Organization", name: "Timewheel Studios", url: "https://timewheel.co.in" },
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: siteUrl,
  description: site.description,
  author: { "@type": "Person", name: site.name, url: siteUrl },
};

const themeInitScript = `
(function(){
  try {
    var t = localStorage.getItem('sd-theme-v2');
    var next = (t === 'light' || t === 'dark' || t === 'torch') ? t : 'light';
    var root = document.documentElement;
    root.classList.remove('light', 'dark', 'torch');
    root.classList.add(next);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`light ${poppins.variable} ${bricolage.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personJsonLd, websiteJsonLd]),
          }}
        />
        <ThemeProvider>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <FrameGutters />
          <AppShell>{children}</AppShell>
          <CommandPalette />
          <TorchOverlay />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
