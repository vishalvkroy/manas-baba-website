import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";
import { SevaPage } from "../SevaPage";

const intro = {
  hi: "मानव सेवा, शिक्षा-संस्कार एवं सनातन धर्म प्रचार के सभी प्रकल्प।",
  en: "All projects for human service, education and sanskar, and Sanatan Dharma prachar.",
};

export async function generateMetadata() {
  const locale = await getLocale();
  return pageMetadata({ locale, path: "/seva", title: getDictionary(locale).nav.seva, description: intro[locale] });
}

export default async function SevaRoute() {
  const locale = await getLocale();
  return <SevaPage locale={locale} group="seva" path="/seva" title={getDictionary(locale).nav.seva} intro={intro[locale]} />;
}
