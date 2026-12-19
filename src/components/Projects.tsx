import LandingSection from "./common/LandingSection";
import LandingDataList from "./common/LandingDataList";
import { projects } from "@/content/projects";
import { useTranslations } from "next-intl";

export default function Projects() {
  const t = useTranslations("Projects");

  return (
    <LandingSection title={t("title")}>
      <LandingDataList data={projects} />
    </LandingSection>
  );
}
