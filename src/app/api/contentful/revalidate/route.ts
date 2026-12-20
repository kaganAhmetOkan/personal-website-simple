import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { requireEnv } from "@/lib/requireEnv";

type ContentfulWebhookPayload = {
  sys?: {
    id?: string;
    contentType?: {
      sys?: {
        id?: string;
      };
    };
  };
};

export async function POST(request: NextRequest) {
  const secret = request.headers.get("x-vercel-reval-key");

  if (secret !== requireEnv("CONTENTFUL_REVALIDATE_SECRET")) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  let payload: ContentfulWebhookPayload;

  try {
    payload = (await request.json()) as ContentfulWebhookPayload;
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const entryId = payload.sys?.id;
  const contentTypeId = payload.sys?.contentType?.sys?.id;

  if (!entryId && !contentTypeId) {
    return NextResponse.json(
      { message: "Missing entry id and content type id" },
      { status: 400 },
    );
  }

  if (entryId) {
    revalidateTag(entryId, "max");
  }

  if (contentTypeId) {
    revalidateTag(`contentful:${contentTypeId}`, "max");
  }

  return NextResponse.json({
    revalidated: true,
    now: Date.now(),
    entryId: entryId ?? null,
    contentTypeId: contentTypeId ?? null,
  });
}
