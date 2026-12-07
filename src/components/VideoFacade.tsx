"use client";
import { useState } from "react";

/**
 * Shows a YouTube thumbnail and loads the ~1MB player only after a tap.
 * Without an ID it renders a placeholder card.
 */
export function VideoFacade({ id, title, soon }: { id: string; title: string; soon: string }) {
  const [play, setPlay] = useState(false);
  const box = "relative aspect-video w-full overflow-hidden rounded-2xl bg-ink";
  if (!id) {
    return <div className={`${box} flex items-center justify-center p-4 text-center text-paper/80`}>{soon}</div>;
  }
  if (play) {
    return (
      <div className={box}>
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <button type="button" onClick={() => setPlay(true)} className={`${box} group block`} aria-label={title}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static YouTube thumbnail, sized by aspect box */}
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover opacity-90 group-hover:opacity-100" />
      <span className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand text-brand-ink shadow-lg" aria-hidden>
        <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
      </span>
    </button>
  );
}
