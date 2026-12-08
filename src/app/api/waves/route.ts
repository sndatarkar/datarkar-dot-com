import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { bumpCounter, readCounter } from "@/lib/counter";

const KEY = "waves";
const COOKIE = "sd_waved";

/** Current wave count, and whether this browser already waved. `count: null` = counter not configured. */
export async function GET() {
  const waved = (await cookies()).has(COOKIE);
  try {
    return NextResponse.json({ count: await readCounter(KEY), waved });
  } catch {
    return NextResponse.json({ count: null, waved });
  }
}

/** Add one wave. One per browser (cookie); cross-site posts are refused. */
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  const jar = await cookies();
  try {
    // ponytail: cookie-only dedupe; clearing cookies allows another wave. Add an IP rate limit if it gets gamed.
    if (jar.has(COOKIE)) return NextResponse.json({ count: await readCounter(KEY), waved: true });
    const count = await bumpCounter(KEY);
    if (count !== null) {
      jar.set(COOKIE, "1", { httpOnly: true, sameSite: "lax", secure: true, path: "/", maxAge: 60 * 60 * 24 * 365 });
    }
    return NextResponse.json({ count, waved: count !== null });
  } catch {
    return NextResponse.json({ count: null, waved: false }, { status: 502 });
  }
}
