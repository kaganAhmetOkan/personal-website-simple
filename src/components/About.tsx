import { Section, Flex, Heading, Text } from "@radix-ui/themes";

export default function About() {
  return (
    <Section size={"2"}>
      <Flex direction={"column"} gap={"6"}>
        <Heading size={"3"} weight={"regular"}>
          About
        </Heading>
        <Text size={"2"} color="gray">
          {/* BUG: this text does not use the default font (geist) */}
          I'm a dedicated software developer─prompt engineer with 3+ years of
          experience in making web and desktop applications using libraries such
          as React, Next.js, Tauri, TypeScript and more.
        </Text>
      </Flex>
    </Section>
  );
}
