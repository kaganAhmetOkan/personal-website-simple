import { draftMode } from "next/headers";
import LandingSection from "./common/LandingSection";
import LandingDataList from "./common/LandingDataList";
import { getProjects } from "@/lib/contentful/queries";
import { getLocale, getTranslations } from "next-intl/server";

export default async function Projects() {
  const t = await getTranslations("Projects");
  const locale = await getLocale();
  const { isEnabled } = await draftMode();
  const projects = await getProjects(locale, isEnabled);

  return (
    <LandingSection title={t("title")}>
      <LandingDataList data={projects} />
    </LandingSection>
  );
}
