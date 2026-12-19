import { Section, Flex, Avatar, Heading } from "@radix-ui/themes";

export default function Hero() {
  return (
    <Section size={"2"}>
      <Flex direction={"row"} gap={"4"} align={"center"}>
        <Avatar src={"/me.jpg"} fallback="K" radius="full" size={"6"} />
        <Flex direction={"column"} gap={"2"}>
          <Heading size={"5"} weight={"regular"}>
            Kağan Ahmet Okan
          </Heading>
          <Heading size={"3"} weight={"regular"} color="gray">
            Software Developer
          </Heading>
        </Flex>
      </Flex>
    </Section>
  );
}
