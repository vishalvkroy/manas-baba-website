"use client";

import { useRef, useState } from "react";
import { useT } from "./LangProvider";

/**
 * Photo picker that opens the gallery or camera on a phone and shrinks the photo in the browser
 * (longest side 1600 px, JPEG) before upload, so even 10 MB camera photos send quickly.
 */
export function PhotoInput({ name, onPreview }: { name: string; onPreview?: (url?: string) => void }) {
  const t = useT();
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [picked, setPicked] = useState("");

  async function shrink(file: File) {
    if (!file.type.startsWith("image/")) return;
    setBusy(true);
    try {
      const bmp = await createImageBitmap(file);
      const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(bmp.width * scale);
      canvas.height = Math.round(bmp.height * scale);
      canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.85));
      if (blob && ref.current) {
        const small = new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
        const dt = new DataTransfer();
        dt.items.add(small);
        ref.current.files = dt.files;
        onPreview?.(URL.createObjectURL(small));
        setPicked(`${file.name} (${Math.round(small.size / 1024)} KB)`);
      }
    } catch {
      onPreview?.(URL.createObjectURL(file)); // Older phones: send the original.
      setPicked(file.name);
    } finally {
      setBusy(false);
    }
  }

  return (
    <label className="flex cursor-pointer flex-col items-center gap-1 rounded-xl border-2 border-dashed border-line bg-card p-5 text-center hover:border-brand">
      <span aria-hidden className="text-3xl">📷</span>
      <span className="text-lg font-semibold">{busy ? t("तैयार हो रहा है…") : picked ? t("दूसरी फ़ोटो चुनें") : t("फ़ोटो चुनें")}</span>
      <span className="text-sm text-ink-soft">{picked || t("गैलरी या कैमरे से")}</span>
      <input ref={ref} type="file" name={name} accept="image/jpeg,image/png,image/webp" className="sr-only"
        onChange={(ev) => { const f = ev.target.files?.[0]; if (f) void shrink(f); }} />
    </label>
  );
}
