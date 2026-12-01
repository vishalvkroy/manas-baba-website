import type { L10n } from "@/i18n/config";

/**
 * Content shapes. They mirror the Sanity schemas planned for the CMS, so swapping
 * the local data in src/content/data.ts for Sanity queries only touches src/lib/content.ts.
 */
export type Katha = {
  slug: string;
  name: L10n;
  summary: L10n;
  body: L10n[];
  days: number;
  schedule: L10n;
  arrangements: L10n[];
};

export type State = { slug: string; name: L10n };

export type KathaEvent = {
  slug: string;
  katha: Katha["slug"];
  title: L10n;
  state: State["slug"];
  city: L10n;
  venue: L10n;
  start: string; // ISO date, IST
  end: string;
  time: L10n;
  organiser?: L10n;
  liveUrl?: string;
};

export type Seva = { slug: string; group: "gau" | "seva"; name: L10n; summary: L10n; points: L10n[] };

export type Video = { youtubeId: string; title: L10n; katha?: Katha["slug"] };

export type Profile = {
  name: L10n;
  shortBio: L10n;
  bio: L10n[];
  mission: L10n[];
  phone: string;
  whatsapp: string;
  email: string;
  address: L10n;
  upi: string;
  social: { youtube?: string; facebook?: string; instagram?: string };
};
