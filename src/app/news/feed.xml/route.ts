import { getNewest, contentTypes } from "@/lib/content";
import { rssResponse } from "@/lib/seo/feed";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  return rssResponse({
    items: getNewest(50, "news"),
    title: `${site.name} — News`,
    description: contentTypes.news.description,
    path: "/news/feed.xml",
  });
}
