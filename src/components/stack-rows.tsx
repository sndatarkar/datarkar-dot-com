import { stackGroups } from "@/lib/content";

function StackMiniIcon({ icon }: { icon: string }) {
  switch (icon) {
    case "search":
      return (
        <svg viewBox="0 0 16 16" fill="none" className="size-3.5 opacity-75" aria-hidden>
          <circle cx="7" cy="7" r="4.2" stroke="currentColor" strokeWidth="1.4" />
          <path d="m10.3 10.3 3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "pin":
      return (
        <svg viewBox="0 0 16 16" fill="none" className="size-3.5 opacity-75" aria-hidden>
          <path d="M8 14s4.5-4.1 4.5-7.5a4.5 4.5 0 1 0-9 0C3.5 9.9 8 14 8 14Z" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="8" cy="6.5" r="1.4" fill="currentColor" />
        </svg>
      );
    case "layers":
      return (
        <svg viewBox="0 0 16 16" fill="none" className="size-3.5 opacity-75" aria-hidden>
          <path d="M8 2.5 2.5 5.5 8 8.5l5.5-3L8 2.5ZM2.5 8.5 8 11.5l5.5-3M2.5 11.3 8 14.3l5.5-3" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      );
    case "funnel":
      return (
        <svg viewBox="0 0 16 16" fill="none" className="size-3.5 opacity-75" aria-hidden>
          <path d="M2.5 3.5h11L9.5 8.2v4l-3 1.3V8.2L2.5 3.5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      );
    case "pen":
      return (
        <svg viewBox="0 0 16 16" fill="none" className="size-3.5 opacity-75" aria-hidden>
          <path d="m11 2.8 2.2 2.2-7.4 7.4-2.8.6.6-2.8L11 2.8Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      );
    case "target":
      return (
        <svg viewBox="0 0 16 16" fill="none" className="size-3.5 opacity-75" aria-hidden>
          <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="8" cy="8" r="2.4" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case "chart":
      return (
        <svg viewBox="0 0 16 16" fill="none" className="size-3.5 opacity-75" aria-hidden>
          <path d="M3 13V8.5M6.5 13V5.5M10 13V7M13.5 13V3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 16 16" fill="none" className="size-3.5 opacity-75" aria-hidden>
          <circle cx="8" cy="8" r="5.8" stroke="currentColor" strokeWidth="1.3" />
          <path d="M5.8 10.6V5.4l5.2 6.4M10.4 5.4v3.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 16 16" fill="none" className="size-3.5 opacity-75" aria-hidden>
          <path d="M3.5 7c.8-2 2.4-2.5 4.2-1.5 1.3.7 2.2 1.2 3.8.5M4.5 10.5c.8-2 2.4-2.5 4.2-1.5 1.3.7 2.2 1.2 3.8.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "claude":
      return (
        <svg viewBox="0 0 16 16" fill="none" className="size-3.5 opacity-75" aria-hidden>
          <path d="M8 2v12M2 8h12M3.8 3.8l8.4 8.4M12.2 3.8l-8.4 8.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 16 16" fill="none" className="size-3.5 opacity-75" aria-hidden>
          <path d="m8 2.5 1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5 1.5-4Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function StackRows() {
  return (
    <section id="stack" className="section-band scroll-mt-16">
      <div className="section-header-bar flex items-center justify-between">
        <h2 className="section-heading">Stack</h2>
        <span className="font-mono text-[10.5px] text-[var(--muted-foreground)]">
          Notion · Linear workflow
        </span>
      </div>

      <div className="divide-y divide-[var(--border)]">
        {stackGroups.map((group) => (
          <div
            key={group.index}
            className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-start sm:gap-6 sm:px-5"
          >
            <div className="flex w-40 shrink-0 items-center gap-2 pt-1 font-mono text-[11px] tracking-wide text-[var(--muted-foreground)]">
              <span
                className="size-2 rounded-full"
                style={{ backgroundColor: group.color }}
                aria-hidden
              />
              <span>{group.index}</span>
              <span>{group.label}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item.name}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-[12px] font-medium text-[var(--foreground)]/90 transition-colors hover:border-[#FE5100]/50"
                >
                  <StackMiniIcon icon={item.icon} />
                  <span>{item.name}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
