import { DataList, Link, Text, Flex } from "@radix-ui/themes";
import { Link as NextLink } from "@/lib/navigation";

export type LandingDataListItem = {
  label: string;
  title: string;
  subtitle?: string;
  href?: string;
};

type LandingDataListProps = {
  data: readonly LandingDataListItem[];
};

export default function LandingDataList({ data }: LandingDataListProps) {
  return (
    <DataList.Root>
      {data.map((item) => {
        let value: React.ReactNode = item.title;

        if (item.href) {
          value = (
            <Link color="gray" highContrast asChild>
              <NextLink href={item.href} target="_blank">
                {value}
              </NextLink>
            </Link>
          );
        }

        if (item.subtitle) {
          value = (
            <Flex direction={"column"} gap={"1"}>
              {value}
              <Text color="gray">{item.subtitle}</Text>
            </Flex>
          );
        }

        return (
          <DataList.Item key={item.label + item.title}>
            <DataList.Label minWidth={"150px"}>{item.label}</DataList.Label>
            <DataList.Value>{value}</DataList.Value>
          </DataList.Item>
        );
      })}
    </DataList.Root>
  );
}
