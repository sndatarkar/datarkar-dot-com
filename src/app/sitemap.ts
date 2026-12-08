import type { MetadataRoute } from "next";

import { caseStudies, site } from "@/lib/content";
import { GAMES } from "@/lib/games/registry";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? site.url;
  const lastModified = new Date("2026-12-08");

  const pages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/work`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/testimonials`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/logos`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.75,
    },
  ];

  const studies: MetadataRoute.Sitemap = caseStudies.map((study) => ({
    url: `${baseUrl}/work/${study.slug}`,
    lastModified,
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  const games: MetadataRoute.Sitemap = ["/games", ...GAMES.map((g) => `/games/${g.slug}`)].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency: "daily",
    priority: 0.6,
  }));

  return [...pages, ...studies, ...games];
}
