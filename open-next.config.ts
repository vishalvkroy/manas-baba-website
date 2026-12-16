import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import { withRegionalCache } from "@opennextjs/cloudflare/overrides/incremental-cache/regional-cache";
import memoryQueue from "@opennextjs/cloudflare/overrides/queue/memory-queue";
import d1NextTagCache from "@opennextjs/cloudflare/overrides/tag-cache/d1-next-tag-cache";

// Rendered pages live in R2 (bucket manas-next-cache), with a copy in each data centre's free
// Cache API so most visits never touch R2. An admin save expires the "cms" tag (stored in D1
// database manas-next-tags), so the next visit renders fresh content: no rebuild needed.
// Pages still refresh on their own every 5 minutes (revalidate = 300).
export default defineCloudflareConfig({
  incrementalCache: withRegionalCache(r2IncrementalCache, { mode: "long-lived" }),
  tagCache: d1NextTagCache,
  queue: memoryQueue,
  enableCacheInterception: true,
});
