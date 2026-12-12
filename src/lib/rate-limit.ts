import { getCloudflareContext } from "@opennextjs/cloudflare";

type Limiter = { limit(o: { key: string }): Promise<{ success: boolean }> };

/**
 * Cloudflare's Rate Limiting binding (free on every plan; limits in wrangler.jsonc). Counters are shared
 * by all Worker instances in a Cloudflare location, unlike the in-memory throttles, which only see their
 * own instance. Allows the request when the binding is absent (next dev) or errors.
 */
export async function allow(binding: "BOOKING_LIMIT" | "LOGIN_LIMIT", key: string) {
  try {
    const rl = (getCloudflareContext().env as unknown as Record<string, Limiter | undefined>)[binding];
    return rl ? (await rl.limit({ key })).success : true;
  } catch {
    return true;
  }
}
