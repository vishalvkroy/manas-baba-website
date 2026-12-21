import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";
import { SevaPage } from "../SevaPage";

const intro = {
  hi: "बाल व्यास मानस जी महाराज के मानव सेवा, शिक्षा-संस्कार एवं सनातन धर्म प्रचार के प्रकल्प, वृंदावन अनाथाश्रम सेवा (2016–2020) सहित।",
  en: "Bal Vyas Manas Ji Maharaj's projects for human service, education and sanskar, and Sanatan Dharma, including the Vrindavan orphanage (2016–2020).",
};

export async function generateMetadata() {
  const locale = await getLocale();
  return pageMetadata({ locale, path: "/seva", title: getDictionary(locale).nav.seva, description: intro[locale] });
}

export default async function SevaRoute() {
  const locale = await getLocale();
  return <SevaPage locale={locale} group="seva" path="/seva" title={getDictionary(locale).nav.seva} intro={intro[locale]} />;
}
