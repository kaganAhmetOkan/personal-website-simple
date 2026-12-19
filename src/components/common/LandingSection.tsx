import { Section, Flex, Heading } from "@radix-ui/themes";
import type { PropsWithChildren } from "react";

type LandingSectionProps = PropsWithChildren<{
  title?: string;
}>;

export default function LandingSection({
  children,
  title,
}: LandingSectionProps) {
  return (
    <Section size={"2"}>
      <Flex direction={"column"} gap={"5"}>
        {title && (
          <Heading size={"3"} weight={"regular"}>
            {title}
          </Heading>
        )}
        {children}
      </Flex>
    </Section>
  );
}
