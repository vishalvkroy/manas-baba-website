import type { PostBlock } from "@/content/blog";
import { timeZones } from "@/content/blog";

/** Renders one article section: paragraphs, a list, a table, or the IST offset table. */
export function PostSection({ b }: { b: PostBlock }) {
  const table = b.tz ? { head: ["City", "Standard time", "Summer time"], rows: timeZones, note: "*Houston uses Central time, Edmonton Mountain time. Clock-change dates vary by country." } : b.table;
  return (
    <section>
      <h2 className="font-display text-3xl text-accent">{b.h}</h2>
      {b.p?.map((x) => <p key={x} className="mt-4">{x}</p>)}
      {b.list && (
        <ul className="mt-4 space-y-2">
          {b.list.map((x) => <li key={x} className="flex gap-3"><span className="mt-1 text-gold" aria-hidden>✦</span><span>{x}</span></li>)}
        </ul>
      )}
      {table && (
        <div className="mt-5 overflow-x-auto rounded-xl border border-line bg-card">
          <table className="w-full border-collapse text-left text-base">
            <thead className="bg-paper-2 text-accent">
              <tr>{table.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-line">
              {table.rows.map((r) => (
                <tr key={r.join("|")}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row" className="px-4 py-3 font-semibold">{c}</th> : <td key={i} className="px-4 py-3">{c}</td>))}</tr>
              ))}
            </tbody>
          </table>
          {table.note && <p className="border-t border-line px-4 py-3 text-sm text-ink-soft">{table.note}</p>}
        </div>
      )}
    </section>
  );
}
