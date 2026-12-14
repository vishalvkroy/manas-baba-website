import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { cleanId, cmsConfigured } from "@/lib/cms";
import { AdminTop } from "../../ui";
import { VIDEO_KINDS, adminVideo, pickEvents } from "../../media-data";
import { VideoForm } from "../VideoForm";
import { kathaChoices } from "../data";
import { adminT } from "../../lang";

export default async function EditVideo({ params }: { params: Promise<{ id: string }> }) {
  const t = await adminT();
  await requireAdmin();
  const id = cleanId(decodeURIComponent((await params).id));
  const [v, events] = id && cmsConfigured() ? await Promise.all([adminVideo(id), pickEvents()]) : [null, []];
  if (!v) notFound();
  return (
    <main className="mx-auto max-w-xl px-4 pb-16">
      <AdminTop title={t("✏️ वीडियो बदलें")} back="/admin/videos" />
      <VideoForm v={v} events={events} kinds={VIDEO_KINDS} kathas={kathaChoices()} />
    </main>
  );
}
