import { Text } from "@radix-ui/themes";
import LandingSection from "./common/LandingSection";

export default function About() {
  return (
    <LandingSection title="About">
      <Text size={"2"} color="gray">
        {/* BUG: this text does not use the default font (geist) */}
        I'm a dedicated software developer─prompt engineer with 3+ years of
        experience in making web and desktop applications using libraries such
        as React, Next.js, Tauri, TypeScript and more.
      </Text>
    </LandingSection>
  );
}
