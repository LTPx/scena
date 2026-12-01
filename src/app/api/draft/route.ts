// src/app/api/draft/route.ts
import { draftMode } from "next/headers";
import { redirect } from "next/navigation"; // <- este, no el de "@/navigation"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret");
  const path = searchParams.get("path");

  if (secret !== process.env.WP_PREVIEW_SECRET || !path?.startsWith("/")) {
    return new Response("Invalid request", { status: 401 });
  }

  if (path.startsWith("//")) {
    return new Response("Invalid path", { status: 400 });
  }

  (await draftMode()).enable();
  redirect(path);
}