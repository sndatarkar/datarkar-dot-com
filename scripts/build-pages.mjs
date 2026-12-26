/*
 * Fixed copy of the site for GitHub Pages: node scripts/build-pages.mjs
 *
 * Pages has no server, so this builds from a patched copy in .pages-build/ and leaves src/ alone.
 * Posts, tweets and the GitHub heatmap are saved at build time; run it again to refresh them.
 * Login, likes, synced game stats and the wave counter are left out. Output: .pages-build/out
 */
import { execSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const BASE = "/datarkar-dot-com";
const SITE = `https://sndatarkar.github.io${BASE}`;
const ROOT = path.resolve(import.meta.dirname, "..");
const COPY = path.join(ROOT, ".pages-build");
const at = (p) => path.join(COPY, p);

/** Every patch must still match, so a change in src/ fails the build instead of shipping a half-patched page. */
function patch(file, pairs) {
  let s = readFileSync(at(file), "utf8").replace(/\r\n/g, "\n");
  for (const [from, to] of pairs) {
    const next = s.replaceAll(from, to);
    if (next === s) throw new Error(`${file}: nothing matched ${from}`);
    s = next;
  }
  writeFileSync(at(file), s);
}
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : path.join(dir, e.name)));

// 1. Fresh copy
rmSync(COPY, { recursive: true, force: true });
mkdirSync(COPY);
for (const p of ["src", "public", "package.json", "tsconfig.json"]) cpSync(path.join(ROOT, p), at(p), { recursive: true });

// 2. Live data, read once here. The secret key never reaches the build below.
process.loadEnvFile(path.join(ROOT, ".env.local"));
const { NEXT_PUBLIC_SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: key } = process.env;
if (!url || !key) throw new Error("Supabase settings are missing from .env.local");
const read = async (query) => {
  const res = await fetch(`${url}/rest/v1/${query}`, {
    signal: AbortSignal.timeout(20_000),
    headers: { apikey: key, ...(key.startsWith("eyJ") && { Authorization: `Bearer ${key}` }) },
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}`);
  return res.json();
};
const now = encodeURIComponent(new Date().toISOString());
const cols = readFileSync(at("src/lib/blog.ts"), "utf8").match(/const COLS = "([^"]+)"/)[1];
const tweetQuery = [...readFileSync(at("src/lib/tweets.ts"), "utf8").match(/const QUERY = \[([\s\S]*?)\]\.join/)[1].matchAll(/^\s*"(.*)",?$/gm)]
  .map((m) => m[1])
  .join("&");
const [posts, tweets, heatmap] = await Promise.all([
  read(`posts?select=${cols}&published_at=lte.${now}&order=published_at.desc`),
  read(`community_posts?${tweetQuery}&publish_at=lte.${now}`),
  fetch(`https://github-contributions-api.jogruber.de/v4/sndatarkar?y=${new Date().getFullYear()}`, { signal: AbortSignal.timeout(20_000) })
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null), // the heatmap has its own fallback
]);
if (!posts.length || !tweets.length) throw new Error("No posts or tweets came back");
writeFileSync(at("src/lib/posts.json"), JSON.stringify(posts.map(({ published_at, ...p }) => ({ ...p, date: published_at }))));
writeFileSync(at("src/lib/tweets.json"), JSON.stringify(tweets));
const days = heatmap?.contributions ?? [];
writeFileSync(
  at("public/github-contributions.json"),
  JSON.stringify({ username: "sndatarkar", total: days.reduce((n, d) => n + d.count, 0), days, live: days.length > 0 }),
);

// 3. Leave out what needs a server, plus robots and sitemap: a copy that stays out of search needs neither
for (const p of ["src/app/robots.ts", "src/app/sitemap.ts", "src/app/api", "src/app/auth", "src/app/login", "src/lib/supabase/server.ts", "src/lib/tweet-likes.ts"]) rmSync(at(p), { recursive: true });
writeFileSync(
  at("src/lib/games/sync-result.ts"),
  `import type { GameStats } from "@/lib/games/stats";\nexport const syncResult = async (..._: unknown[]): Promise<GameStats | null> => null;\n`,
);
writeFileSync(
  at("src/components/like-button.tsx"),
  `import { StickerIcon } from "@/components/sticker-icons";
export function LikeButton({ count }: { postId: string; count: number }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <StickerIcon name="heart" className="size-4 opacity-45 grayscale" title="Likes" />
      {count}
    </span>
  );
}
`,
);
patch("src/components/wave-wall.tsx", [["undefined>(undefined); // undefined = loading", "undefined>(null);"], ["io.observe(ref.current!);", ""]]);
patch("src/components/activity-heatmap.tsx", [["/api/github-contributions", `${BASE}/github-contributions.json`]]);

// 4. Static export has no cache directives, and plain asset paths need the project folder in front
for (const f of ["src/lib/blog.ts", "src/lib/tweets.ts"])
  patch(f, [[/^import \{ cacheLife \}.*\n/gm, ""], [/^\s*"use cache";\n/gm, ""], [/cacheLife\("\w+"\)/g, "void 0"]]);
for (const f of walk(at("src")).filter((f) => /\.tsx?$/.test(f))) {
  const s = readFileSync(f, "utf8");
  const next = s.replace(/(["'`])\/(profile\.webp|signature\.webp|mascots\/|logos\/[\w-]+\.png)/g, `$1${BASE}/$2`);
  if (next !== s) writeFileSync(f, next);
}
// Pages serves files by extension, so the share image becomes a .png route that the pages name themselves.
mkdirSync(at("src/app/opengraph-image.png"));
renameSync(at("src/app/opengraph-image.tsx"), at("src/app/opengraph-image.png/route.tsx"));
patch("src/app/opengraph-image.png/route.tsx", [
  [/export const (alt|size|contentType) =/g, "const $1 ="],
  ["export default function OpengraphImage()", 'export const dynamic = "force-static";\nexport function GET()'],
]);
patch("src/app/blog/[category]/[slug]/page.tsx", [['"/opengraph-image"', '"/opengraph-image.png"']]);
patch("src/app/layout.tsx", [
  ["openGraph: {", 'openGraph: {\n    images: ["/opengraph-image.png"],'],
  ["twitter: {", 'twitter: {\n    images: ["/opengraph-image.png"],'],
]);
// The hero tabs are plain links, which Next.js does not prefix.
patch("src/components/page-hero-banner.tsx", [["href={tab.href}", `href={tab.href.startsWith("/") ? "${BASE}" + tab.href : tab.href}`]]);
// A copy of the real site: keep it out of search results.
patch("src/app/layout.tsx", [["index: true,", "index: false,"]]);
writeFileSync(
  at("next.config.ts"),
  `import path from "node:path";
import type { NextConfig } from "next";
export default {
  output: "export",
  basePath: "${BASE}",
  trailingSlash: true,
  images: { unoptimized: true },
  typescript: { ignoreBuildErrors: true }, // src/ is checked by npx tsc; typing every post as JSON takes minutes
  turbopack: { root: path.resolve(".."), rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
} satisfies NextConfig;
`,
);

// 5. Build, without any Supabase settings
const env = { ...process.env, NEXT_PUBLIC_SITE_URL: SITE, NEXT_TELEMETRY_DISABLED: "1" };
for (const k of ["NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_ANON_KEY", "SUPABASE_SERVICE_ROLE_KEY"]) delete env[k];
execSync("npx next build", { cwd: COPY, env, stdio: "inherit" });

// 6. Tidy up. Never edit the text of a built page: its data blocks carry their own length, and a longer one crashes the page.
const out = at("out");
writeFileSync(path.join(out, ".nojekyll"), ""); // keeps the _next folder
// Built on Windows, link prefetch data lands in folders (__next.blog/__PAGE__.txt); the browser asks for __next.blog.__PAGE__.txt.
for (const f of walk(out)) {
  const m = f.match(/^(.*[\\/])(__next\.[^\\/]+[\\/].+)$/);
  if (m) renameSync(f, m[1] + m[2].replace(/[\\/]/g, "."));
}
const bad = [];
for (const f of walk(out).filter((f) => /\.(html|txt|js|json|css|xml)$/.test(f))) {
  const s = readFileSync(f, "utf8");
  if (s.includes(key) || /sb_secret_\w{8}/.test(s)) throw new Error(`Secret key found in ${f}`);
  if (f.endsWith(".html")) {
    for (const m of s.matchAll(/(?:href|src)="(\/[^"]*)"/g)) if (!m[1].startsWith(`${BASE}/`)) bad.push(`${path.relative(out, f)}: ${m[1]}`);
  }
}
if (bad.length) throw new Error(`Links outside ${BASE}:\n${[...new Set(bad)].slice(0, 20).join("\n")}`);
console.log(`\nReady: ${posts.length} posts, ${tweets.length} tweets, ${days.length} heatmap days in ${out}`);
