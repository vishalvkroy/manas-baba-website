import { requireAdmin } from "@/lib/admin";
import { AdminTop, SetupNote } from "../../ui";
import { VIDEO_KINDS, pickEvents } from "../../media-data";
import { VideoForm } from "../VideoForm";
import { kathaChoices } from "../data";
import { adminT } from "../../lang";

export default async function NewVideo() {
  const t = await adminT();
  await requireAdmin();
  return (
    <main className="mx-auto max-w-xl px-4 pb-16">
      <AdminTop title={t("➕ वीडियो जोड़ें")} back="/admin/videos" />
      <SetupNote />
      <VideoForm events={await pickEvents()} kinds={VIDEO_KINDS} kathas={kathaChoices()} />
    </main>
  );
}
