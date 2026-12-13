import { requireAdmin, todayIST } from "@/lib/admin";
import { AdminTop, SetupNote } from "../../ui";
import { BannerForm } from "../BannerForm";
import { PLACES, bannerEvents } from "../data";

export default async function NewBanner() {
  await requireAdmin();
  return (
    <main className="mx-auto max-w-xl px-4 pb-16">
      <AdminTop title="➕ नया बैनर" back="/admin/banners" />
      <SetupNote />
      <BannerForm events={await bannerEvents(todayIST())} places={PLACES} />
    </main>
  );
}
