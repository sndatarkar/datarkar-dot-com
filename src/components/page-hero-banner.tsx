import Link from "next/link";

import { CopyLinkButton } from "@/components/copy-link-button";

type HeroTab = {
  label: string;
  href: string;
  active?: boolean;
};

type PageHeroBannerProps = {
  backHref?: string;
  backLabel: string;
  title: string;
  subtitle: string;
  description: string;
  statusLabel: string;
  statusColor?: string;
  emblemBg: string;
  emblemText?: string;
  emblemIcon?: React.ReactNode;
  metaLine: string;
  primaryCta: { label: string; href: string; external?: boolean };
  copyValue?: string;
  copyLabel?: string;
  tabs?: HeroTab[];
};

export function PageHeroBanner({
  backHref = "/",
  backLabel,
  title,
  subtitle,
  description,
  statusLabel,
  statusColor = "#4AB765",
  emblemBg,
  emblemText,
  emblemIcon,
  metaLine,
  primaryCta,
  copyValue,
  copyLabel = "Copy page",
  tabs,
}: PageHeroBannerProps) {
  return (
    <section className="border-b border-[var(--border)] bg-[var(--background)]">
      {/* LaunchKudos-style inner page sub-header bar */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-2.5 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link
            href={backHref}
            aria-label={`Back to ${backLabel}`}
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card-subtle)] text-[var(--foreground)] transition-colors hover:border-[#FE5100]/60 hover:bg-[var(--accent)]"
          >
            ←
          </Link>
          <span className="truncate text-[14px] font-semibold tracking-tight text-[var(--foreground)]">
            {backLabel}
          </span>
        </div>

        <CopyLinkButton value={copyValue} label={copyLabel} />
      </div>

      {/* Main split squircle hero */}
      <div className="px-4 pb-5 pt-5 sm:px-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div
            style={{ backgroundColor: emblemBg }}
            className="flex size-16 shrink-0 items-center justify-center rounded-[18px] text-white shadow-sm ring-1 ring-black/10"
            aria-hidden
          >
            {emblemIcon ?? (
              <span className="font-mono text-lg font-bold tracking-tight">
                {emblemText}
              </span>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-[22px] font-bold leading-7 tracking-[-0.025em] text-[var(--foreground)]">
                {title}
              </h1>
              <span
                style={{
                  backgroundColor: `${statusColor}22`,
                  color: statusColor,
                }}
                className="inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-[11px] font-medium"
              >
                <span
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: statusColor }}
                  aria-hidden
                />
                {statusLabel}
              </span>
            </div>

            <p className="mt-1 text-[13px] text-[var(--muted-foreground)]">
              {subtitle}
            </p>
            <p className="mt-1.5 font-mono text-[11.5px] text-[var(--muted-foreground)]">
              {metaLine}
            </p>
          </div>

          <div className="shrink-0 sm:pt-0.5">
            {primaryCta.external ? (
              <a
                href={primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--foreground)] px-4 text-[12.5px] font-semibold text-[var(--background)] transition-all hover:bg-[#FE5100] hover:text-white"
              >
                <span>{primaryCta.label}</span>
                <span className="font-mono text-[11px]" aria-hidden>
                  ↗
                </span>
              </a>
            ) : (
              <Link
                href={primaryCta.href}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--foreground)] px-4 text-[12.5px] font-semibold text-[var(--background)] transition-all hover:bg-[#FE5100] hover:text-white"
              >
                <span>{primaryCta.label}</span>
                <span className="font-mono text-[11px]" aria-hidden>
                  →
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Description & quick tabs */}
      <div className="border-t border-[var(--border)] px-4 py-4 sm:px-5">
        <p className="max-w-2xl text-[13.5px] leading-[1.6] text-[var(--foreground)]/85">
          {description}
        </p>

        {tabs && tabs.length > 0 && (
          <div className="no-scrollbar mt-4 flex items-center gap-1.5 overflow-x-auto">
            {tabs.map((tab) => (
              <a
                key={tab.label}
                href={tab.href}
                className={`inline-flex h-8 shrink-0 items-center rounded-full px-3.5 text-[12px] font-medium transition-colors ${
                  tab.active
                    ? "border border-[var(--border-strong)] bg-[var(--card)] text-[var(--foreground)]"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--accent)]/60 hover:text-[var(--foreground)]"
                }`}
              >
                {tab.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
