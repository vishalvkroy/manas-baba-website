import Image from "next/image";
import { t, type Locale } from "@/i18n/config";
import type { Photo } from "@/content/photos";

/**
 * Masonry via CSS columns: no JS, no layout library, and each photo keeps its own shape.
 * Every tile links to the full image, so tapping works with JS off and on any phone.
 */
export function Gallery({ locale, items, searchable = false }: { locale: Locale; items: Photo[]; searchable?: boolean }) {
  return (
    <ul className="columns-2 gap-3 sm:columns-3 lg:columns-4 [&>li]:mb-3">
      {items.map((ph, i) => (
        <li key={ph.src.src} className="break-inside-avoid" {...(searchable && { "data-cat": `photo:${ph.kind}`, "data-q": `${ph.alt.hi} ${ph.alt.en ?? ""}`.toLowerCase() })}>
          <a href={ph.src.src} className="group block overflow-hidden rounded-xl border border-line bg-card" target="_blank" rel="noopener">
            <Image
              src={ph.src} alt={t(ph.alt, locale)} placeholder="blur"
              sizes="(min-width: 1024px) 280px, (min-width: 640px) 33vw, 50vw"
              // The first row is likely above the fold on desktop; the rest load lazily.
              loading={i < 4 ? "eager" : "lazy"}
              className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
