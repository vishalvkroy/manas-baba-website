import { ImageResponse } from "next/og";

export const alt = "Bal Vyas Manas Ji Maharaj";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default share image (WhatsApp, Facebook). Latin text only: the OG renderer has no Devanagari font bundled. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#fff8ee,#fdecd3)", color: "#8a1c1c" }}>
        <div style={{ width: 120, height: 6, background: "#b7791f", borderRadius: 3 }} />
        <div style={{ fontSize: 76, fontWeight: 700, marginTop: 36 }}>Bal Vyas Manas Ji Maharaj</div>
        <div style={{ fontSize: 34, color: "#c2410c", marginTop: 20 }}>Shri Ram Katha • Shrimad Bhagwat Katha • Gau Seva</div>
        <div style={{ width: 120, height: 6, background: "#b7791f", borderRadius: 3, marginTop: 36 }} />
      </div>
    ),
    size,
  );
}
