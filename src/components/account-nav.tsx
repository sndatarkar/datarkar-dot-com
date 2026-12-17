"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { StickerIcon } from "@/components/sticker-icons";
import { supabaseBrowser } from "@/lib/supabase/browser";
import { useViewer } from "@/lib/use-viewer";

/** Log in / log out entry for the sidebar and the mobile drawer. Hidden until accounts are configured. */
export function AccountNav({ className, labelClassName = "", onNavigate }: { className: string; labelClassName?: string; onNavigate?: () => void }) {
  const viewer = useViewer();
  const pathname = usePathname();
  if (viewer === undefined || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return null;

  if (!viewer) {
    return (
      <Link href={`/login?next=${encodeURIComponent(pathname)}`} onClick={onNavigate} title="Log in" className={className}>
        <StickerIcon name="user" className="size-[22px]" />
        <span className={labelClassName}>Log in</span>
      </Link>
    );
  }
  const name = viewer.username ? `@${viewer.username}` : "You";
  return (
    <button
      type="button"
      title={`Log out ${name}`}
      onClick={() => {
        onNavigate?.();
        void supabaseBrowser().then((sb) => sb?.auth.signOut());
      }}
      className={`${className} text-left`}
    >
      <StickerIcon name="user" className="size-[22px]" />
      <span className={`${labelClassName} min-w-0 flex-1 truncate`}>{name}</span>
      <span className={`${labelClassName} shrink-0 text-[12px] text-[var(--muted-foreground)]`}>Log out</span>
    </button>
  );
}
