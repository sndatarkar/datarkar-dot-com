import dynamic from "next/dynamic";

import { XHomeShell } from "@/components/x-home-shell";

// Footer + WaveWall + CycleChip live at the bottom of every page: keep SSR HTML
// intact while moving their client JS out of the critical above-the-fold bundle.
const SiteFooter = dynamic(() =>
  import("@/components/site-footer").then((m) => m.SiteFooter),
);

export function AppShell({ children }: { children: React.ReactNode }) {
  return <XHomeShell footer={<SiteFooter />}>{children}</XHomeShell>;
}
