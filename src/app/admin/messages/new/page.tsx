import { requireAdmin } from "@/lib/admin";
import { AdminTop, SetupNote } from "../../ui";
import { pickEvents } from "../../media-data";
import { MessageForm } from "../MessageForm";

export default async function NewMessage() {
  await requireAdmin();
  return (
    <main className="mx-auto max-w-xl px-4 pb-16">
      <AdminTop title="➕ नया संदेश" back="/admin/messages" />
      <SetupNote />
      <MessageForm events={await pickEvents()} />
    </main>
  );
}
