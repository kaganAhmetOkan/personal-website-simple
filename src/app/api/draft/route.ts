import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { hasLocale } from "next-intl";
import { DEFAULT_LOCALE, LOCALES } from "@/constants/locale";
import { requireEnv } from "@/lib/requireEnv";

export async function GET(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get("secret");

  if (secret !== requireEnv("CONTENTFUL_PREVIEW_SECRET")) {
    return new Response("Invalid preview secret", { status: 401 });
  }

  const localeParam = request.nextUrl.searchParams.get("locale");
  const locale = hasLocale(LOCALES, localeParam) ? localeParam : DEFAULT_LOCALE;

  const draft = await draftMode();
  draft.enable();

  redirect(`/${locale}`);
}
