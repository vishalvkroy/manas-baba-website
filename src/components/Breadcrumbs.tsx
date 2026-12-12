import Link from "@/components/Link";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { abs } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

type Crumb = { name: string; path: string };

export function Breadcrumbs({ locale, items }: { locale: Locale; items: Crumb[] }) {
  const all = [{ name: getDictionary(locale).breadcrumbHome, path: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-sm text-ink-soft">
      <ol className="flex flex-wrap justify-center gap-1">
        {all.map((c, i) => (
          <li key={c.path} className="flex items-center gap-1">
            {i > 0 && <span aria-hidden>›</span>}
            {i === all.length - 1 ? (
              <span aria-current="page">{c.name}</span>
            ) : (
              <Link href={localePath(locale, c.path)} className="hover:text-brand">{c.name}</Link>
            )}
          </li>
        ))}
      </ol>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(localePath(locale, c.path)) })),
        }}
      />
    </nav>
  );
}
