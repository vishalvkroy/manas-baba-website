import { notFound } from "next/navigation";
import { requireAdmin, todayIST } from "@/lib/admin";
import { cleanId, cmsConfigured } from "@/lib/cms";
import { AdminTop } from "../../ui";
import { BannerForm } from "../BannerForm";
import { PLACES, adminBanner, bannerEvents } from "../data";
import { adminT } from "../../lang";

export default async function EditBanner({ params }: { params: Promise<{ id: string }> }) {
  const t = await adminT();
  await requireAdmin();
  const id = cleanId(decodeURIComponent((await params).id));
  const [b, events] = id && cmsConfigured() ? await Promise.all([adminBanner(id).catch(() => null), bannerEvents(todayIST())]) : [null, []];
  if (!b) notFound();
  return (
    <main className="mx-auto max-w-xl px-4 pb-16">
      <AdminTop title={t("✏️ बैनर बदलें")} back="/admin/banners" />
      <BannerForm b={b} events={events} places={PLACES} />
    </main>
  );
}
