import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";
import { trackAiCrawler } from "@trimstats/ai-crawl";

export function proxy(request: NextRequest, event: NextFetchEvent) {
  trackAiCrawler(request, event, {
    siteKey: "pk_live_a43efd374f1ffb75adf9f0cf",
  });
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon.svg|apple-icon.png|manifest.webmanifest|ads.txt|search-index.json).*)",
  ],
};
