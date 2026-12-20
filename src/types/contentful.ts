import type { EntryFieldTypes, EntrySkeletonType } from "contentful";

type ListItemFields = {
  label: EntryFieldTypes.Symbol;
  title: EntryFieldTypes.Symbol;
  subtitle?: EntryFieldTypes.Symbol;
  href?: EntryFieldTypes.Symbol;
  order: EntryFieldTypes.Integer;
};

export type ExperienceSkeleton = EntrySkeletonType<
  ListItemFields,
  "experience"
>;
export type ProjectSkeleton = EntrySkeletonType<ListItemFields, "project">;
export type EducationSkeleton = EntrySkeletonType<ListItemFields, "education">;
export type ContactSkeleton = EntrySkeletonType<
  Omit<ListItemFields, "subtitle">,
  "contact"
>;

export type LandingListSkeleton =
  ExperienceSkeleton | ProjectSkeleton | EducationSkeleton | ContactSkeleton;

export type LandingListContentType = LandingListSkeleton["contentTypeId"];
