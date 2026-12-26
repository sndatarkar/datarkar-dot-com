import type { Block, ListItem, RichText } from "@/lib/blog";

function Rich({ text }: { text: RichText }) {
  if (typeof text === "string") return text;
  return text.map((node, i) => {
    if (typeof node === "string") return node;
    if (node.t === "a" && "href" in node)
      return (
        <a key={i} href={node.href} className="underline decoration-[#FE5100] decoration-2 underline-offset-2">
          {node.text}
        </a>
      );
    if (node.t === "b") return <strong key={i} className="font-semibold">{node.text}</strong>;
    if (node.t === "i") return <em key={i}>{node.text}</em>;
    return node.text ?? null;
  });
}

const itemText = (item: ListItem) => (typeof item === "object" && !Array.isArray(item) ? item.text : item);

const CALLOUT_COLORS: Record<string, string> = { accent: "#FE5100", info: "#269CEF", tip: "#4AB765", warning: "#FFCC1C" };

/** Renders a ported post body. Long-form measure (~68ch), Poppins body, Bricolage headings. */
export function PostBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="mx-auto max-w-[68ch] text-[16.5px] leading-[1.75] text-[var(--foreground)]">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "lead":
            return (
              <p key={i} className="mb-6 text-[19px] leading-[1.6] text-[var(--foreground)]">
                <Rich text={b.text} />
              </p>
            );
          case "p":
            return (
              <p key={i} className="mb-5 text-[var(--foreground)]/90">
                <Rich text={b.text} />
              </p>
            );
          case "h2":
            return (
              <h2 key={i} className="font-display mb-3 mt-10 text-[24px] leading-tight">
                {b.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="font-display mb-2 mt-7 text-[19px] leading-snug">
                {b.text}
              </h3>
            );
          case "ul":
          case "ol": {
            const List = b.type;
            return (
              <List key={i} className={`mb-5 space-y-1.5 pl-6 ${b.type === "ul" ? "list-disc" : "list-decimal"} marker:text-[#FE5100]`}>
                {b.items.map((item, j) => (
                  <li key={j}>
                    <Rich text={itemText(item)} />
                    {typeof item === "object" && !Array.isArray(item) && (
                      <ul className="mt-1.5 list-disc space-y-1 pl-5">
                        {item.items.map((sub, k) => (
                          <li key={k}>
                            <Rich text={sub} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </List>
            );
          }
          case "quote":
            return (
              <blockquote key={i} className="font-display my-7 border-l-[3px] border-[#FE5100] pl-5 text-[20px] leading-snug">
                <Rich text={b.text} />
                {b.cite && <footer className="mt-2 font-sans text-[13px] text-[var(--muted-foreground)]">— {b.cite}</footer>}
              </blockquote>
            );
          case "callout":
            return (
              <aside
                key={i}
                className="my-6 rounded-[var(--radius-card)] border-[1.5px] border-[var(--ink)] bg-[var(--card)] px-4 py-3.5"
                style={{ borderLeftWidth: 6, borderLeftColor: CALLOUT_COLORS[b.variant ?? ""] ?? "var(--ink)" }}
              >
                {b.title && <p className="font-display mb-1 text-[16px]">{b.title}</p>}
                <p className="text-[15px] leading-[1.65] text-[var(--foreground)]/90">
                  <Rich text={b.text} />
                </p>
              </aside>
            );
          case "table":
            // Cells wrap so 2–3 columns fit a phone; the box scrolls only on very narrow screens.
            return (
              <div key={i} className="mb-5 overflow-x-auto rounded-[var(--radius-card)] border-[1.5px] border-[var(--ink)] bg-[var(--card)]">
                <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5] sm:text-[15px]">
                  <caption className="sr-only">{b.caption}</caption>
                  <thead>
                    <tr className="border-b-[1.5px] border-[var(--ink)]">
                      {b.head.map((cell, j) => (
                        <th key={j} scope="col" className="px-2.5 py-2.5 align-bottom font-semibold sm:px-4">
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {b.rows.map((row, j) => (
                      <tr key={j}>
                        {row.map((cell, k) => {
                          const Cell = k === 0 ? "th" : "td";
                          return (
                            <Cell key={k} scope={k === 0 ? "row" : undefined} className="px-2.5 py-2.5 align-top font-normal sm:px-4">
                              <Rich text={cell} />
                            </Cell>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
