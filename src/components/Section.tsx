import { Divider } from "./Ornament";

export function Section({ id, title, intro, children, tone = "plain" }: {
  id?: string; title: string; intro?: string; children: React.ReactNode; tone?: "plain" | "warm";
}) {
  return (
    <section id={id} className={tone === "warm" ? "bg-paper-2 grain" : undefined} aria-labelledby={id && `${id}-h`}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <header className="reveal mb-10 text-center">
          <h2 id={id && `${id}-h`} className="h-section text-accent">{title}</h2>
          <div className="mt-3"><Divider /></div>
          {intro && <p className="mx-auto mt-4 max-w-2xl text-ink-soft">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

export function PageHeader({ title, intro, children }: { title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <div className="grain bg-paper-2">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 text-center">
        {children}
        <h1 className="h-display text-accent">{title}</h1>
        <div className="mt-4"><Divider /></div>
        {intro && <p className="mx-auto mt-4 max-w-2xl text-lg text-ink-soft">{intro}</p>}
      </div>
    </div>
  );
}
