import { draftMode } from "next/headers";
import LandingSection from "./common/LandingSection";
import LandingDataList from "./common/LandingDataList";
import { getContacts } from "@/lib/contentful/queries";
import { getLocale, getTranslations } from "next-intl/server";

export default async function Contact() {
  const t = await getTranslations("Contact");
  const locale = await getLocale();
  const { isEnabled } = await draftMode();
  const contacts = await getContacts(locale, isEnabled);

  return (
    <LandingSection title={t("title")}>
      <LandingDataList data={contacts} />
    </LandingSection>
  );
}
