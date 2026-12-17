"use client";

import dynamic from "next/dynamic";

import { useTheme } from "@/components/theme-provider";

// Fetched on first open: the dialog and its item list aren't needed to show any page.
const CommandPaletteDialog = dynamic(() => import("./command-palette-dialog").then((m) => m.CommandPaletteDialog));

export function CommandPalette() {
  const { commandOpen } = useTheme();
  return commandOpen ? <CommandPaletteDialog /> : null;
}
