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
  /** Optional window (ISO datetimes) for the home-page spotlight; defaults to "now until the last day". */
  featureFrom?: string;
  featureUntil?: string;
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
  /** Travel and stay notes confirmed by the organiser. */
  travel?: L10n;
  /** First session of the day, IST "HH:MM", for calendar and search data. */
  startTime?: string;
  /** YouTube ids of the day-wise live streams, day 1 first (past kathas from the channel archive). */
  recordings?: string[];
};

/** A banner or ad scheduled from the Studio ("Banner / ad"). */
export type PromoPlace = "home" | "events" | "strip";
export type Promo = {
  id: string;
  title: L10n;
  text?: L10n;
  image?: StaticImageData;
  /** When set, the banner is about this event and links to its page. */
  eventSlug?: string;
  /** Any URL or tel: link, used when no event is picked. */
  link?: string;
  placement: PromoPlace[];
  showFrom?: string;
  showUntil?: string;
  priority: number;
};

/** A video or written message from Maharaj ji, published from the Studio ("Message / update"). */
export type Message = {
  id: string;
  title: L10n;
  text?: L10n;
  /** Self-hosted video (Sanity CDN) or a YouTube video; at most one is used. */
  videoUrl?: string;
  youtubeId?: string;
  cover?: StaticImageData;
  eventSlug?: string;
  date: string;
  pinHome: boolean;
  showUntil?: string;
};

export type Seva = { slug: string; group: "gau" | "seva"; name: L10n; summary: L10n; points: L10n[] };

export type VideoKind = "katha" | "pravachan" | "bhajan" | "short";
export type Video = { youtubeId: string; title: L10n; katha?: Katha["slug"]; eventSlug?: string; kind?: VideoKind };

export type Scripture = "bhagwat" | "manas" | "gita" | "shiv" | "life";
/** A teaching written in the Studio: a verse, its meaning, and how it applies to life. */
export type Teaching = {
  slug: string; title: L10n; scripture: Scripture; verse?: string; summary: L10n; body: L10n[]; youtubeId?: string; date?: string;
};

export type Profile = {
  name: L10n;
  shortBio: L10n;
  /** Life story in chapters, from the office's parichay (Dec 2026). */
  bio: { title: L10n; year?: string; paras: L10n[] }[];
  honours: L10n[];
  /** His own statement of purpose. */
  aim: L10n;
  mission: L10n[];
  phone: string;
  whatsapp: string;
  /** Optional until the office confirms; hidden when unset. */
  email?: string;
  address: L10n;
  upi?: string;
  /** Name the payment app shows for the UPI ID. */
  upiName?: string;
  social: { youtube?: string; facebook?: string; instagram?: string };
  /** "Live now" switched on in the admin panel: shown until `until` (ISO). */
  liveNow?: { url: string; title: string; until: string };
};
