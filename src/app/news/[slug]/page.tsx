import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getItem, getRelated, getWeeklyRecapLinks } from "@/lib/content";
import { newsParams } from "@/lib/seo/params";
import { buildMetadata } from "@/lib/seo/metadata";
import { NewsDetail } from "@/components/content/NewsDetail";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return newsParams();
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getItem("news", "", slug);
  return item ? buildMetadata(item) : {};
}

export default async function Page({ params }: { params: Params }) {
  const { slug } = await params;
  const item = getItem("news", "", slug);
  if (!item || item.type !== "news") notFound();
  return (
    <NewsDetail
      item={item}
      related={getRelated(item)}
      recapLinks={getWeeklyRecapLinks(item)}
    />
  );
}
