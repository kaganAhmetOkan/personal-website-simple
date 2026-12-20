import { createClient, type ContentfulClientApi } from "contentful";
import { requireEnv } from "@/lib/requireEnv";

export function createContentfulClient(
  preview = false,
): ContentfulClientApi<undefined> {
  const accessToken = preview
    ? requireEnv("CONTENTFUL_PREVIEW_ACCESS_TOKEN")
    : requireEnv("CONTENTFUL_ACCESS_TOKEN");

  return createClient({
    space: requireEnv("CONTENTFUL_SPACE_ID"),
    environment: process.env.CONTENTFUL_ENVIRONMENT_ALIAS || "master",
    accessToken,
    host: preview ? "preview.contentful.com" : undefined,
  });
}
