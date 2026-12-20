import { draftMode } from "next/headers";
import LandingSection from "./common/LandingSection";
import LandingDataList from "./common/LandingDataList";
import { getEducation } from "@/lib/contentful/queries";
import { getLocale, getTranslations } from "next-intl/server";

export default async function Education() {
  const t = await getTranslations("Education");
  const locale = await getLocale();
  const { isEnabled } = await draftMode();
  const education = await getEducation(locale, isEnabled);

  return (
    <LandingSection title={t("title")}>
      <LandingDataList data={education} />
    </LandingSection>
  );
}
