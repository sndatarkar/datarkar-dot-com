import Image from "next/image";
import type { Metadata } from "next";

import { PageHeroBanner } from "@/components/page-hero-banner";
import { PeriodicLogosSection } from "@/components/periodic-logos";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "My Logos — Element 95",
  description:
    "The Element 95 ('95 Sd) brand mark system — interactive periodic brand matrix, visual chemistry bonds, surface reactivity lab, and downloadable assets.",
  alternates: { canonical: "/logos" },
};

export default function LogosPage() {
  return (
    <>
      <PageHeroBanner
        backHref="/"
        backLabel="Brand System / My Logos"
        title="Element 95 · Sd"
        subtitle="Isotopes, wordmarks, crests & polarity twins"
        description="Every brand mark in Shubham Datarkar's identity system organized as an interactive specimen matrix — test surface reactivity, inspect clear zones, and download PNGs."
        statusLabel="7 brand marks"
        statusColor="#FE5100"
        emblemBg="#FFFFFF"
        emblemIcon={
          <Image
            src="/logos/sd-primary-light.png"
            alt="Shubham Datarkar '95 Sd mark"
            width={56}
            height={56}
            className="size-14 object-contain"
          />
        }
        metaLine="Est. 1995 · Core Marks · Wordmarks · Crests · Micro"
        primaryCta={{ label: "Book a call", href: site.bookingUrl, external: true }}
      />

      <PeriodicLogosSection />
    </>
  );
}
