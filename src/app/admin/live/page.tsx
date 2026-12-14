import { nowMs, requireAdmin, todayIST } from "@/lib/admin";
import { cmsConfigured, cmsQuery } from "@/lib/cms";
import { AdminTop, Saved, SetupNote } from "../ui";
import { LiveForm } from "./LiveForm";
import { stopLive } from "./actions";
import { adminT } from "../lang";

type S = { liveNowUrl?: string; liveNowTitle?: string; liveNowUntil?: string; youtube?: string } | null;
const time = (iso: string, loc = "hi-IN") => new Date(iso).toLocaleString(loc, { hour: "numeric", minute: "2-digit", day: "numeric", month: "short", timeZone: "Asia/Kolkata" });

export default async function LiveAdmin({ searchParams }: { searchParams: Promise<{ ok?: string }> }) {
  const t = await adminT();
  await requireAdmin();
  const { ok } = await searchParams;
  const today = todayIST();
  const [s, todays] = cmsConfigured()
    ? await Promise.all([
        cmsQuery<S>(`*[_type == "settings"] | order(_updatedAt desc)[0]{liveNowUrl, liveNowTitle, liveNowUntil, youtube}`).catch(() => null),
        cmsQuery<{ titleHi: string; startTime?: string }[]>(`*[_type == "event" && hidden != true && defined(liveUrl) && start <= $d && end >= $d]{titleHi, startTime}`, { d: today }).catch(() => []),
      ])
    : [null, []];
  const on = s?.liveNowUrl && s.liveNowUntil && Date.parse(s.liveNowUntil) > nowMs();
  const channel = s?.youtube ? `${s.youtube.replace(/\/+$/, "")}/live` : "";
  return (
    <main className="mx-auto max-w-xl px-4 pb-16">
      <AdminTop title={t("🔴 अभी लाइव हैं")} />
      <Saved show={ok === "1"} />
      <SetupNote />
      {todays.length > 0 && (
        <p className="mt-4 rounded-lg border border-line bg-card p-4">
          {t("आज के कार्यक्रम में लाइव लिंक है, इसलिए पट्टी अपने आप दिखेगी:")} {todays.map((e) => `${e.titleHi} (${t("{time} बजे से 4 घंटे").replace("{time}", e.startTime ?? "13:00")})`).join(", ")}{t.en ? "." : "।"}
          {t("अलग समय पर लाइव हों तो नीचे से चालू करें।")}
        </p>
      )}
      {on ? (
        <div className="mt-5 rounded-xl border-2 border-red-700 bg-red-50 p-5">
          <p className="text-lg font-semibold text-red-800">{t("🔴 लाइव पट्टी चालू है")}</p>
          <p className="mt-1 text-ink-soft">{s!.liveNowTitle || t("मानस जी महाराज लाइव")} • {time(s!.liveNowUntil!, t.locale)} {t("तक")}</p>
          <form action={stopLive} className="mt-4"><button className="w-full rounded-xl bg-ink px-5 py-4 text-lg font-semibold text-paper">{t("⏹ लाइव पट्टी बंद करें")}</button></form>
        </div>
      ) : (
        <LiveForm url={channel} />
      )}
      <p className="mt-6 text-sm text-ink-soft">{t("बदलाव वेबसाइट पर लगभग 5 मिनट में दिखता है, इसलिए लाइव शुरू होने से थोड़ा पहले चालू करें।")}</p>
    </main>
  );
}
