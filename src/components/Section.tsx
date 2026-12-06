import { Divider, Eyebrow } from "./Ornament";

type Tone = "plain" | "warm" | "dark";
const tones: Record<Tone, string> = {
  plain: "",
  warm: "bg-paper-2 grain",
  dark: "section-dark text-paper",
};

/**
 * Page section with an editorial header. `align="left"` puts the header beside a hairline,
 * as in a magazine; the default centres it.
 */
export function Section({ id, eyebrow, title, intro, children, tone = "plain", wide = false, align = "center", action }: {
  id?: string; eyebrow?: string; title: string; intro?: string; children: React.ReactNode; tone?: Tone; wide?: boolean;
  align?: "center" | "left";
  /** Optional link shown at the end of a left-aligned header, e.g. "All events →". */
  action?: React.ReactNode;
}) {
  const dark = tone === "dark";
  const left = align === "left";
  return (
    <section id={id} className={`relative isolate scroll-mt-20 overflow-hidden ${tones[tone]}`} aria-labelledby={id && `${id}-h`}>
      <div className={`mx-auto px-4 py-16 sm:py-24 ${wide ? "max-w-7xl" : "max-w-6xl"}`}>
        <header className={`reveal mb-10 sm:mb-14 ${left ? "flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-b border-gold/40 pb-6" : "text-center"}`}>
          <div className={left ? "max-w-2xl" : ""}>
            {eyebrow && <Eyebrow className={left ? "mb-3 justify-start" : "mb-3"}>{eyebrow}</Eyebrow>}
            <h2 id={id && `${id}-h`} className={`h-section ${dark ? "text-paper" : "text-accent"}`}>{title}</h2>
            {!left && <div className="mt-4"><Divider /></div>}
            {intro && <p className={`mt-4 text-lg ${left ? "" : "mx-auto max-w-2xl"} ${dark ? "text-paper/75" : "text-ink-soft"}`}>{intro}</p>}
          </div>
          {left && action}
        </header>
        {children}
      </div>
    </section>
  );
}

/** Inner-page header: ivory, editorial, with a gold rule. Every page opens in the same voice. */
export function PageHeader({ eyebrow, title, intro, children }: { eyebrow?: string; title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <div className="grain relative isolate overflow-hidden border-b border-gold/40 bg-paper-2">
      <div className="mx-auto max-w-6xl px-4 pb-14 pt-8 sm:pb-20 sm:pt-12">
        <div className="text-ink-soft [&_a:hover]:text-brand">{children}</div>
        <div className="mt-8 max-w-3xl">
          {eyebrow && <Eyebrow className="enter mb-4 justify-start">{eyebrow}</Eyebrow>}
          <h1 className="h-display enter text-accent" style={{ "--i": 1 } as React.CSSProperties}>{title}</h1>
          {intro && <p className="enter prose-measure mt-5 text-lg text-ink-soft sm:text-xl" style={{ "--i": 2 } as React.CSSProperties}>{intro}</p>}
        </div>
      </div>
      <Divider className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-paper-2 px-2" />
    </div>
  );
}
