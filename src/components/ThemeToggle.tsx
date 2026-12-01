"use client";

/** Prototype-only switch between the two design directions for the client review. */
export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={() => {
        const el = document.documentElement;
        el.dataset.theme = el.dataset.theme === "ivory" ? "" : "ivory";
      }}
      className="fixed bottom-20 right-3 z-40 rounded-full border border-line bg-card px-3 py-2 text-xs font-semibold shadow md:bottom-4"
    >
      Design A / B
    </button>
  );
}
