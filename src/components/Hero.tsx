"use client";

import { useEffect, useState, useTransition } from "react";
import {
  Flex,
  Avatar,
  Heading,
  IconButton,
  Button,
  Link,
  Badge,
} from "@radix-ui/themes";
import { MoonIcon, SunIcon, GlobeIcon } from "@radix-ui/react-icons";
import { useLocale, useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import LandingSection from "./common/LandingSection";
import { usePathname, useRouter } from "@/lib/navigation";

export default function Hero() {
  const t = useTranslations("Hero");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  function toggleTheme() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  function toggleLocale() {
    startTransition(() => {
      router.replace(pathname, { locale: locale === "en" ? "tr" : "en" });
    });
  }

  return (
    <LandingSection>
      <Flex direction={"row"} gap={"4"} align={"center"} justify={"between"}>
        <Flex direction={"row"} gap={"4"} align={"center"}>
          <Avatar src={"/me.jpg"} fallback="K" radius="full" size={"6"} />
          <Flex direction={"column"} gap={"1"}>
            <Heading size={"5"} weight={"regular"}>
              Kağan Ahmet Okan
            </Heading>
            <Heading size={"2"} weight={"regular"} color="gray">
              {t("title")}
            </Heading>
            <span>
              <Badge>Ankara, Türkiye</Badge>
            </span>
          </Flex>
        </Flex>
        <Flex gap={"4"} align={"center"}>
          <IconButton
            variant="ghost"
            color="gray"
            highContrast
            size="2"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            disabled={!mounted}
          >
            {mounted && resolvedTheme === "dark" ? <SunIcon /> : <MoonIcon />}
          </IconButton>
          <IconButton
            variant="ghost"
            color="gray"
            highContrast
            size="2"
            onClick={toggleLocale}
            aria-label="Toggle language"
            disabled={isPending}
          >
            <GlobeIcon />
          </IconButton>
        </Flex>
      </Flex>

      <Flex>
        <Button color="gray" variant="soft" asChild>
          <Link
            href={`/${locale}/resume.pdf`}
            target="_blank"
            download={`${t("resume")}_kagan_ahmet_okan.pdf`}
            color="gray"
            underline="none"
          >
            {t("resume")}
          </Link>
        </Button>
      </Flex>
    </LandingSection>
  );
}
