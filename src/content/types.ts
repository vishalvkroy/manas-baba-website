import type { StaticImageData } from "next/image";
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
  /** Shown first on the home and events pages while it is upcoming. */
  featured?: boolean;
  /** One or two lines about this particular event. */
  summary?: L10n;
  /** The organiser's printed poster, statically imported so Next sizes and optimises it. */
  poster?: { src: StaticImageData; alt: L10n };
  /** Programme in order: special days first, then the daily routine. */
  programme?: {
    when: L10n;
    what: L10n;
    /** ISO date when this happens on one day only; omit for every day of the event. */
    on?: string;
    /** IST "HH:MM", used to order the day-by-day schedule. */
    at?: string;
  }[];
  /** Other saints or guests on the programme besides Maharaj ji. */
  guests?: { name: L10n; role: L10n }[];
  /** Organiser's mobile for local enquiries, digits with country code (e.g. 916202721229). */
  contact?: string;
  /** First session of the day, IST "HH:MM", for calendar and search data. */
  startTime?: string;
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
  /** Optional until the office confirms; hidden when unset. */
  email?: string;
  address: L10n;
  upi?: string;
  social: { youtube?: string; facebook?: string; instagram?: string };
};
