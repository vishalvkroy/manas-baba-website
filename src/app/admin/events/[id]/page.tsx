import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { cleanId, cmsConfigured } from "@/lib/cms";
import { AdminTop } from "../../ui";
import { EventForm } from "../EventForm";
import { adminEvent, kathaOpts, stateOpts } from "../data";
import { adminT } from "../../lang";

export default async function EditEvent({ params }: { params: Promise<{ id: string }> }) {
  const t = await adminT();
  await requireAdmin();
  const id = cleanId(decodeURIComponent((await params).id));
  const e = id && cmsConfigured() ? await adminEvent(id).catch(() => null) : null;
  if (!e) notFound();
  return (
    <main className="mx-auto max-w-4xl px-4 pb-16">
      <AdminTop title={t("✏️ कार्यक्रम बदलें")} back="/admin/events" />
      <EventForm e={e} kathas={kathaOpts()} states={stateOpts()} />
    </main>
  );
}
