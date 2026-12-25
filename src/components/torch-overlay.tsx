"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

import { useTheme } from "@/components/theme-provider";

const emptySubscribe = () => () => {};

// Fetched only when the visitor switches into Diya Lamp ("torch") mode.
const TorchOverlayActive = dynamic(
  () => import("./torch-overlay-active").then((m) => m.TorchOverlayActive),
  { ssr: false },
);

export function TorchOverlay() {
  const { theme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  if (!mounted || theme !== "torch") return null;
  return <TorchOverlayActive />;
}
