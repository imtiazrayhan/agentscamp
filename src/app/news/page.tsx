import type { Metadata } from "next";
import { TypeListing } from "@/components/content/TypeListing";
import { getContentByType } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { listingSeo, listingDescription } from "@/lib/seo/listing";

export function generateMetadata(): Metadata {
  const count = getContentByType("news").length;
  return buildPageMetadata({
    title: listingSeo.news.seoTitle,
    description: listingDescription("news", count),
    path: "/news",
    feed: "/news/feed.xml",
  });
}

export default function Page() {
  return <TypeListing type="news" />;
}
