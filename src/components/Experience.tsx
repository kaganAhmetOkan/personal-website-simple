import { draftMode } from "next/headers";
import LandingSection from "./common/LandingSection";
import LandingDataList from "./common/LandingDataList";
import { getExperience } from "@/lib/contentful/queries";
import { getLocale, getTranslations } from "next-intl/server";

export default async function Experience() {
  const t = await getTranslations("Experience");
  const locale = await getLocale();
  const { isEnabled } = await draftMode();
  const experience = await getExperience(locale, isEnabled);

  return (
    <LandingSection title={t("title")}>
      <LandingDataList data={experience} />
    </LandingSection>
  );
}
