import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { cleanId, cmsConfigured } from "@/lib/cms";
import { AdminTop } from "../../ui";
import { adminMessage, pickEvents } from "../../media-data";
import { MessageForm } from "../MessageForm";
import { adminT } from "../../lang";

export default async function EditMessage({ params }: { params: Promise<{ id: string }> }) {
  const t = await adminT();
  await requireAdmin();
  const id = cleanId(decodeURIComponent((await params).id));
  const [m, events] = id && cmsConfigured() ? await Promise.all([adminMessage(id), pickEvents()]) : [null, []];
  if (!m) notFound();
  return (
    <main className="mx-auto max-w-xl px-4 pb-16">
      <AdminTop title={t("✏️ संदेश बदलें")} back="/admin/messages" />
      <MessageForm m={m} events={events} />
    </main>
  );
}
