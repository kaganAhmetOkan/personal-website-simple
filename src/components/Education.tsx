import LandingSection from "./common/LandingSection";
import LandingDataList from "./common/LandingDataList";
import { education } from "@/content/education";
import { useTranslations } from "next-intl";

export default function Education() {
  const t = useTranslations("Education");

  return (
    <LandingSection title={t("title")}>
      <LandingDataList data={education} />
    </LandingSection>
  );
}
