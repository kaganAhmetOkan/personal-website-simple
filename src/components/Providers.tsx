import { Theme as RadixTheme } from "@radix-ui/themes";
import type { PropsWithChildren } from "react";

export default function Providers({ children }: PropsWithChildren) {
  return (
    <RadixTheme grayColor="sand" accentColor="amber" radius="large">
      {children}
    </RadixTheme>
  );
}
