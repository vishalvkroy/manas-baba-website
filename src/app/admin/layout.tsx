import type { Metadata, Viewport } from "next";
import { DM_Sans, Mukta } from "next/font/google";
import "../globals.css";

const body = DM_Sans({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-body", display: "swap" });
const deva = Mukta({ subsets: ["devanagari"], weight: ["400", "600"], variable: "--font-deva", display: "swap" });

export const metadata: Metadata = {
  title: "कथा बुकिंग • कार्यालय",
  robots: { index: false, follow: false, nocache: true },
};
export const viewport: Viewport = { themeColor: "#542b2a", width: "device-width", initialScale: 1 };
export const dynamic = "force-dynamic";

/** Office dashboard: its own root layout, without the public header, footer or analytics. */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi-IN" className={`${body.variable} ${deva.variable}`}>
      <body className="min-h-dvh bg-paper font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
