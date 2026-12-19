import { Flex, Avatar, Heading } from "@radix-ui/themes";
import LandingSection from "./common/LandingSection";
import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("Hero");

  return (
    <LandingSection>
      <Flex direction={"row"} gap={"4"} align={"center"}>
        <Avatar src={"/me.jpg"} fallback="K" radius="full" size={"6"} />
        <Flex direction={"column"} gap={"2"}>
          <Heading size={"5"} weight={"regular"}>
            Kağan Ahmet Okan
          </Heading>
          <Heading size={"2"} weight={"regular"} color="gray">
            {t("title")}
          </Heading>
        </Flex>
      </Flex>
    </LandingSection>
  );
}
