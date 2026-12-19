import * as rootParams from "next/root-params";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

export default getRequestConfig(async ({ locale }) => {
  if (!locale) {
    const paramLocale = await rootParams.locale();

    if (hasLocale(routing.locales, paramLocale)) {
      locale = paramLocale;
    } else {
      notFound();
    }
  }

  return {
    locale,
    messages: (await import(`../../dictionary/${locale}.json`)).default,
  };
});
