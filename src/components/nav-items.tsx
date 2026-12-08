import { StickerIcon, type StickerIconName } from "@/components/sticker-icons";

export const LEFT_NAV_ITEMS = [
  { id: "work", label: "Work", href: "/work", icon: "work" },
  { id: "blog", label: "Blog", href: "/blog", icon: "essay" },
  { id: "games", label: "Games", href: "/games", icon: "games" },
  { id: "bookshelf", label: "Bookshelf", href: "/bookshelf", icon: "book" },
  { id: "about", label: "About", href: "/about", icon: "user" },
] as const;

const NAV_STICKERS = {
  work: "folder",
  essay: "essay",
  games: "gamepad",
  book: "book",
  user: "heart",
} as const satisfies Record<(typeof LEFT_NAV_ITEMS)[number]["icon"], StickerIconName>;

export function NavIcon({ kind }: { kind: (typeof LEFT_NAV_ITEMS)[number]["icon"] }) {
  return (
    <StickerIcon
      name={NAV_STICKERS[kind]}
      className="size-[22px] transition-transform duration-150 group-hover:scale-[1.03]"
    />
  );
}

export function isNavActiveFor(pathname: string, id: string) {
  if (id === "work") return pathname === "/work" || pathname.startsWith("/work/");
  if (id === "blog") return pathname === "/blog" || pathname.startsWith("/blog/");
  if (id === "games") return pathname === "/games" || pathname.startsWith("/games/");
  if (id === "bookshelf") return pathname === "/bookshelf";
  if (id === "about") return pathname === "/about";
  return false;
}
