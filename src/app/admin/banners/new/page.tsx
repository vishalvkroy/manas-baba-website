import { requireAdmin, todayIST } from "@/lib/admin";
import { AdminTop, SetupNote } from "../../ui";
import { BannerForm } from "../BannerForm";
import { PLACES, bannerEvents } from "../data";
import { adminT } from "../../lang";

export default async function NewBanner() {
  const t = await adminT();
  await requireAdmin();
  return (
    <main className="mx-auto max-w-xl px-4 pb-16">
      <AdminTop title={t("➕ नया बैनर")} back="/admin/banners" />
      <SetupNote />
      <BannerForm events={await bannerEvents(todayIST())} places={PLACES} />
    </main>
  );
}
