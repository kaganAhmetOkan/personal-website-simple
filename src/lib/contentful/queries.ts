import { cacheLife, cacheTag } from "next/cache";
import type { EntriesQueries, Entry } from "contentful";
import { createContentfulClient } from "./client";
import { mapEntryToLandingItem, type MappedLandingListItem } from "./mappers";
import type {
  ContactSkeleton,
  EducationSkeleton,
  ExperienceSkeleton,
  LandingListContentType,
  LandingListSkeleton,
  ProjectSkeleton,
} from "@/types/contentful";

const LIST_LIMIT = 100;

async function fetchEntriesByType<T extends LandingListSkeleton>(
  contentType: T["contentTypeId"],
  locale: string,
  preview: boolean,
): Promise<Entry<T, undefined, string>[]> {
  const client = createContentfulClient(preview);
  const query = {
    content_type: contentType,
    locale,
    order: ["fields.order"],
    limit: LIST_LIMIT,
  } as EntriesQueries<T, undefined>;
  const response = await client.getEntries<T>(query);

  return response.items;
}

function toLandingItems(
  entries: Entry<LandingListSkeleton, undefined, string>[],
): MappedLandingListItem[] {
  return entries.map(mapEntryToLandingItem);
}

async function getCachedEntriesByType(
  contentType: LandingListContentType,
  locale: string,
): Promise<MappedLandingListItem[]> {
  "use cache";
  cacheLife("max");

  const entries = await fetchEntriesByType(contentType, locale, false);
  const items = toLandingItems(entries);

  cacheTag(`contentful:${contentType}`);
  for (const item of items) {
    cacheTag(item.id);
  }

  return items;
}

async function getEntriesByType(
  contentType: LandingListContentType,
  locale: string,
  preview = false,
): Promise<MappedLandingListItem[]> {
  if (preview) {
    const entries = await fetchEntriesByType(contentType, locale, true);
    return toLandingItems(entries);
  }

  return getCachedEntriesByType(contentType, locale);
}

export function getExperience(locale: string, preview = false) {
  return getEntriesByType(
    "experience" satisfies ExperienceSkeleton["contentTypeId"],
    locale,
    preview,
  );
}

export function getProjects(locale: string, preview = false) {
  return getEntriesByType(
    "project" satisfies ProjectSkeleton["contentTypeId"],
    locale,
    preview,
  );
}

export function getEducation(locale: string, preview = false) {
  return getEntriesByType(
    "education" satisfies EducationSkeleton["contentTypeId"],
    locale,
    preview,
  );
}

export function getContacts(locale: string, preview = false) {
  return getEntriesByType(
    "contact" satisfies ContactSkeleton["contentTypeId"],
    locale,
    preview,
  );
}
