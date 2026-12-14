import { requireAdmin } from "@/lib/admin";
import { AdminTop, SetupNote } from "../../ui";
import { EventForm } from "../EventForm";
import { kathaOpts, stateOpts } from "../data";
import { adminT } from "../../lang";


export default async function NewEvent() {
  const t = await adminT();
  await requireAdmin();
  return (
    <main className="mx-auto max-w-4xl px-4 pb-16">
      <AdminTop title={t("➕ नया कार्यक्रम")} back="/admin/events" />
      <SetupNote />
      <EventForm kathas={kathaOpts()} states={stateOpts()} />
    </main>
  );
}
