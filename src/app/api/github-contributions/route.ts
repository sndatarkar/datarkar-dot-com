import { NextResponse } from "next/server";

const GITHUB_USER = "thekalamwala";

export type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

export async function GET() {
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`,
      {
        next: { revalidate: 3600 },
        headers: { Accept: "application/json" },
      },
    );

    if (!res.ok) {
      throw new Error(`Upstream status ${res.status}`);
    }

    const data = (await res.json()) as {
      total?: { lastYear?: number };
      contributions?: ContributionDay[];
    };

    const days = Array.isArray(data.contributions) ? data.contributions : [];
    const total =
      typeof data.total?.lastYear === "number"
        ? data.total.lastYear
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
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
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
