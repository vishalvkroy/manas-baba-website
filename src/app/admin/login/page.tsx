import { redirect } from "next/navigation";
import { adminConfigured, isAdmin } from "@/lib/admin";
import { LoginForm } from "./LoginForm";
import { LangToggle } from "../LangProvider";
import { adminT } from "../lang";

export default async function AdminLogin() {
  const t = await adminT();
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-4">
      <div className="absolute right-4 top-4"><LangToggle /></div>
      <p className="kicker text-gold-ink">{t("कार्यालय")}</p>
      <h1 className="mt-1 text-2xl font-semibold text-accent">{t("कथा बुकिंग अनुरोध")}</h1>
      {adminConfigured() ? (
        <LoginForm />
      ) : (
        <p className="mt-6 rounded-md border border-line bg-card p-4 text-sm">
          {t("डैशबोर्ड अभी चालू नहीं है: Cloudflare में ADMIN_PASSWORD secret जोड़ें।")}
        </p>
      )}
    </main>
  );
}
