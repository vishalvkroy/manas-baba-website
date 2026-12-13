import "server-only";

/*
 * Pages are prebuilt for speed, so a content change goes live by rebuilding the site. Saving in the
 * admin panel starts the deploy workflow on GitHub (Worker secret GH_DEPLOY_TOKEN: a fine-grained
 * token for this repository with Actions read and write only). Deploys queue, so several saves in
 * a row end in one up-to-date build.
 */
const REPO = "vishalvkroy/manas-baba-website";
const WORKFLOW = "cloudflare-deploy.yml";
const ref = () => process.env.DEPLOY_REF || "main";
const gh = (path: string, init: RequestInit = {}) =>
  fetch(`https://api.github.com/repos/${REPO}${path}`, {
    ...init,
    headers: {
      authorization: `Bearer ${process.env.GH_DEPLOY_TOKEN}`,
      accept: "application/vnd.github+json",
      "user-agent": "manas-admin",
      ...(init.headers ?? {}),
    },
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });

export const publishConfigured = () => Boolean(process.env.GH_DEPLOY_TOKEN);

/** Starts a rebuild. Never throws: the content is already saved, the site just updates later. */
export async function publishSite() {
  if (!publishConfigured()) return false;
  try {
    const res = await gh(`/actions/workflows/${WORKFLOW}/dispatches`, { method: "POST", body: JSON.stringify({ ref: ref() }) });
    if (!res.ok) console.error("[publish] dispatch failed", res.status, (await res.text()).slice(0, 200));
    return res.ok;
  } catch (err) {
    console.error("[publish] dispatch failed", err);
    return false;
  }
}

export type PublishState = "busy" | "done" | "failed" | "unknown";
/** State of the latest site build, for the status chip in the admin header. */
export async function publishState(): Promise<PublishState> {
  if (!publishConfigured()) return "unknown";
  try {
    const res = await gh(`/actions/workflows/${WORKFLOW}/runs?branch=${encodeURIComponent(ref())}&per_page=1`);
    if (!res.ok) return "unknown";
    const run = ((await res.json()) as { workflow_runs: { status: string; conclusion: string | null }[] }).workflow_runs[0];
    if (!run) return "unknown";
    if (run.status !== "completed") return "busy";
    return run.conclusion === "success" ? "done" : "failed";
  } catch {
    return "unknown";
  }
}
