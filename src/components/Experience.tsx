import LandingSection from "./common/LandingSection";
import LandingDataList from "./common/LandingDataList";
import { experience } from "@/content/experience";
import { useTranslations } from "next-intl";

export default function Experience() {
  const t = useTranslations("Experience");

  return (
    <LandingSection title={t("title")}>
      <LandingDataList data={experience} />
    </LandingSection>
  );
}
