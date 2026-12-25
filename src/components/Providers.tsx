import { Theme as RadixTheme } from "@radix-ui/themes";
import { ThemeProvider } from "next-themes";
import { NextIntlClientProvider } from "next-intl";
import type { PropsWithChildren } from "react";

export default function Providers({ children }: PropsWithChildren) {
  return (
    <NextIntlClientProvider>
      <ThemeProvider attribute={"class"}>
        <RadixTheme grayColor="sand" accentColor="orange" radius="large">
          {children}
        </RadixTheme>
      </ThemeProvider>
    </NextIntlClientProvider>
  );
}
