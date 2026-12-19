import { Text } from "@radix-ui/themes";
import LandingSection from "./common/LandingSection";
import { useTranslations } from "next-intl";

export default function About() {
  const t = useTranslations("About");

  return (
    <LandingSection title={t("title")}>
      <Text size={"2"} color="gray">
        {t("aboutMe")}
      </Text>
    </LandingSection>
  );
}
