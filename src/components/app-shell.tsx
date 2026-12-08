"use client";

import { SiteFooter } from "@/components/site-footer";
import { XHomeShell } from "@/components/x-home-shell";

export function AppShell({ children }: { children: React.ReactNode }) {
  return <XHomeShell footer={<SiteFooter />}>{children}</XHomeShell>;
}
