import "server-only";
import { kathas } from "@/content/data";

export const kathaChoices = () => kathas.map((k) => ({ value: k.slug, label: k.name.hi, en: k.name.en ?? k.name.hi }));
