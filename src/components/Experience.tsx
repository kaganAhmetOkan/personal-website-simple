import { Section, Flex, Heading, Text, DataList, Link } from "@radix-ui/themes";
import NextLink from "next/link";
import { experience } from "@/content/experience";

export default function Experience() {
  return (
    <Section size={"2"}>
      <Flex direction={"column"} gap={"6"}>
        <Heading size={"3"} weight={"regular"}>
          Work Experience
        </Heading>
        <DataList.Root>
          {experience.map((item) => (
            <DataList.Item key={item.duration + item.title}>
              <DataList.Label>{item.duration}</DataList.Label>
              <DataList.Value>
                <Flex direction={"column"} gap={"1"}>
                  <Link asChild highContrast color="gray">
                    <NextLink href={item.href} target="_blank">
                      {item.title}
                    </NextLink>
                  </Link>
                  <Text color="gray">{item.location}</Text>
                </Flex>
              </DataList.Value>
            </DataList.Item>
          ))}
        </DataList.Root>
      </Flex>
    </Section>
  );
}
