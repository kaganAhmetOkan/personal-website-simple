import LandingSection from "./common/LandingSection";
import LandingDataList from "./common/LandingDataList";
import { getContacts } from "@/lib/contentful/queries";
import { getLocale, getTranslations } from "next-intl/server";

export default async function Contact() {
  const t = await getTranslations("Contact");
  const locale = await getLocale();
  const contacts = await getContacts(locale);

  return (
    <LandingSection title={t("title")}>
      <LandingDataList data={contacts} />
    </LandingSection>
  );
}
