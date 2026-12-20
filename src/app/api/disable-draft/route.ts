import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { DEFAULT_LOCALE } from "@/constants/locale";

export async function GET() {
  const draft = await draftMode();
  draft.disable();

  redirect(`/${DEFAULT_LOCALE}`);
}
