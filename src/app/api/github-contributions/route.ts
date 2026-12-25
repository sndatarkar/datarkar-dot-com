import { NextResponse } from "next/server";

const GITHUB_USER = "sndatarkar";

export type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

export async function GET() {
  const year = new Date().getFullYear();
  try {
    // Calendar year (Jan 1 – Dec 31): the periodic grid maps week 1 → element 1.
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=${year}`,
      {
        next: { revalidate: 3600 },
        headers: { Accept: "application/json" },
      },
    );

    if (!res.ok) {
      throw new Error(`Upstream status ${res.status}`);
    }

    const data = (await res.json()) as {
      total?: Record<string, number>;
      contributions?: ContributionDay[];
    };

    const days = Array.isArray(data.contributions) ? data.contributions : [];
    const total =
      typeof data.total?.[year] === "number"
        ? data.total[year]
        : days.reduce((sum, d) => sum + d.count, 0);

    return NextResponse.json(
      {
        username: GITHUB_USER,
        total,
        days,
        live: true,
      },
      {
        headers: {
          "Cache-Control": "public, max-age=1800, s-maxage=3600, stale-while-revalidate=86400",
        },
      },
    );
  } catch {
    return NextResponse.json(
      {
        username: GITHUB_USER,
        total: 0,
        days: [],
        live: false,
      },
      { status: 200 },
    );
  }
}
