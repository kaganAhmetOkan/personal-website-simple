import LandingSection from "./common/LandingSection";
import LandingDataList from "./common/LandingDataList";
import { getProjects } from "@/lib/contentful/queries";
import { getLocale, getTranslations } from "next-intl/server";

export default async function Projects() {
  const t = await getTranslations("Projects");
  const locale = await getLocale();
  const projects = await getProjects(locale);

  return (
    <LandingSection title={t("title")}>
      <LandingDataList data={projects} />
    </LandingSection>
  );
}
