import { NextResponse } from "next/server";
import { getInstallerUrl } from "@/components/kanjo/releases";
import { RELEASES_URL } from "@/components/kanjo/site";

export const dynamic = "force-dynamic";

export async function GET() {
  const url = await getInstallerUrl("mac");

  return NextResponse.redirect(url ?? RELEASES_URL, {
    status: 302,
    headers: {
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
