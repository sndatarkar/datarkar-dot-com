/**
 * Front-cover art for every book on the shelf.
 *
 * Original drawings, not copies of the publishers' covers. Same language as the
 * sticker icons: flat brand-palette fills, ink outlines, round joins, no
 * gradients. Each scene sits on a 160×120 grid and bleeds off the bottom edge.
 */
import type { ReactNode } from "react";

const K = "#0F1111";
const O = "#FE5100";
const Y = "#FFCC1C";
const P = "#FF4D93";
const B = "#269CEF";
const G = "#4AB765";
const W = "#F2F2F2";
const S = "#1A1D24";
const NONE = "none";

const ART: Record<string, ReactNode> = {
  // --- Startups & building -------------------------------------------------
  "zero-to-one": (
    <>
      <path d="M0 104h160v16H0z" fill={K} />
      <ellipse cx="52" cy="64" rx="28" ry="40" fill={W} />
      <ellipse cx="52" cy="64" rx="12" ry="23" fill={B} />
      <path d="M113 82l-10 10v12h10zM129 82l10 10v12h-10z" fill={P} />
      <path d="M121 10c9 9 11 20 11 32v62h-22V42c0-12 2-23 11-32z" fill={O} />
      <circle cx="121" cy="46" r="6" fill={Y} />
      <path d="M110 68h22M110 78h22" />
    </>
  ),
  doglapan: (
    <>
      <path d="M80 12c-24 0-46 6-46 6 0 48 12 82 46 92z" fill={W} />
      <path d="M80 12c24 0 46 6 46 6 0 48-12 82-46 92z" fill={S} />
      <path d="M48 46c4-7 14-7 18 0" />
      <path d="M94 42c4 7 14 7 18 0" stroke={W} />
      <path d="M53 72c6 12 16 16 27 16V76c-10 0-19-1-27-4z" fill={O} />
      <path d="M107 90c-6-10-16-13-27-13v11c10 0 19 0 27 2z" fill={Y} />
      <path d="M34 30L14 24M34 40L16 42M126 30l20-6M126 40l18 2" />
    </>
  ),
  "mom-test": (
    <>
      <path d="M0 100h160v20H0z" fill={O} />
      <path d="M36 60h60v22c0 12-9 18-20 18H56c-11 0-20-6-20-18z" fill={W} />
      <path d="M96 66h9c12 0 12 20 0 20h-10" fill={NONE} strokeWidth="4.4" />
      <path d="M96 66h9c12 0 12 20 0 20h-10" fill={NONE} stroke={W} strokeWidth="2" />
      <path d="M66 88s-12-7-12-14c0-6 8-8 12-2 4-6 12-4 12 2 0 7-12 14-12 14z" fill={P} />
      <path d="M52 52c-6-7 5-11 0-19M68 52c-6-7 5-11 0-19" fill={NONE} />
      <path d="M100 8h44a7 7 0 017 7v23a7 7 0 01-7 7h-24l-12 11V45h-8a7 7 0 01-7-7V15a7 7 0 017-7z" fill={B} />
      <path d="M115 21c1-9 16-8 14 2-1 5-7 5-7 10M122 38v.4" fill={NONE} strokeWidth="2.1" />
    </>
  ),
  "zero-to-sold": (
    <>
      <path d="M0 96c30-8 50-2 80-6s50-12 80-10v40H0z" fill={S} />
      <path d="M34 92V68" />
      <path d="M34 74c-14 0-16-10-16-14 12 0 16 6 16 14zM34 70c0-10 8-14 16-14 0 10-6 14-16 14z" fill={Y} />
      <path d="M72 44l22-24h50v56H94L72 54z" fill={O} transform="rotate(-8 108 48)" />
      <circle cx="90" cy="51" r="5" fill={W} />
      <path d="M86 51C70 40 62 24 66 8" fill={NONE} />
      <path d="M106 53l10 9 18-24" fill={NONE} stroke={W} strokeWidth="6" />
    </>
  ),
  make: (
    <>
      <path d="M0 102h160v18H0z" fill={G} />
      <rect x="26" y="36" width="92" height="60" rx="5" fill={W} />
      <rect x="33" y="43" width="78" height="46" rx="2" fill={B} />
      <path d="M50 57l-9 9 9 9M66 57l9 9-9 9" fill={NONE} strokeWidth="2.1" />
      <path d="M12 96h120l-6 10H18z" fill={W} />
      <g transform="rotate(28 122 50)">
        <rect x="117" y="34" width="10" height="64" rx="4" fill={Y} />
        <path d="M102 16h34l8 9-8 9h-34z" fill={O} />
      </g>
    </>
  ),
  hooked: (
    <>
      <path d="M0 78c14-9 26-9 40 0s26 9 40 0 26-9 40 0 26 9 40 0v42H0z" fill={S} />
      <path d="M92 0v62c0 34-46 34-46 4" fill={NONE} strokeWidth="7.9" />
      <path d="M92 0v62c0 34-46 34-46 4" fill={NONE} stroke={Y} strokeWidth="5.5" />
      <path d="M46 56l-11 17 15-1z" fill={Y} />
      <path d="M118 52c0-14 26-14 26 0v12l5 7h-36l5-7z" fill={P} />
      <path d="M126 71c0 7 10 7 10 0" fill={W} />
      <circle cx="144" cy="42" r="7" fill={O} />
      <path d="M12 104h14M60 108h18M118 100h20" stroke={B} strokeWidth="2.5" />
    </>
  ),

  // --- Marketing & sales ---------------------------------------------------
  "obviously-awesome": (
    <>
      <g fill={W}>
        <circle cx="22" cy="28" r="10" /><circle cx="60" cy="28" r="10" /><circle cx="138" cy="28" r="10" />
        <circle cx="22" cy="64" r="10" /><circle cx="138" cy="64" r="10" />
        <circle cx="22" cy="100" r="10" /><circle cx="60" cy="100" r="10" /><circle cx="100" cy="100" r="10" /><circle cx="138" cy="100" r="10" />
      </g>
      <path d="M84 14l10 22 24 3-18 16 5 24-21-12-21 12 5-24-18-16 24-3z" fill={Y} strokeWidth="1.6" />
      <path d="M77 46v5M91 46v5M76 57c4 5 12 5 16 0" fill={NONE} strokeWidth="1.6" />
    </>
  ),
  "breakthrough-advertising": (
    <>
      <path d="M0 24h160v96H0z" fill={B} />
      <path d="M0 48h160M0 72h160M0 96h160M30 24v24M90 24v24M140 24v24M14 48v24M150 48v24M30 72v24M136 72v24M14 96v24M64 96v24M112 96v24" />
      <path d="M82 18l12 16 20-9-1 21 22 5-15 16 15 16-22 4 0 20-19-9-14 16-12-17-21 7 2-21-21-6 15-15-13-16 21-4-1-21 20 9z" fill={S} />
      <path d="M54 58l46-24v54L54 72z" fill={Y} />
      <path d="M40 57h14v16H40c-6 0-6-16 0-16z" fill={O} />
      <path d="M57 74l6 20h11l-5-16z" fill={O} />
      <path d="M108 50l12-7M110 61h14M108 72l12 7" stroke={Y} strokeWidth="2.1" />
    </>
  ),
  ogilvy: (
    <>
      <path d="M0 102h160v18H0z" fill={S} />
      <path d="M36 54h38v26c0 16-38 16-38 0z" fill={O} />
      <path d="M32 46h46v11H32z" fill={Y} />
      <path d="M72 82c26 6 34-26 70-26v9c-28 0-34 34-70 28z" fill={O} />
      <path d="M136 55h14v11h-14z" fill={S} />
      <path d="M55 38c-12-3-12-18 1-18 3-15 24-15 27-2 14-2 17 18 2 20H64l-9 8z" fill={W} />
      <path d="M62 28h22" strokeWidth="1.7" />
    </>
  ),
  "this-is-marketing": (
    <>
      <path d="M0 98c50-12 110-12 160 0v22H0z" fill={G} />
      <path d="M80 92V10" strokeWidth="2.4" />
      <path d="M81 12h48l-11 14 11 14H81z" fill={O} />
      <path d="M12 106c0-24 32-24 32 0zM116 106c0-24 32-24 32 0z" fill={B} />
      <path d="M40 112c0-26 34-26 34 0zM86 112c0-26 34-26 34 0z" fill={P} />
      <circle cx="28" cy="74" r="10" fill={Y} /><circle cx="132" cy="74" r="10" fill={Y} />
      <circle cx="57" cy="78" r="11" fill={W} /><circle cx="103" cy="78" r="11" fill={W} />
    </>
  ),
  "super-sales-person": (
    <>
      <path d="M0 106h160v14H0z" fill={S} />
      <path d="M52 40C24 44 16 70 6 88c14-4 18 6 30 0 8 8 14 4 22 6z" fill={P} />
      <path d="M78 36v-8c0-8 30-8 30 0v8" fill={NONE} strokeWidth="4" />
      <rect x="50" y="36" width="86" height="58" rx="6" fill={Y} />
      <path d="M50 60h86" />
      <path d="M93 48l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill={W} />
      <path d="M72 94v12M114 94v12" strokeWidth="5" />
    </>
  ),

  // --- Memoir & biography --------------------------------------------------
  "shoe-dog": (
    <>
      <path d="M0 104h160v16H0z" fill={O} />
      <path d="M38 40c10 12 24 8 30-4l30 26c8 7 34 6 38 16 2 6 2 12 2 16H38c-8-16-6-38 0-54z" fill={W} />
      <path d="M36 88h102v7c0 5-3 9-8 9H42c-6 0-8-10-6-16z" fill={Y} />
      <path d="M76 52l12-10M85 60l12-10M94 67l11-9" strokeWidth="2.1" stroke={B} />
      <path d="M40 66c14 4 22 10 26 22H38z" fill={P} />
      <path d="M8 50h20M2 66h24M10 82h16" stroke={O} strokeWidth="2.4" />
    </>
  ),
  "steve-jobs": (
    <>
      <path d="M16 120c2-28 22-34 42-38h44c20 4 40 10 42 38z" fill={S} />
      <path d="M58 64h44v24c-12 8-32 8-44 0z" fill={S} />
      <path d="M58 74c14 6 30 6 44 0" stroke={W} fill={NONE} />
      <circle cx="56" cy="32" r="18" fill={W} strokeWidth="2.1" /><circle cx="104" cy="32" r="18" fill={W} strokeWidth="2.1" />
      <path d="M74 30c3-5 9-5 12 0M38 30l-12-5M122 30l12-5" fill={NONE} strokeWidth="2.1" />
      <path d="M47 34l10-12M95 34l10-12" stroke={B} strokeWidth="2.1" />
    </>
  ),

  // --- Leadership & career -------------------------------------------------
  "a2z-of-leadership": (
    <>
      <path d="M0 108h160v12H0z" fill={S} />
      <rect x="14" y="66" width="42" height="42" rx="4" fill={O} />
      <rect x="59" y="66" width="42" height="42" rx="4" fill={Y} />
      <rect x="104" y="66" width="42" height="42" rx="4" fill={P} />
      <path d="M26 98l9-23 9 23M29 91h12M71 82c0-9 18-9 18 0 0 7-18 9-18 16h18M116 76h18l-18 22h18" fill={NONE} strokeWidth="2.4" />
      <path d="M80 66V12" strokeWidth="2.1" />
      <path d="M81 13h36l-8 11 8 11H81z" fill={W} />
    </>
  ),
  "fuel-your-dreams": (
    <>
      <path d="M0 106h160v14H0z" fill={S} />
      <rect x="22" y="30" width="52" height="76" rx="5" fill={O} />
      <rect x="31" y="40" width="34" height="22" rx="3" fill={W} />
      <path d="M42 56l9-12" strokeWidth="2.6" />
      <path d="M74 80h9c9 0 7 14 16 14s8-10 8-18V44l-9-12" fill={NONE} strokeWidth="4" />
      <path d="M94 24l16 8-4 10-14-7z" fill={B} />
      <path d="M116 40c-9-1-9-13 1-13 2-12 20-12 22 0 12-1 12 13 1 13z" fill={W} />
      <path d="M128 52l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill={Y} />
    </>
  ),

  // --- Self-help & habits --------------------------------------------------
  "atomic-habits": (
    <>
      <path d="M0 108h160v12H0z" fill={K} />
      <g fill={B}>
        <rect x="14" y="88" width="20" height="20" /><rect x="42" y="88" width="20" height="20" /><rect x="42" y="68" width="20" height="20" />
        <rect x="70" y="88" width="20" height="20" /><rect x="70" y="68" width="20" height="20" /><rect x="70" y="48" width="20" height="20" />
        <rect x="98" y="88" width="20" height="20" /><rect x="98" y="68" width="20" height="20" /><rect x="98" y="48" width="20" height="20" /><rect x="98" y="28" width="20" height="20" />
        <rect x="126" y="88" width="20" height="20" /><rect x="126" y="68" width="20" height="20" /><rect x="126" y="48" width="20" height="20" /><rect x="126" y="28" width="20" height="20" />
      </g>
      <rect x="126" y="8" width="20" height="20" fill={O} />
      <path d="M12 74c26-4 48-24 66-52M67 24l12-4 1 13" fill={NONE} strokeWidth="2.6" />
    </>
  ),
  "deep-work": (
    <>
      <path d="M0 26c14-8 26-8 40 0s26 8 40 0 26-8 40 0 26 8 40 0v94H0z" fill={B} />
      <path d="M120 74l40-20v48z" fill={W} />
      <path d="M62 50V34h16v-8" fill={NONE} strokeWidth="4" />
      <path d="M54 48h30v14H54z" fill={O} />
      <path d="M24 78l-14-14v30z" fill={O} />
      <rect x="20" y="56" width="102" height="42" rx="21" fill={Y} />
      <circle cx="50" cy="77" r="8" fill={W} /><circle cx="74" cy="77" r="8" fill={W} /><circle cx="98" cy="77" r="8" fill={W} />
      <path d="M12 112h20M92 110h26M136 38h12" stroke={W} strokeWidth="2.6" />
    </>
  ),
  "win-friends": (
    <>
      <path d="M20 18h62a10 10 0 0110 10v34a10 10 0 01-10 10H48L30 88V72H20a10 10 0 01-10-10V28a10 10 0 0110-10z" fill={B} />
      <path d="M78 46h62a10 10 0 0110 10v34a10 10 0 01-10 10h-6v16l-18-16H78a10 10 0 01-10-10V56a10 10 0 0110-10z" fill={P} />
      <path d="M36 36v5M58 36v5M34 50c4 9 16 10 24 4" fill={NONE} strokeWidth="2.1" />
      <path d="M96 64v5M122 64v5M94 78c6 11 24 11 30 0" fill={NONE} strokeWidth="2.1" />
    </>
  ),
  "only-takes-a-minute": (
    <>
      <path d="M74 12h12v14H74zM68 4h24v9H68zM112 36l9-9 8 8-9 9z" fill={B} />
      <circle cx="80" cy="70" r="48" fill={Y} />
      <circle cx="80" cy="70" r="37" fill={W} />
      <path d="M80 70V33a37 37 0 0132 18z" fill={P} />
      <path d="M80 70V42M80 38v-3M80 105v-3M48 70h-3M115 70h-3" strokeWidth="2.1" />
      <circle cx="80" cy="70" r="4.5" fill={K} />
      <path d="M10 56h14M4 70h18M10 84h14" stroke={B} strokeWidth="2.4" />
    </>
  ),
  "change-your-life": (
    <>
      <path d="M80 62C64 16 18 12 16 34c-2 18 20 30 60 34z" fill={O} />
      <path d="M80 62c16-46 62-50 64-28 2 18-20 30-60 34z" fill={O} />
      <path d="M78 68c-32 0-46 14-40 30 7 14 34 6 42-24z" fill={Y} />
      <path d="M82 68c32 0 46 14 40 30-7 14-34 6-42-24z" fill={Y} />
      <circle cx="38" cy="36" r="8" fill={W} /><circle cx="122" cy="36" r="8" fill={W} />
      <circle cx="55" cy="92" r="5" fill={P} /><circle cx="105" cy="92" r="5" fill={P} />
      <path d="M76 48h8v46c0 6-8 6-8 0z" fill={K} />
      <path d="M78 48C76 34 70 26 62 22M82 48c2-14 8-22 16-26" fill={NONE} strokeWidth="1.7" />
    </>
  ),

  // --- Money & mindset -----------------------------------------------------
  naval: (
    <>
      <circle cx="118" cy="34" r="18" fill={O} />
      <path d="M76 12v68H28C42 62 60 40 76 12z" fill={W} />
      <path d="M84 26c18 16 28 34 32 54H84z" fill={P} />
      <path d="M80 8v80" strokeWidth="2.4" />
      <path d="M20 86h112c-6 16-16 22-28 22H46c-14 0-22-10-26-22z" fill={S} />
      <path d="M0 102c14-8 26-8 40 0s26 8 40 0 26-8 40 0 26 8 40 0v18H0z" fill={B} />
    </>
  ),
  "psychology-of-money": (
    <>
      <path d="M0 108h160v12H0z" fill={K} />
      <g fill={Y}>
        <rect x="46" y="94" width="68" height="14" rx="7" /><rect x="50" y="80" width="68" height="14" rx="7" /><rect x="44" y="66" width="68" height="14" rx="7" />
      </g>
      <path d="M62 73h20M72 87h20M64 101h20" />
      <path d="M79 66V24" strokeWidth="2.4" />
      <path d="M79 48C54 50 46 36 44 24c22-2 34 8 35 24z" fill={W} />
      <path d="M79 36c0-18 14-28 36-26 0 18-14 28-36 26z" fill={W} />
      <path d="M79 46L58 32M81 34l20-14" />
    </>
  ),
  "magic-of-thinking-rich": (
    <>
      <path d="M0 108h160v12H0z" fill={P} />
      <path d="M50 58h60l-8 50H58z" fill={B} />
      <path d="M53 76h54l-2 13H55z" fill={O} />
      <ellipse cx="80" cy="58" rx="46" ry="9" fill={B} />
      <ellipse cx="80" cy="57" rx="28" ry="4.5" fill={K} />
      <circle cx="80" cy="36" r="13" fill={Y} /><circle cx="48" cy="24" r="10" fill={Y} /><circle cx="114" cy="22" r="10" fill={Y} />
      <path d="M80 29v14M48 19v10M114 17v10" strokeWidth="2.6" />
      <path d="M22 44l3 7 7 3-7 3-3 7-3-7-7-3 7-3zM140 42l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill={W} />
    </>
  ),

  // --- Spirituality & philosophy -------------------------------------------
  "power-of-now": (
    <>
      <circle cx="80" cy="78" r="50" fill={W} />
      <circle cx="80" cy="78" r="40" fill={B} />
      <path d="M80 42v7M44 78h7M116 78h-7M55 53l5 5M105 53l-5 5" strokeWidth="2.1" />
      <circle cx="80" cy="82" r="9" fill={O} />
      <path d="M62 27c0-13 24-17 30-4l10 2-9 5c-2 9-18 11-26 3l-15 3z" fill={P} />
      <circle cx="87" cy="21" r="1.4" fill={K} />
      <path d="M74 35v-6M80 36v-6" />
    </>
  ),
  "inner-engineering": (
    <>
      <path d="M0 110h160v10H0z" fill={S} />
      <circle cx="80" cy="50" r="46" fill={Y} />
      <circle cx="80" cy="28" r="13" fill={W} />
      <path d="M58 48c12-8 32-8 44 0l14 38-12 6-8-20v22H64V72l-8 20-12-6z" fill={B} />
      <path d="M28 104c0-14 30-18 52-8 22-10 52-6 52 8 0 8-104 8-104 0z" fill={B} />
      <path d="M80 52l4 5 6-1 1 6 5 4-3 5 2 6-6 2-3 5-6-3-6 3-3-5-6-2 2-6-3-5 5-4 1-6 6 1z" fill={O} />
      <circle cx="80" cy="69" r="5" fill={W} />
    </>
  ),
  meditations: (
    <>
      <path d="M0 108h160v12H0z" fill={P} />
      <path d="M124 14a20 20 0 1016 32 24 24 0 01-16-32z" fill={Y} />
      <path d="M40 98h60v10H40zM46 34h48v64H46z" fill={W} />
      <path d="M58 38v58M70 38v58M82 38v58" />
      <path d="M36 20h68v8H36z" fill={W} />
      <path d="M42 28c-8 14 10 16 10 6h36c0 10 18 8 10-6z" fill={W} />
      <path d="M94 84c18-6 26-22 24-36M107 74l12 2M115 62l12 0M101 80l2-13M112 68l-2-12" fill={NONE} stroke={G} strokeWidth="2.4" />
    </>
  ),

  // --- Fiction, essays, language -------------------------------------------
  "silent-patient": (
    <>
      <path d="M36 14h88a14 14 0 0114 14v44a14 14 0 01-14 14H82l-24 22V86H36a14 14 0 01-14-14V28a14 14 0 0114-14z" fill={P} />
      <path d="M42 52h76" strokeWidth="2.1" />
      <path d="M50 42l8 20M64 42l8 20M78 42l8 20M92 42l8 20M106 42l8 20" stroke={K} strokeWidth="2.1" />
      <path d="M118 52c22 4 8 24 24 34" fill={NONE} strokeWidth="1.7" />
      <path d="M139 82l12 28" stroke={K} strokeWidth="5" />
      <path d="M139 82l12 28" stroke={Y} strokeWidth="2.6" />
    </>
  ),
  "reason-is-you": (
    <>
      <path d="M0 106h160v14H0z" fill={S} />
      <path d="M80 60S50 42 50 25c0-15 22-19 30-4 8-15 30-11 30 4 0 17-30 35-30 35z" fill={O} />
      <path d="M18 62h40l-5 44H23zM102 62h40l-5 44h-30z" fill={W} />
      <path d="M20 76h36l-2 15H22zM104 76h36l-2 15h-32z" fill={Y} />
      <path d="M14 55h48v8H14zM98 55h48v8H98z" fill={B} />
      <path d="M62 90c12 10 24 10 36 0" fill={NONE} strokeWidth="2.6" />
    </>
  ),
  azadi: (
    <>
      <path d="M0 108h160v12H0z" fill={S} />
      <path d="M22 58c0-36 58-36 58 0v46H22z" fill={W} />
      <path d="M34 38v66M46 32v72M58 32v72M22 74h58" />
      <path d="M68 46l22-8v66l-22-8z" fill={Y} />
      <path d="M51 31v-9" strokeWidth="2.1" />
      <path d="M96 40c10-3 16-10 18-26 14 8 16 20 12 28l22-6c-2 18-18 28-36 24l-18 10 4-16z" fill={O} />
      <circle cx="137" cy="44" r="1.6" fill={K} />
      <path d="M14 104h74v5H14z" fill={P} />
    </>
  ),
  "prasad-english": (
    <>
      <path d="M22 10h116a10 10 0 0110 10v60a10 10 0 01-10 10H70l-24 22V90H22a10 10 0 01-10-10V20a10 10 0 0110-10z" fill={W} />
      <path d="M34 74l17-46 17 46M40 60h22" fill={NONE} strokeWidth="6.5" />
      <circle cx="96" cy="60" r="13" fill={Y} strokeWidth="5" />
      <path d="M111 46v28" strokeWidth="6" />
      <path d="M128 34v28M128 73v.5" stroke={O} strokeWidth="7" />
    </>
  ),

  // --- Hindi ---------------------------------------------------------------
  "gunahon-ka-devta": (
    <>
      <path d="M18 54h96v58H18z" fill={Y} transform="rotate(-5 66 83)" />
      <path d="M16 58l52 32 43-41" fill={NONE} />
      <path d="M70 88s-10-6-10-12c0-5 7-7 10-1 3-6 10-4 10 1 0 6-10 12-10 12z" fill={P} />
      <path d="M118 44c-2 28-14 46-30 66" fill={NONE} strokeWidth="2.4" stroke={G} />
      <path d="M112 74c14-8 26-4 32 6-12 8-26 6-32-6z" fill={G} />
      <path d="M96 24c0-14 14-10 22-18 8 8 24 4 24 20 0 14-10 22-24 22S96 38 96 24z" fill={O} />
      <path d="M106 24c4-9 20-9 24 0 2 10-8 14-14 10-5-4 0-12 5-8" fill={NONE} />
    </>
  ),
  "october-junction": (
    <>
      <path d="M0 52h160v68H0z" fill={S} />
      <path d="M46 120l32-68M82 120l4-68M82 120c-4-36 20-54 58-68M118 120c-8-28 10-46 42-54" fill={NONE} stroke={W} strokeWidth="2.1" />
      <path d="M49 110h34M56 96h28M62 82h23M68 68h18" stroke={Y} strokeWidth="2.1" />
      <path d="M26 104V18" strokeWidth="5.4" /><path d="M26 104V18" stroke={W} strokeWidth="3" />
      <rect x="15" y="10" width="22" height="42" rx="8" fill={B} />
      <circle cx="26" cy="22" r="6" fill={P} /><circle cx="26" cy="40" r="6" fill={G} />
      <path d="M108 44c-14-10-10-26-10-26l8 4 5-14 8 12 9-7-1 15 10 1c-5 11-14 18-24 15l-8 10" fill={Y} />
    </>
  ),
  "musafir-cafe": (
    <>
      <path d="M0 74l38-44 26 30 30-42 66 60v42H0z" fill={B} />
      <path d="M94 18l-13 18 8 5 7-7 10 6 5-6zM38 30L26 44l10 3 8-5 6 2z" fill={W} />
      <path d="M0 104h160v16H0z" fill={S} />
      <path d="M32 66v-8h26v8" fill={NONE} strokeWidth="4" />
      <rect x="14" y="66" width="62" height="38" rx="5" fill={O} />
      <path d="M28 66v38M62 66v38" />
      <path d="M94 76h38v14c0 9-7 14-14 14h-10c-7 0-14-5-14-14z" fill={W} />
      <path d="M132 80c14-2 12 15-1 14" fill={NONE} strokeWidth="2.1" />
      <path d="M106 68c-5-6 4-9 0-16M120 68c-5-6 4-9 0-16" fill={NONE} stroke={K} strokeWidth="2.6" />
    </>
  ),
  "deewar-mein-ek-khidki": (
    <>
      <path d="M0 0h160v120H0z" fill={O} />
      <path d="M0 20h160M0 40h160M0 60h160M0 80h160M0 100h160M24 0v20M70 0v20M120 0v20M10 20v20M146 20v20M24 40v20M136 40v20M10 60v20M150 60v20M24 80v20M136 80v20M14 100v20M62 100v20M106 100v20M146 100v20" />
      <path d="M48 18h64v78H48z" fill={B} />
      <circle cx="94" cy="36" r="9" fill={Y} />
      <path d="M48 78c18-14 44-14 64 0v18H48z" fill={G} />
      <path d="M66 74V54" strokeWidth="2.1" /><circle cx="66" cy="48" r="11" fill={G} />
      <path d="M48 18L26 28v76l22-8zM112 18l22 10v76l-22-8z" fill={W} />
      <path d="M31 40l12-5M31 66h12M31 92l12-4M129 40l-12-5M129 66h-12M129 92l-12-4" />
      <path d="M42 96h76v8H42z" fill={Y} />
    </>
  ),
  gunda: (
    <>
      <circle cx="126" cy="26" r="13" fill={Y} />
      <path d="M22 80V48c0-16 8-26 13-38 5 12 13 22 13 38v32zM56 80V56c0-12 6-20 10-28 4 8 10 16 10 28v24z" fill={O} />
      <path d="M35 10V2M66 28v-7" stroke={W} strokeWidth="1.7" />
      <path d="M29 80V64c0-8 12-8 12 0v16zM61 80V68c0-7 10-7 10 0v12z" fill={K} />
      <path d="M8 80h82v8H8zM4 88h94v8H4z" fill={W} />
      <path d="M0 96h160v24H0z" fill={B} />
      <path d="M92 92h56c-4 12-12 16-20 16h-18c-10 0-16-8-18-16z" fill={P} />
      <path d="M120 92V62" stroke={W} strokeWidth="2.1" />
      <path d="M8 110h22M50 106h22M136 114h16" stroke={W} strokeWidth="1.7" />
    </>
  ),
  "he-lived-among-us": (
    <>
      <path d="M0 72c40-14 120-14 160 0v48H0z" fill={G} />
      <path d="M50 40l30-30 30 30z" fill={O} />
      <path d="M56 40h48v38H56z" fill={W} />
      <path d="M71 78V60c0-11 18-11 18 0v18z" fill={Y} />
      <path d="M71 78h18l22 42H52z" fill={Y} />
      <g fill={K} stroke={NONE}>
        <ellipse cx="74" cy="88" rx="2.6" ry="4" /><ellipse cx="85" cy="94" rx="3" ry="4.6" />
        <ellipse cx="72" cy="102" rx="3.4" ry="5.2" /><ellipse cx="89" cy="111" rx="3.8" ry="5.6" />
      </g>
      <path d="M20 78V60M138 80V58" strokeWidth="2.4" />
      <circle cx="20" cy="52" r="14" fill={P} /><circle cx="138" cy="50" r="14" fill={P} />
    </>
  ),
  "kuch-shabdavali": (
    <>
      <path d="M80 70c-14-16-10-36 0-50 10 14 14 34 0 50z" fill={P} />
      <path d="M78 70c-24-2-34-18-34-36 18 2 32 14 34 36zM82 70c24-2 34-18 34-36-18 2-32 14-34 36z" fill={W} />
      <path d="M76 72c-26 6-44-4-52-18 20-6 42 0 52 18zM84 72c26 6 44-4 52-18-20-6-42 0-52 18z" fill={P} />
      <path d="M80 84C60 72 34 72 12 80v32c22-8 48-6 68 4 20-10 46-12 68-4V80c-22-8-48-8-68 4z" fill={W} />
      <path d="M80 84v32M24 88c14-4 30-3 44 3M24 98c14-4 30-3 44 3M136 88c-14-4-30-3-44 3M136 98c-14-4-30-3-44 3" fill={NONE} />
      <path d="M112 77h12v26l-6-6-6 7z" fill={B} />
    </>
  ),
  deedar: (
    <>
      <path d="M6 64c36-52 112-52 148 0-36 50-112 50-148 0z" fill={W} />
      <circle cx="80" cy="62" r="29" fill={B} />
      <circle cx="80" cy="62" r="17" fill={K} />
      <path d="M80 74S68 67 68 60c0-6 9-8 12-1 3-7 12-5 12 1 0 7-12 14-12 14z" fill={O} />
      <circle cx="92" cy="46" r="5" fill={W} />
      <path d="M22 32L12 20M44 18L38 4M80 12V0M116 18l6-14M138 32l10-12" strokeWidth="2.4" />
    </>
  ),
  nirnay: (
    <>
      <path d="M0 96c50-10 110-10 160 0v24H0z" fill={G} />
      <path d="M70 120c4-14 2-20-22-30l12-3c14 4 18 6 20 12 2-6 8-8 22-12l12 3c-26 10-28 16-24 30z" fill={Y} />
      <path d="M75 8h10v84H75z" fill={W} />
      <path d="M84 18h48l14 12-14 12H84z" fill={O} />
      <path d="M76 48H28L14 60l14 12h48z" fill={B} />
      <path d="M98 30h26M118 24l7 6-7 6M62 60H36M42 54l-7 6 7 6" fill={NONE} strokeWidth="2" />
    </>
  ),

  // --- Marathi -------------------------------------------------------------
  "don-dhruv": (
    <>
      <path d="M44 8l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM116 92l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill={Y} />
      <g transform="rotate(20 80 60)">
        <path d="M80 4v112" strokeWidth="2.4" />
        <circle cx="80" cy="60" r="42" fill={W} />
        <path d="M49 32c20-14 42-14 62 0-18 9-44 9-62 0z" fill={P} />
        <path d="M49 88c20 14 42 14 62 0-18-9-44-9-62 0z" fill={O} />
        <path d="M38 60h84M80 18c-22 24-22 60 0 84M80 18c22 24 22 60 0 84" fill={NONE} />
      </g>
    </>
  ),
  pavankhind: (
    <>
      <circle cx="80" cy="44" r="24" fill={Y} />
      <path d="M0 14h8v7h7v-7h8v7h7v-7h8v24l18-4 18 86H0z" fill={S} />
      <path d="M160 18l-24-8-20 26-12-2-18 86h74z" fill={S} />
      <path d="M74 120l4-34h6l4 34z" fill={W} />
      <path d="M40 92V74M120 92V74" stroke={W} strokeWidth="2.4" />
      <path d="M40 76c-9-4-5-12 0-19 5 7 9 15 0 19zM120 76c-9-4-5-12 0-19 5 7 9 15 0 19z" fill={O} />
      <path d="M80 86V52" strokeWidth="2.1" />
      <path d="M81 52l28 8-16 5 14 9-26 2z" fill={O} />
    </>
  ),
  muqaddar: (
    <>
      <path d="M10 120V46C10 20 50 22 80 2c30 20 70 18 70 44v74z" fill={W} />
      <path d="M28 120V56c0-20 28-18 52-34 24 16 52 14 52 34v64z" fill={S} />
      <path d="M40 96c10-8 70-8 80 0 4 10 0 18-4 24H44c-4-6-8-14-4-24z" fill={P} />
      <path d="M50 90l-6-34 18 14 18-26 18 26 18-14-6 34c-18 6-42 6-60 0z" fill={Y} />
      <circle cx="80" cy="42" r="5" fill={O} /><circle cx="44" cy="54" r="4" fill={O} /><circle cx="116" cy="54" r="4" fill={O} />
      <path d="M80 72l6 8-6 8-6-8z" fill={B} />
      <circle cx="19" cy="60" r="3" fill={G} /><circle cx="141" cy="60" r="3" fill={G} /><circle cx="19" cy="84" r="3" fill={O} /><circle cx="141" cy="84" r="3" fill={O} />
    </>
  ),
  "mazi-janmathep": (
    <>
      <path d="M22 120V46c0-52 116-52 116 0v74z" fill={W} />
      <path d="M36 108V48c0-38 88-38 88 0v60z" fill={B} />
      <path d="M58 82c0-28 44-28 44 0z" fill={O} />
      <path d="M36 82h88v26H36z" fill={G} />
      <path d="M48 92h16M92 98h18M74 88h12" stroke={W} strokeWidth="1.7" />
      <path d="M62 40c6-6 10-4 12 1 3-5 8-6 13-1" fill={NONE} strokeWidth="2" />
      <path d="M54 26v82M80 20v88M106 26v82" strokeWidth="6" />
      <path d="M54 26v82M80 20v88M106 26v82" stroke="#6B6B6B" strokeWidth="3.6" />
      <path d="M14 106h132v14H14z" fill={W} />
    </>
  ),
};

export function BookCoverArt({ id, className = "" }: { id: string; className?: string }) {
  const art = ART[id];
  if (!art) return null;
  return (
    <svg
      viewBox="0 0 160 120"
      fill="none"
      stroke={K}
      strokeWidth="1.2"
      strokeLinejoin="round"
      strokeLinecap="round"
      className={className}
      aria-hidden
    >
      {art}
    </svg>
  );
}

export const booksWithArt = Object.keys(ART);
