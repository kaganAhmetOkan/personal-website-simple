import type { Entry } from "contentful";
import type { LandingDataListItem } from "@/components/common/LandingDataList";
import type { LandingListSkeleton } from "@/types/contentful";

export type MappedLandingListItem = LandingDataListItem & {
  id: string;
};

export function mapEntryToLandingItem(
  entry: Entry<LandingListSkeleton, undefined, string>,
): MappedLandingListItem {
  const { label, title, href } = entry.fields;
  const subtitle =
    "subtitle" in entry.fields && typeof entry.fields.subtitle === "string"
      ? entry.fields.subtitle
      : undefined;

  return {
    id: entry.sys.id,
    label,
    title,
    ...(subtitle ? { subtitle } : {}),
    ...(href ? { href } : {}),
  };
}
