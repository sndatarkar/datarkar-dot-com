import type { SVGProps } from "react";

type SvgProps = SVGProps<SVGSVGElement>;

/** Pixel-art brand orange & gold "S" monogram */
export function PixelLogo({ className = "size-8", ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
      {...props}
    >
      <rect x="7" y="3" width="3" height="3" fill="#FFCC1C" />
      <rect x="10" y="3" width="3" height="3" fill="#FE5100" />
      <rect x="13" y="3" width="3" height="3" fill="#FE5100" />
      <rect x="16" y="3" width="3" height="3" fill="#FF4D93" />
      <rect x="5" y="6" width="3" height="3" fill="#FFCC1C" />
      <rect x="8" y="6" width="3" height="3" fill="#FE5100" />
      <rect x="6" y="9" width="3" height="3" fill="#FE5100" />
      <rect x="9" y="9" width="3" height="3" fill="#FFCC1C" />
      <rect x="12" y="9" width="3" height="3" fill="#FE5100" />
      <rect x="15" y="10" width="3" height="3" fill="#FE5100" />
      <rect x="14" y="13" width="3" height="3" fill="#FFCC1C" />
      <rect x="16" y="14" width="3" height="3" fill="#FE5100" />
      <rect x="5" y="18" width="3" height="3" fill="#FF4D93" />
      <rect x="8" y="18" width="3" height="3" fill="#FE5100" />
      <rect x="11" y="18" width="3" height="3" fill="#FFCC1C" />
      <rect x="14" y="18" width="3" height="3" fill="#FE5100" />
    </svg>
  );
}

/** Nav tile icon: Layered stack (Work / Case Studies) */
export function StackLayersSticker({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M12 3 3 8l9 5 9-5-9-5Z" fill="#FE5100" stroke="#0F1111" strokeWidth="0.69" strokeLinejoin="round" />
      <path d="M3 12l9 5 9-5" stroke="#4AB765" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 16.5 12 21l9-4.5" stroke="#269CEF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Nav tile icon: Pink quote bubble (Testimonials) */
export function QuoteBubbleSticker({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <rect x="3" y="4" width="18" height="14" rx="4" fill="#FF4D93" stroke="#0F1111" strokeWidth="0.64" />
      <path d="M8 18v3l4-3" fill="#FF4D93" stroke="#0F1111" strokeWidth="0.64" strokeLinejoin="round" />
      <circle cx="9.2" cy="10.5" r="1.4" fill="#0F1111" />
      <circle cx="14.5" cy="10.5" r="1.4" fill="#0F1111" />
    </svg>
  );
}

/** Nav tile icon: Heart / Spark (About) */
export function HeartSparkSticker({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 20.5s-7.5-4.7-9.2-9.2C1.7 8.4 3.5 5 6.8 5c2 0 3.7 1.1 5.2 2.9C13.5 6.1 15.2 5 17.2 5c3.3 0 5.1 3.4 4 6.3-1.7 4.5-9.2 9.2-9.2 9.2Z"
        fill="#FE5100"
        stroke="#0F1111" strokeWidth="0.64"
        strokeLinejoin="round"
      />
      <path d="M17.5 4 18.2 6l2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z" fill="#FFCC1C" />
    </svg>
  );
}

/** Work year folder sticker */
export function FolderNoteSticker({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden>
      <path
        d="M4 9.5A2.5 2.5 0 0 1 6.5 7h5.6l2.4 2.4h11A2.5 2.5 0 0 1 28 11.9v12.6a2.5 2.5 0 0 1-2.5 2.5h-19A2.5 2.5 0 0 1 4 24.5v-15Z"
        fill="#FE5100"
        stroke="#0F1111" strokeWidth="0.73"
        strokeLinejoin="round"
      />
      <rect x="8.5" y="5.5" width="13" height="10" rx="1.5" fill="#F2F2F2" stroke="#0F1111" strokeWidth="0.59" transform="rotate(-4 8.5 5.5)" />
      <path d="M11 9.5h7.5M11 12.2h5" stroke="#1A1D24" strokeWidth="0.64" strokeLinecap="round" />
      <path
        d="M4 13h24v11.5a2.5 2.5 0 0 1-2.5 2.5h-19A2.5 2.5 0 0 1 4 24.5V13Z"
        fill="#FFCC1C"
        stroke="#0F1111" strokeWidth="0.73"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** 2x2 Case study feature stickers tuned to brand palette */
export function CaseStudySticker({
  kind,
  className = "size-8",
}: {
  kind: "seo" | "franchise" | "story" | "meta" | "gaming" | "strength";
  className?: string;
}) {
  switch (kind) {
    case "seo":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden>
          <rect x="4" y="7" width="26" height="20" rx="4" transform="rotate(-5 4 7)" fill="#4AB765" stroke="#0F1111" strokeWidth="0.78" />
          <path d="M10 15h14M10 20h9" stroke="#0F1111" strokeWidth="0.88" strokeLinecap="round" />
          <circle cx="25" cy="22" r="5" fill="#FFCC1C" stroke="#0F1111" strokeWidth="0.73" />
          <path d="m28.5 25.5 3 3" stroke="#0F1111" strokeWidth="0.98" strokeLinecap="round" />
        </svg>
      );
    case "franchise":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden>
          <rect x="5" y="13" width="26" height="17" rx="3" fill="#FFCC1C" stroke="#0F1111" strokeWidth="0.78" />
          <path d="M4 14 7.5 6h21L32 14H4Z" fill="#FE5100" stroke="#0F1111" strokeWidth="0.78" strokeLinejoin="round" />
          <rect x="14" y="20" width="8" height="10" rx="1.5" fill="#F2F2F2" stroke="#0F1111" strokeWidth="0.69" />
        </svg>
      );
    case "story":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden>
          <path d="M6 25a12 12 0 1 1 24 0H6Z" fill="#269CEF" stroke="#0F1111" strokeWidth="0.78" strokeLinejoin="round" />
          <path d="M10 25a8 8 0 0 1 16 0" fill="#FFCC1C" />
          <path d="M18 25 23 15" stroke="#0F1111" strokeWidth="0.98" strokeLinecap="round" />
          <circle cx="18" cy="25" r="2.2" fill="#0F1111" />
        </svg>
      );
    case "meta":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden>
          <rect x="5" y="9" width="7" height="20" rx="2" fill="#FF4D93" stroke="#0F1111" strokeWidth="0.73" />
          <rect x="14" y="6" width="7" height="23" rx="2" fill="#4AB765" stroke="#0F1111" strokeWidth="0.73" />
          <rect x="23" y="11" width="7" height="18" rx="2" fill="#FFCC1C" stroke="#0F1111" strokeWidth="0.73" />
        </svg>
      );
    case "gaming":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden>
          <rect x="4" y="10" width="28" height="16" rx="7" fill="#FE5100" stroke="#0F1111" strokeWidth="0.78" />
          <path d="M11 15v6M8 18h6" stroke="#F2F2F2" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="24" cy="16.5" r="1.5" fill="#FFCC1C" />
          <circle cx="27" cy="19.5" r="1.5" fill="#269CEF" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden>
          <path d="M6 25 14 16l6 5 10-12" stroke="#269CEF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="30" cy="9" r="3" fill="#4AB765" stroke="#0F1111" strokeWidth="0.69" />
        </svg>
      );
  }
}

/** Inline stickers for "Good morning !" editorial bullets */
export function InlineEditorialSticker({
  kind,
  className = "inline-block size-5 align-middle mx-1",
}: {
  kind: "browser" | "notepad" | "plane";
  className?: string;
}) {
  if (kind === "browser") {
    return (
      <svg viewBox="0 0 28 24" fill="none" className={className} aria-hidden>
        <rect x="2" y="3" width="22" height="16" rx="2.5" fill="#1A1D24" stroke="#52525b" strokeWidth="1.3" />
        <path d="M2 8h22" stroke="#52525b" strokeWidth="1.2" />
        <circle cx="5.5" cy="5.5" r="1" fill="#FE5100" />
        <circle cx="8.5" cy="5.5" r="1" fill="#FFCC1C" />
        <circle cx="22" cy="18" r="4.2" fill="#4AB765" />
        <path d="m20.2 18 1.2 1.2 2.4-2.5" stroke="#0F1111" strokeWidth="0.69" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === "notepad") {
    return (
      <svg viewBox="0 0 28 24" fill="none" className={className} aria-hidden>
        <rect x="4" y="3" width="15" height="18" rx="2" fill="#1A1D24" stroke="#52525b" strokeWidth="1.3" />
        <path d="M7.5 8.5h8M7.5 12h8M7.5 15.5h5" stroke="#a1a1aa" strokeWidth="1.2" strokeLinecap="round" />
        <path d="m17.5 17 6-9 2 1.3-6 9-2.6.7.6-2Z" fill="#FF4D93" stroke="#0F1111" strokeWidth="0.49" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 24" fill="none" className={className} aria-hidden>
      <path d="M3 13 24 4l-6 17-4.5-6.2L3 13Z" fill="#269CEF" fillOpacity="0.28" stroke="#269CEF" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M24 4 13.5 14.8" stroke="#269CEF" strokeWidth="1.2" />
    </svg>
  );
}

/** Swappable corner mascots tuned to brand palette */
export function CornerMascot({
  variant,
  className = "size-11",
}: {
  variant: "claude" | "cube" | "cloud" | "star";
  className?: string;
}) {
  if (variant === "claude") {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
        <ellipse cx="24" cy="14" rx="15" ry="3.5" fill="#1A1D24" stroke="#0F1111" strokeWidth="0.73" />
        <path d="M14 14c0-5 4-8 10-8s10 3 10 8H14Z" fill="#2b303c" stroke="#0F1111" strokeWidth="0.73" />
        <rect x="11" y="15" width="26" height="22" rx="5" fill="#FE5100" stroke="#0F1111" strokeWidth="0.78" />
        <rect x="7" y="21" width="4" height="8" rx="1.5" fill="#FE5100" stroke="#0F1111" strokeWidth="0.69" />
        <rect x="37" y="21" width="4" height="8" rx="1.5" fill="#FE5100" stroke="#0F1111" strokeWidth="0.69" />
        <rect x="17" y="22" width="3" height="5" rx="1" fill="#0F1111" />
        <rect x="28" y="22" width="3" height="5" rx="1" fill="#0F1111" />
        <path d="M21 30c1.5 1.5 4.5 1.5 6 0" stroke="#0F1111" strokeWidth="0.78" strokeLinecap="round" />
      </svg>
    );
  }
  if (variant === "cube") {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
        <path d="M24 6 40 15v18L24 42 8 33V15L24 6Z" fill="#269CEF" stroke="#0F1111" strokeWidth="0.78" strokeLinejoin="round" />
        <path d="M24 6v18l16-9M24 24 8 15" stroke="#0F1111" strokeWidth="0.64" strokeOpacity="0.35" />
        <circle cx="19" cy="24" r="2.2" fill="#0F1111" />
        <circle cx="29" cy="24" r="2.2" fill="#0F1111" />
        <path d="M21 30c1.8 1.3 4.2 1.3 6 0" stroke="#0F1111" strokeWidth="0.78" strokeLinecap="round" />
      </svg>
    );
  }
  if (variant === "cloud") {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
        <path
          d="M14 35h21a8 8 0 0 0 1.2-15.9A10.5 10.5 0 0 0 16.5 16a7.5 7.5 0 0 0-2.5 19Z"
          fill="#FF4D93"
          stroke="#0F1111" strokeWidth="0.78"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="25" r="2" fill="#0F1111" />
        <circle cx="29" cy="25" r="2" fill="#0F1111" />
        <path d="M22.5 29c1 1.2 3 1.2 4 0" stroke="#0F1111" strokeWidth="0.73" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <path
        d="M24 5l5.4 11.4 12.6 1.7-9.2 8.8 2.3 12.5L24 33.4 12.9 39.4l2.3-12.5L6 18.1l12.6-1.7L24 5Z"
        fill="#FFCC1C"
        stroke="#0F1111" strokeWidth="0.78"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="23" r="1.8" fill="#0F1111" />
      <circle cx="28" cy="23" r="1.8" fill="#0F1111" />
      <path d="M21.5 27.5c1.5 1.4 3.5 1.4 5 0" stroke="#0F1111" strokeWidth="0.73" strokeLinecap="round" />
    </svg>
  );
}

/** Real handwritten signature for Shubham (renders in currentColor: white, grey, or black) */
export function ShubhamSignature({ className = "w-32 h-11" }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Shubham Datarkar signature"
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{
        WebkitMaskImage: "url('/signature.png')",
        maskImage: "url('/signature.png')",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
      }}
    />
  );
}
