/**
 * Sticker icon set — the site-wide iconography.
 *
 * Every icon follows the Work / Case Studies sticker language:
 * flat brand-palette fills, a chunky ink outline (#0F1111), rounded joins,
 * and small accent details. Drawn on a 24×24 grid, stroke 0.7.
 */

const INK = "#0F1111";
const ORANGE = "#FE5100";
const YELLOW = "#FFCC1C";
const PINK = "#FF4D93";
const BLUE = "#269CEF";
const GREEN = "#4AB765";
const PAPER = "#F2F2F2";
/** Free-standing lines (handles, rings): ink in light mode, light grey in dark/Diya (set in globals.css). */
const LINE = "var(--sticker-line, #0F1111)";

const S = { stroke: INK, strokeWidth: 0.7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export type StickerIconName =
  | "home"
  | "folder"
  | "layers"
  | "quote"
  | "heart"
  | "book"
  | "grid"
  | "search"
  | "github"
  | "x"
  | "linkedin"
  | "instagram"
  | "youtube"
  | "mail"
  | "essay"
  | "award"
  | "target"
  | "pen"
  | "chart"
  | "spark"
  | "pin"
  | "funnel"
  | "nextjs"
  | "tailwind"
  | "claude"
  | "briefcase"
  | "link"
  | "calendar"
  | "calendar-check"
  | "coffee"
  | "moon"
  | "copy"
  | "verified"
  | "arrow-up"
  | "gamepad"
  | "timewheel"
  | "sloth"
  | "bogus"
  | "hawk"
  | "meeticulous"
  | "rajmudra"
  | "wheel"
  | "burger"
  | "bulb"
  | "wave"
  | "user";

export function StickerIcon({
  name,
  className = "size-4",
  title,
}: {
  name: StickerIconName;
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`shrink-0 ${className}`}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    >
      {title ? <title>{title}</title> : null}
      {GLYPHS[name]}
    </svg>
  );
}

const GLYPHS: Record<StickerIconName, React.ReactNode> = {
  home: (
    <>
      <path d="M5 11h14v8.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5V11Z" fill={YELLOW} {...S} />
      <path d="M3 11.5 12 3.5l9 8H3Z" fill={ORANGE} {...S} />
      <rect x="9.8" y="14.5" width="4.4" height="6.5" rx="1" fill={PAPER} {...S} />
    </>
  ),
  folder: (
    <>
      <path d="M3 7a2 2 0 0 1 2-2h4.2l1.8 1.8H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" fill={ORANGE} {...S} />
      <rect x="6.5" y="4.2" width="10" height="7.5" rx="1.2" fill={PAPER} {...S} transform="rotate(-4 6.5 4.2)" />
      <path d="M8.6 7.3h5.4" stroke="#1A1D24" strokeWidth="0.59" strokeLinecap="round" />
      <path d="M3 10h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8Z" fill={YELLOW} {...S} />
    </>
  ),
  layers: (
    <>
      <path d="M12 3 3 8l9 5 9-5-9-5Z" fill={ORANGE} {...S} />
      <path d="M3 12l9 5 9-5" stroke={GREEN} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 16.5 12 21l9-4.5" stroke={BLUE} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  quote: (
    <>
      <rect x="3" y="4" width="18" height="14" rx="4" fill={PINK} {...S} />
      <path d="M8 18v3l4-3" fill={PINK} {...S} />
      <circle cx="9.2" cy="10.5" r="1.4" fill={INK} />
      <circle cx="14.5" cy="10.5" r="1.4" fill={INK} />
    </>
  ),
  heart: (
    <>
      <path
        d="M12 20.5s-7.5-4.7-9.2-9.2C1.7 8.4 3.5 5 6.8 5c2 0 3.7 1.1 5.2 2.9C13.5 6.1 15.2 5 17.2 5c3.3 0 5.1 3.4 4 6.3-1.7 4.5-9.2 9.2-9.2 9.2Z"
        fill={ORANGE}
        {...S}
      />
      <path d="M17.5 4 18.2 6l2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z" fill={YELLOW} />
    </>
  ),
  book: (
    <>
      <path d="M3 5.5c3-1 6-1 9 1v14c-3-2-6-2-9-1v-14Z" fill={BLUE} {...S} />
      <path d="M21 5.5c-3-1-6-1-9 1v14c3-2 6-2 9-1v-14Z" fill={YELLOW} {...S} />
      <path d="M15 10.2c1.3-.5 2.6-.6 3.8-.3M15 13.2c1.3-.5 2.6-.6 3.8-.3" stroke={INK} strokeWidth="0.54" strokeLinecap="round" />
    </>
  ),
  grid: (
    <>
      <rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2" fill={ORANGE} {...S} />
      <rect x="13" y="3.5" width="7.5" height="7.5" rx="2" fill={YELLOW} {...S} />
      <rect x="3.5" y="13" width="7.5" height="7.5" rx="2" fill={BLUE} {...S} />
      <rect x="13" y="13" width="7.5" height="7.5" rx="2" fill={PINK} {...S} />
    </>
  ),
  search: (
    <>
      <path d="m15.5 15.5 5 5" stroke={LINE} strokeWidth="1.47" strokeLinecap="round" />
      <circle cx="10.5" cy="10.5" r="6.8" fill={YELLOW} {...S} />
      <path d="M7.6 9a3.3 3.3 0 0 1 2.6-2.4" stroke={PAPER} strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),

  /* ---------- Brand badges: brand glyph on a sticker tile ---------- */
  github: (
    <>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill={GREEN} {...S} />
      <path
        fill={INK}
        fillRule="evenodd"
        clipRule="evenodd"
        transform="translate(4.4 4.4) scale(0.76)"
        d="M10 2a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.48c-2.23.49-2.7-.95-2.7-.95-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.82 1.23.82.72 1.22 1.88.87 2.34.67.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.22 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.66 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 10 2Z"
      />
    </>
  ),
  x: (
    <>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill={PAPER} {...S} />
      <path
        fill={INK}
        transform="translate(5.2 5.2) scale(0.68)"
        d="M11.6 8.8 17 2.5h-1.3l-4.7 5.5L7.3 2.5H3l5.7 8.3L3 17.5h1.3l5-5.8 4 5.8h4.3l-6-8.7Zm-1.8 2-.6-.8L4.8 3.6h2l3.7 5.3.6.8 4.8 6.8h-2l-4.1-5.7Z"
      />
    </>
  ),
  linkedin: (
    <>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill={BLUE} {...S} />
      <path
        fill="#FFFFFF"
        transform="translate(4.6 4.4) scale(0.74)"
        d="M4.98 3.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM3.7 7.8h2.56V16H3.7V7.8Zm4.2 0h2.45v1.12h.04c.34-.65 1.18-1.34 2.43-1.34 2.6 0 3.08 1.71 3.08 3.94V16h-2.56v-3.97c0-.95-.02-2.16-1.32-2.16-1.32 0-1.52 1.03-1.52 2.1V16H7.9V7.8Z"
      />
    </>
  ),
  instagram: (
    <>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill={PINK} {...S} />
      <rect x="6.5" y="6.5" width="11" height="11" rx="3.2" stroke="#FFFFFF" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="2.6" stroke="#FFFFFF" strokeWidth="1.7" />
      <circle cx="15.3" cy="8.7" r="0.9" fill="#FFFFFF" />
    </>
  ),
  youtube: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="4.5" fill={ORANGE} {...S} />
      <path d="M10 9v6l5-3-5-3Z" fill="#FFFFFF" stroke={INK} strokeWidth="0.54" strokeLinejoin="round" />
    </>
  ),
  mail: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" fill={YELLOW} {...S} />
      <path d="m3.2 6.2 8.8 6.8 8.8-6.8" fill={PAPER} {...S} />
    </>
  ),

  /* ---------- Content & skills ---------- */
  essay: (
    <>
      <rect x="4" y="3" width="13" height="18" rx="2" fill={PAPER} {...S} />
      <path d="M7 8h7M7 11.5h7M7 15h4" stroke={INK} strokeWidth="0.64" strokeLinecap="round" />
      <path d="m15 19 5.5-8 1.8 1.2-5.5 8-2.3.6.5-1.8Z" fill={PINK} stroke={INK} strokeWidth="0.54" strokeLinejoin="round" />
    </>
  ),
  award: (
    <>
      <path d="m8 13.5-1.5 8 5.5-2.6 5.5 2.6-1.5-8" fill={ORANGE} {...S} />
      <circle cx="12" cy="9" r="6.2" fill={YELLOW} {...S} />
      <path d="m12 6.2.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3.9-1.9Z" fill={ORANGE} />
    </>
  ),
  /* ---- Venture logos ---- */
  timewheel: (
    <>
      <circle cx="12" cy="12" r="9" fill={ORANGE} {...S} />
      <path d="M12 3.6v1.8M20.4 12h-1.8M12 20.4v-1.8M3.6 12h1.8" stroke={INK} strokeWidth="0.69" strokeLinecap="round" />
      <circle cx="12" cy="12" r="5.6" fill={PAPER} {...S} />
      <path d="M12 8.6V12l2.5 1.5" stroke={INK} strokeWidth="0.78" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r=".9" fill={BLUE} />
    </>
  ),
  meeticulous: (
    <>
      <path d="M8 3v3.2M16 3v3.2" stroke={LINE} strokeWidth="0.88" strokeLinecap="round" />
      <rect x="3" y="4.6" width="18" height="16.4" rx="3.2" fill={PINK} {...S} />
      <rect x="5.4" y="8.4" width="13.2" height="10.4" rx="2" fill={PAPER} {...S} />
      <ellipse cx="10" cy="12.6" rx="1.15" ry="1.4" fill={INK} />
      <ellipse cx="14" cy="12.6" rx="1.15" ry="1.4" fill={INK} />
      <path d="M9.9 15.6c1.2.9 3 .9 4.2 0" stroke={INK} strokeWidth="0.9" strokeLinecap="round" />
    </>
  ),
  rajmudra: (
    <>
      <path d="M8.6 18.5 7 22.5l2.4-.9 1.2 2 .9-4.4M15.4 18.5l1.6 4-2.4-.9-1.2 2-.9-4.4" fill={PINK} {...S} />
      <path d="M20.87 15.27L15.67 20.47L8.33 20.47L3.13 15.27L3.13 7.93L8.33 2.73L15.67 2.73L20.87 7.93Z" fill={ORANGE} {...S} />
      <path d="M17.73 13.97L14.37 17.33L9.63 17.33L6.27 13.97L6.27 9.23L9.63 5.87L14.37 5.87L17.73 9.23Z" fill={YELLOW} {...S} />
      <path d="M8.9 14 8.5 9.6l2 1.6L12 8.6l1.5 2.6 2-1.6-.4 4.4Z" fill={PAPER} {...S} />
      <circle cx="12" cy="8" r=".55" fill={INK} />
    </>
  ),
  wheel: (
    <>
      <circle cx="12" cy="12" r="9" fill={ORANGE} {...S} />
      <circle cx="12" cy="12" r="6.1" fill={PAPER} {...S} />
      <path d="M14.10 12.00L18.10 12.00M13.48 13.48L16.31 16.31M12.00 14.10L12.00 18.10M10.52 13.48L7.69 16.31M9.90 12.00L5.90 12.00M10.52 10.52L7.69 7.69M12.00 9.90L12.00 5.90M13.48 10.52L16.31 7.69" stroke={INK} strokeWidth="0.8" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2.1" fill={YELLOW} {...S} />
      <circle cx="12" cy="12" r=".6" fill={INK} />
    </>
  ),
  burger: (
    <>
      <path d="M4 10.5C4 6.9 7.6 4.5 12 4.5s8 2.4 8 6H4Z" fill={YELLOW} {...S} />
      <path d="M8.5 7.4h.01M12 6.6h.01M15.5 7.4h.01" stroke={INK} strokeWidth="1.1" strokeLinecap="round" />
      <path d="M3.6 12.4c1.1-.9 2.2.9 3.3 0s2.2.9 3.3 0 2.2.9 3.3 0 2.2.9 3.3 0 2.2.9 3.6 0" stroke={GREEN} strokeWidth="1.8" strokeLinecap="round" />
      <rect x="4" y="13.6" width="16" height="2.8" rx="1.4" fill={ORANGE} {...S} />
      <path d="M4 17.6h16c0 1.6-1.3 2.4-3 2.4H7c-1.7 0-3-.8-3-2.4Z" fill={YELLOW} {...S} />
    </>
  ),
  wave: (
    <>
      <path d="M3.4 8.6c.5-1.6 1.5-2.8 3-3.6M2.6 5.4c.6-1.2 1.5-2.1 2.6-2.8" stroke={ORANGE} strokeWidth="1.1" strokeLinecap="round" />
      <path d="M8.6 21.2c-1.9-1-3-2.9-3.3-5.1l-.9-3.5c-.2-.9.3-1.6 1-1.8.8-.2 1.4.3 1.7 1l.6 1.9V6.4c0-.8.6-1.4 1.3-1.4s1.3.6 1.3 1.4v4.8V5c0-.8.6-1.4 1.3-1.4s1.3.6 1.3 1.4v6.2V5.9c0-.8.6-1.4 1.3-1.4s1.3.6 1.3 1.4v6.3-4.1c0-.8.6-1.3 1.3-1.3s1.3.5 1.3 1.3v7.4c0 3.6-2.6 6.1-5.9 6.1-1.2 0-2.2-.1-3.2-.4Z" fill={YELLOW} {...S} />
    </>
  ),
  user: (
    <>
      <path d="M4.5 21c0-4.1 3.4-7 7.5-7s7.5 2.9 7.5 7H4.5Z" fill={ORANGE} {...S} />
      <circle cx="12" cy="8" r="4.2" fill={YELLOW} {...S} />
    </>
  ),
  bulb: (
    <>
      <path d="M12 1.8v1.7M4.9 4.7l1.2 1.2M19.1 4.7l-1.2 1.2M2.9 10.6h1.7M19.4 10.6h1.7" stroke={ORANGE} strokeWidth="1.3" strokeLinecap="round" />
      <path d="M12 4.6a5.8 5.8 0 0 0-3.5 10.4c.6.5.9 1.2.9 1.9v.5h5.2v-.5c0-.7.3-1.4.9-1.9A5.8 5.8 0 0 0 12 4.6Z" fill={YELLOW} {...S} />
      <path d="M9.2 9.1a3.1 3.1 0 0 1 2-1.8" stroke={PAPER} strokeWidth="1.1" strokeLinecap="round" />
      <path d="M10.7 17.4v-2.7l1.3-1.6 1.3 1.6v2.7" stroke={ORANGE} strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="9.2" y="17.4" width="5.6" height="3" rx="1" fill={PAPER} {...S} />
      <path d="M9.4 18.9h5.2" stroke={INK} strokeWidth="0.6" />
      <path d="M10.9 20.4h2.2a1.1 1.1 0 0 1-2.2 0Z" fill={INK} />
    </>
  ),
  sloth: (
    <>
      <path d="M9.5 4.2c.6-1 1.6-1.3 2.5-.6.9-.7 1.9-.4 2.5.6" stroke={LINE} strokeWidth="0.64" strokeLinecap="round" />
      <circle cx="12" cy="12.6" r="8.6" fill={GREEN} {...S} />
      <ellipse cx="12" cy="13.6" rx="6.2" ry="4.7" fill={PAPER} {...S} />
      <ellipse cx="9.2" cy="12.9" rx="1.9" ry="1.25" transform="rotate(-18 9.2 12.9)" fill={INK} />
      <ellipse cx="14.8" cy="12.9" rx="1.9" ry="1.25" transform="rotate(18 14.8 12.9)" fill={INK} />
      <circle cx="9.5" cy="12.8" r=".45" fill={PAPER} />
      <circle cx="14.5" cy="12.8" r=".45" fill={PAPER} />
      <ellipse cx="12" cy="14.7" rx=".95" ry=".65" fill={INK} />
      <path d="M10.7 16.3c.8.6 1.8.6 2.6 0" stroke={INK} strokeWidth="0.59" strokeLinecap="round" />
    </>
  ),
  bogus: (
    <>
      {[30, 90, 150, 210, 270, 330, 0, 60, 120, 180, 240, 300].map((deg) => (
        <path key={deg} d="M12 12C9.4 10.3 8.9 6 9.9 3.6C10.5 2.6 11.5 2.8 12 4C12.5 2.8 13.5 2.6 14.1 3.6C15.1 6 14.6 10.3 12 12Z" transform={`rotate(${deg} 12 12)`} fill={GREEN} {...S} />
      ))}
      <circle cx="12" cy="12" r="2.6" fill={YELLOW} {...S} />
      <circle cx="12.00" cy="10.70" r=".38" fill={ORANGE} />
      <circle cx="13.24" cy="11.60" r=".38" fill={ORANGE} />
      <circle cx="12.76" cy="13.05" r=".38" fill={ORANGE} />
      <circle cx="11.24" cy="13.05" r=".38" fill={ORANGE} />
      <circle cx="10.76" cy="11.60" r=".38" fill={ORANGE} />
    </>
  ),
  hawk: (
    <>
      <path d="M4.5 20.5c-.7-5 .3-9.8 3.6-12.9 2.3-2.2 5.3-3.1 8.2-2.5 2.5.5 4.3 2.3 4.7 4.6l-3.5 1.6c-.6 3.1-2.6 5.8-5.5 7.4l-1.1 1.8H4.5Z" fill={PINK} {...S} />
      <path d="M17.3 9.5 21 9.3c.6 1.5.2 3.1-1 4-.4-1.1-1.3-1.7-2.7-1.7Z" fill={YELLOW} {...S} />
      <circle cx="14.6" cy="9.1" r="1.6" fill={PAPER} {...S} />
      <circle cx="14.9" cy="9.1" r=".6" fill={INK} />
      <path d="M12.4 7.3l4 .5" stroke={INK} strokeWidth="0.69" strokeLinecap="round" />
      <path d="M7.6 13.6c1.3.8 2.7 1 4.1.6M6.9 16.8c1.5.7 3.1.8 4.7.3" stroke={INK} strokeWidth="0.54" strokeLinecap="round" />
    </>
  ),
  gamepad: (
    <>
      <path d="M6.5 7.5h11a4 4 0 0 1 3.9 4.8l-.9 4.4a2.6 2.6 0 0 1-4.5 1.2L14 15.5h-4l-2 2.4a2.6 2.6 0 0 1-4.5-1.2l-.9-4.4a4 4 0 0 1 3.9-4.8Z" fill={BLUE} {...S} />
      <path d="M8 10.3v3.4M6.3 12h3.4" stroke={INK} strokeWidth="0.73" strokeLinecap="round" />
      <circle cx="15.3" cy="11" r="1.15" fill={YELLOW} {...S} />
      <circle cx="17.6" cy="13.2" r="1.15" fill={PINK} {...S} />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" fill={ORANGE} {...S} />
      <circle cx="12" cy="12" r="5.6" fill={PAPER} {...S} />
      <circle cx="12" cy="12" r="2.4" fill={ORANGE} {...S} />
      <path d="M12 12 20 4" stroke={LINE} strokeWidth="0.78" strokeLinecap="round" />
      <path d="m17.5 3.5 3 .1.1 3" stroke={BLUE} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  pen: (
    <>
      <path d="m15.5 3.5 5 5L9 20l-5.5 1 1-5.5L15.5 3.5Z" fill={PINK} {...S} />
      <path d="m13.5 5.5 5 5" stroke={INK} strokeWidth="0.69" />
      <path d="M3.5 21 4.4 16l4.6 4-5.5 1Z" fill={YELLOW} {...S} />
    </>
  ),
  chart: (
    <>
      <rect x="3" y="11" width="5" height="10" rx="1.5" fill={PINK} {...S} />
      <rect x="9.5" y="4" width="5" height="17" rx="1.5" fill={GREEN} {...S} />
      <rect x="16" y="8" width="5" height="13" rx="1.5" fill={YELLOW} {...S} />
    </>
  ),
  spark: (
    <>
      <path d="m12 2.5 2.3 6.6 6.7 2.4-6.7 2.4L12 20.5l-2.3-6.6L3 11.5l6.7-2.4L12 2.5Z" fill={YELLOW} {...S} />
      <path d="M19 17.5 19.6 19l1.4.6-1.4.5-.6 1.4-.5-1.4-1.5-.5 1.5-.6.5-1.5Z" fill={PINK} />
    </>
  ),
  pin: (
    <>
      <path d="M12 21.5s7-6 7-11.3a7 7 0 1 0-14 0c0 5.3 7 11.3 7 11.3Z" fill={ORANGE} {...S} />
      <circle cx="12" cy="10" r="2.8" fill={PAPER} {...S} />
    </>
  ),
  funnel: (
    <>
      <path d="M3 4h18l-7 8v6.5l-4 2V12L3 4Z" fill={BLUE} {...S} />
      <path d="M5.8 7.2h12.4" stroke={YELLOW} strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  nextjs: (
    <>
      <circle cx="12" cy="12" r="9.5" fill="#1A1D24" {...S} stroke={LINE} />
      <path d="M8.8 15.8V8.2l7.2 9.4M15.2 8.2v4.6" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  tailwind: (
    <>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill={BLUE} {...S} />
      <path
        d="M6 11c1.2-3 3.4-3.6 6-2.2 1.9 1 3.3 1.7 6 .7M6 15.5c1.2-3 3.4-3.6 6-2.2 1.9 1 3.3 1.7 6 .7"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </>
  ),
  claude: (
    <>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill={ORANGE} {...S} />
      <path d="M12 6.5v11M6.5 12h11M8.1 8.1l7.8 7.8M15.9 8.1l-7.8 7.8" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
    </>
  ),

  /* ---------- Profile & UI ---------- */
  briefcase: (
    <>
      <path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7" stroke={LINE} strokeWidth="0.78" />
      <rect x="3" y="7" width="18" height="13" rx="2.5" fill={ORANGE} {...S} />
      <path d="M3 12.5h18" stroke={INK} strokeWidth="0.64" />
      <rect x="10" y="11" width="4" height="3" rx="0.8" fill={YELLOW} {...S} />
    </>
  ),
  link: (
    <>
      <rect x="2.2" y="9" width="11" height="6" rx="3" transform="rotate(-45 7.7 12)" fill={BLUE} {...S} />
      <rect x="10.8" y="9" width="11" height="6" rx="3" transform="rotate(-45 16.3 12)" fill={YELLOW} {...S} />
      <path d="m9.5 14.5 5-5" stroke={INK} strokeWidth="0.88" strokeLinecap="round" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" fill={PAPER} {...S} />
      <path d="M3 9.5V7a2.5 2.5 0 0 1 2.5-2.5h13A2.5 2.5 0 0 1 21 7v2.5H3Z" fill={ORANGE} {...S} />
      <path d="M8 3v3.5M16 3v3.5" stroke={LINE} strokeWidth="0.88" strokeLinecap="round" />
      <rect x="7" y="13" width="3" height="3" rx="0.6" fill={BLUE} />
      <rect x="14" y="13" width="3" height="3" rx="0.6" fill={YELLOW} />
    </>
  ),
  "calendar-check": (
    <>
      <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" fill={PAPER} {...S} />
      <path d="M3 9.5V7a2.5 2.5 0 0 1 2.5-2.5h13A2.5 2.5 0 0 1 21 7v2.5H3Z" fill={ORANGE} {...S} />
      <path d="M8 3v3.5M16 3v3.5" stroke={LINE} strokeWidth="0.88" strokeLinecap="round" />
      <path d="m8.5 15 2.3 2.3 4.7-4.7" stroke={GREEN} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  coffee: (
    <>
      <path d="M16.5 10h1.8a2.7 2.7 0 0 1 0 5.4h-1.8" stroke={LINE} strokeWidth="0.78" />
      <path d="M4 9h13v6a5.5 5.5 0 0 1-5.5 5.5h-2A5.5 5.5 0 0 1 4 15V9Z" fill={PAPER} {...S} />
      <path d="M4.3 11.5h12.4" stroke={ORANGE} strokeWidth="2" />
      <path d="M8 6c0-1.2 1-1.6 1-2.8M12.5 6c0-1.2 1-1.6 1-2.8" stroke={ORANGE} strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  moon: (
    <>
      <path d="M19.8 14.6A8.3 8.3 0 0 1 9.4 4.2a8.3 8.3 0 1 0 10.4 10.4Z" fill={YELLOW} {...S} />
      <circle cx="10" cy="14" r="1.3" fill={ORANGE} />
      <circle cx="13.5" cy="17.2" r="0.9" fill={ORANGE} />
      <path d="M17 4.5 17.5 6l1.5.5-1.5.5-.5 1.5-.5-1.5L15 6.5l1.5-.5.5-1.5Z" fill={PINK} />
    </>
  ),
  copy: (
    <>
      <rect x="3.5" y="3.5" width="12" height="12" rx="2.2" fill={YELLOW} {...S} />
      <rect x="8.5" y="8.5" width="12" height="12" rx="2.2" fill={PAPER} {...S} />
      <path d="M11.5 12.5h6M11.5 15.5h4" stroke={INK} strokeWidth="0.59" strokeLinecap="round" />
    </>
  ),
  verified: (
    <>
      <path
        d="M12 2.2l2.3 1.5 2.7-.3 1.3 2.4 2.4 1.3-.3 2.7 1.5 2.3-1.5 2.3.3 2.7-2.4 1.3-1.3 2.4-2.7-.3L12 21.8l-2.3-1.5-2.7.3-1.3-2.4-2.4-1.3.3-2.7L2.2 12l1.5-2.3-.3-2.7 2.4-1.3 1.3-2.4 2.7.3L12 2.2Z"
        fill={GREEN}
        {...S}
      />
      <path d="m8.2 12.2 2.6 2.6 5-5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  "arrow-up": (
    <>
      <circle cx="12" cy="12" r="9.5" fill={ORANGE} {...S} />
      <path d="M12 17V7.5M7.8 11.5 12 7.3l4.2 4.2" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

/** Diya lamp in sticker style — lit (Diya theme) or resting (dark). */
export function DiyaSticker({
  tint,
  active,
  className = "size-4",
}: {
  tint: string;
  active: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden>
      <path
        d="M12 2.5c2.6 3.7 3.9 6.3 0 10.3-3.9-4-2.6-6.6 0-10.3Z"
        fill={active ? tint : PAPER}
        {...S}
      />
      {active ? <path d="M12 7.2c.9 1.5 1.2 2.6 0 4-1.2-1.4-.9-2.5 0-4Z" fill={YELLOW} /> : null}
      <path d="M3 14.5Q12 11 21 14.5Q12 22 3 14.5Z" fill={ORANGE} {...S} />
      <path d="M8 16.6c2.6.8 5.4.8 8 0" stroke={YELLOW} strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Main logo as a sticker: "Sd" in brand orange inside a paper tile with an
 * ink outline and a yellow baseline. Letters are stroked paths, so the mark
 * never depends on a font.
 */
export function SdMark({ className = "size-8", title = "Sd — Shubham Datarkar" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={`shrink-0 ${className}`} role="img" aria-label={title}>
      <rect x="4.5" y="4.5" width="39" height="39" rx="7.5" fill={PAPER} stroke={INK} strokeWidth="2.6" />
      <path d="M8.5 39.5h31" stroke={YELLOW} strokeWidth="2" strokeLinecap="round" />
      <g stroke={ORANGE} strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" transform="translate(-0.7 -3)">
        <path d="M21.6 21.2c-1-1.7-2.9-2.7-5.1-2.7-2.9 0-5 1.6-5 4.1 0 5.4 10.6 3.1 10.6 8.9 0 2.7-2.3 4.6-5.6 4.6-2.5 0-4.6-1-5.8-3" />
        <path d="M36.3 31.2a5.1 5.3 0 1 1-10.2 0 5.1 5.3 0 0 1 10.2 0Z" />
        <path d="M36.3 18.6v17.7" />
      </g>
    </svg>
  );
}
