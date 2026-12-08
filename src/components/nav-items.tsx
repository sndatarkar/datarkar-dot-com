import { StickerIcon, type StickerIconName } from "@/components/sticker-icons";
import { site } from "@/lib/content";

export const LEFT_NAV_ITEMS = [
  { id: "home", label: "Home", href: "/", icon: "home" },
  { id: "work", label: "Work", href: "/work", icon: "work" },
  { id: "case-studies", label: "Case Studies", href: "/#case-studies", icon: "spark" },
  { id: "github", label: "GitHub", href: site.githubUrl, icon: "github", external: true },
  { id: "testimonials", label: "Testimonials", href: "/testimonials", icon: "quote" },
  { id: "games", label: "Games", href: "/games", icon: "games" },
  { id: "bookshelf", label: "Bookshelf", href: "/#bookshelf", icon: "book" },
  { id: "logos", label: "My Logos", href: "/logos", icon: "grid" },
  { id: "about", label: "About", href: "/about", icon: "user" },
] as const;

const NAV_STICKERS = {
  home: "home",
  work: "folder",
  spark: "layers",
  github: "github",
  quote: "quote",
  games: "gamepad",
  book: "book",
  grid: "grid",
  user: "heart",
} as const satisfies Record<(typeof LEFT_NAV_ITEMS)[number]["icon"], StickerIconName>;

export function NavIcon({ kind }: { kind: (typeof LEFT_NAV_ITEMS)[number]["icon"] }) {
  return (
    <StickerIcon
      name={NAV_STICKERS[kind]}
      className="size-[22px] transition-transform duration-150 group-hover:-rotate-6 group-hover:scale-110"
    />
  );
}

export function isNavActiveFor(pathname: string, id: string) {
  if (id === "home") return pathname === "/";
  if (id === "work") return pathname === "/work" || pathname.startsWith("/work/");
  if (id === "testimonials") return pathname === "/testimonials";
  if (id === "games") return pathname === "/games" || pathname.startsWith("/games/");
  if (id === "logos") return pathname === "/logos";
  if (id === "about") return pathname === "/about";
  return false;
}
