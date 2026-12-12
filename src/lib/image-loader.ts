// next/image loader. Bundled photos -> pre-sized WebP static files (scripts/resize-images.mjs);
// Sanity photos -> Sanity's own image CDN; anything else (YouTube thumbnails) as is.
// No request goes through /_next/image, so images never invoke the Worker.
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("https://cdn.sanity.io/")) return `${src}${src.includes("?") ? "&" : "?"}w=${width}&q=${quality ?? 70}&auto=format&fit=max`;
  if (process.env.NODE_ENV === "production" && /^\/_next\/static\/media\/.+\.(jpe?g|png)$/i.test(src)) return src.replace(/\.(jpe?g|png)$/i, `.${width}.webp`);
  return src;
}
