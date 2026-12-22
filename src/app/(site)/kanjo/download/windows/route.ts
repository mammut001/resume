import { NextResponse } from "next/server";
import { getInstallerUrl } from "@/components/kanjo/releases";
import { RELEASES_URL } from "@/components/kanjo/site";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const kind = searchParams.get("arch") === "arm64" ? "windows-arm64" : "windows-x64";
  const url = await getInstallerUrl(kind);

  return NextResponse.redirect(url ?? RELEASES_URL, {
    status: 302,
    headers: {
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
