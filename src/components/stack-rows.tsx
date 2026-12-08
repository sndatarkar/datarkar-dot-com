import { StickerIcon, type StickerIconName } from "@/components/sticker-icons";
import { stackGroups } from "@/lib/content";

const STACK_ICONS: Record<string, StickerIconName> = {
  search: "search",
  pin: "pin",
  layers: "layers",
  funnel: "funnel",
  pen: "pen",
  target: "target",
  chart: "chart",
  nextjs: "nextjs",
  tailwind: "tailwind",
  claude: "claude",
};

function StackMiniIcon({ icon }: { icon: string }) {
  return <StickerIcon name={STACK_ICONS[icon] ?? "spark"} className="size-4" />;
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
                  className="pn-chip"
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
