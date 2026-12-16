import "server-only";
import { revalidateTag } from "next/cache";
import { CMS_TAG } from "./sanity";

/**
 * Pages are cached in R2 (see open-next.config.ts). After an admin save, expire every cached Sanity
 * read and every page built from one, so the next visit renders the change. No rebuild needed.
 */
export function publishSite() {
  revalidateTag(CMS_TAG, { expire: 0 });
}
