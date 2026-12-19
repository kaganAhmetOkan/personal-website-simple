import LandingSection from "./common/LandingSection";
import LandingDataList from "./common/LandingDataList";
import { contacts } from "@/content/contacts";
import { useTranslations } from "next-intl";

export default function Contact() {
  const t = useTranslations("Contact");

  return (
    <LandingSection title={t("title")}>
      <LandingDataList data={contacts} />
    </LandingSection>
  );
}
