import { Divider, Eyebrow, Mandala } from "./Ornament";

type Tone = "plain" | "warm" | "dark";
const tones: Record<Tone, string> = {
  plain: "",
  warm: "bg-paper-2 grain",
  dark: "section-dark text-paper",
};

export function Section({ id, eyebrow, title, intro, children, tone = "plain", wide = false }: {
  id?: string; eyebrow?: string; title: string; intro?: string; children: React.ReactNode; tone?: Tone; wide?: boolean;
}) {
  const dark = tone === "dark";
  return (
    <section id={id} className={`relative isolate overflow-hidden ${tones[tone]}`} aria-labelledby={id && `${id}-h`}>
      {dark && <Mandala className="pointer-events-none absolute -right-40 -top-40 -z-10 w-[36rem] text-gold/10" />}
      <div className={`mx-auto px-4 py-16 sm:py-24 ${wide ? "max-w-7xl" : "max-w-6xl"}`}>
        <header className="reveal mb-10 text-center sm:mb-14">
          {eyebrow && <Eyebrow className="mb-3">{eyebrow}</Eyebrow>}
          <h2 id={id && `${id}-h`} className={`h-section ${dark ? "text-paper" : "text-accent"}`}>{title}</h2>
          <div className="mt-3"><Divider /></div>
          {intro && <p className={`mx-auto mt-4 max-w-2xl text-lg ${dark ? "text-paper/75" : "text-ink-soft"}`}>{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

/** Inner-page header in the hero's dusk palette, so every page opens in the same voice. */
export function PageHeader({ eyebrow, title, intro, children }: { eyebrow?: string; title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <>
    <div className="section-dark relative isolate overflow-hidden text-paper">
      <Mandala className="mandala-spin pointer-events-none absolute left-1/2 top-1/2 -z-10 w-[44rem] -translate-x-1/2 -translate-y-1/2 text-gold/15" />
      <div className="mx-auto max-w-4xl px-4 pb-16 pt-10 text-center sm:pt-14">
        <div className="[&_a]:text-paper/70 [&_a:hover]:text-gold [&_nav]:text-paper/60">{children}</div>
        {eyebrow && <Eyebrow className="mb-3">{eyebrow}</Eyebrow>}
        <h1 className="h-display">{title}</h1>
        <div className="mt-4"><Divider /></div>
        {intro && <p className="mx-auto mt-5 max-w-2xl text-lg text-paper/80">{intro}</p>}
      </div>
    </div>
    <div className="toran-down" aria-hidden />
    </>
  );
}
