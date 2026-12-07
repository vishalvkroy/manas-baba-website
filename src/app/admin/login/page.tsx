import { redirect } from "next/navigation";
import { adminConfigured, isAdmin } from "@/lib/admin";
import { LoginForm } from "./LoginForm";

export default async function AdminLogin() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-4">
      <p className="kicker text-gold-ink">कार्यालय</p>
      <h1 className="mt-1 text-2xl font-semibold text-accent">कथा बुकिंग अनुरोध</h1>
      {adminConfigured() ? (
        <LoginForm />
      ) : (
        <p className="mt-6 rounded-md border border-line bg-card p-4 text-sm">
          डैशबोर्ड अभी चालू नहीं है: Cloudflare में <code>ADMIN_PASSWORD</code> secret जोड़ें।
        </p>
      )}
    </main>
  );
}
