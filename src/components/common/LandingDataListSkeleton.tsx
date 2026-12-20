import { DataList, Flex, Skeleton } from "@radix-ui/themes";
import LandingSection from "./LandingSection";

const PLACEHOLDER_ROWS = 3;

type LandingDataListSkeletonProps = {
  title?: string;
};

export default function LandingDataListSkeleton({
  title,
}: LandingDataListSkeletonProps) {
  return (
    <LandingSection title={title}>
      <DataList.Root>
        {Array.from({ length: PLACEHOLDER_ROWS }, (_, index) => (
          <DataList.Item key={index}>
            <DataList.Label minWidth={"150px"}>
              <Skeleton>Loading label</Skeleton>
            </DataList.Label>
            <DataList.Value>
              <Flex direction={"column"} gap={"1"}>
                <Skeleton>Loading title placeholder</Skeleton>
                <Skeleton>Loading subtitle</Skeleton>
              </Flex>
            </DataList.Value>
          </DataList.Item>
        ))}
      </DataList.Root>
    </LandingSection>
  );
}
