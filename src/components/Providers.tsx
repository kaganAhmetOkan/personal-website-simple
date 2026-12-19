import { Theme as RadixTheme } from "@radix-ui/themes";
import { ThemeProvider } from "next-themes";
import type { PropsWithChildren } from "react";

export default function Providers({ children }: PropsWithChildren) {
  return (
    <ThemeProvider attribute={"class"}>
      <RadixTheme grayColor="sand" accentColor="amber" radius="large">
        {children}
      </RadixTheme>
    </ThemeProvider>
  );
}
