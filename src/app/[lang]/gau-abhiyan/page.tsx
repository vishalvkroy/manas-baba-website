import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";
import { SevaPage } from "../SevaPage";

const intro = {
  hi: "गौ माता राष्ट्रमाता अभियान, गौ सेवा एवं गौ सम्मान: गौ माता के संरक्षण एवं सम्मान हेतु महाराज जी का संकल्प।",
  en: "Gau Mata Rashtramata Abhiyan, gau seva and gau samman: Maharaj ji's resolve to protect and honour Gau Mata.",
};

export async function generateMetadata() {
  const locale = await getLocale();
  return pageMetadata({ locale, path: "/gau-abhiyan", title: getDictionary(locale).nav.gau, description: intro[locale] });
}

export default async function Gau() {
  const locale = await getLocale();
  return <SevaPage locale={locale} group="gau" path="/gau-abhiyan" title={locale === "hi" ? "गौ माता राष्ट्रमाता अभियान" : "Gau Mata Rashtramata Abhiyan"} intro={intro[locale]} />;
}
