import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGuideInstallables, getItem, getRelated } from "@/lib/content";
import { categorizedParams } from "@/lib/seo/params";
import { buildMetadata } from "@/lib/seo/metadata";
import { GuideDetail } from "@/components/content/GuideDetail";

type Params = Promise<{ category: string; slug: string }>;

export function generateStaticParams() {
  return categorizedParams("guide");
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const item = getItem("guide", category, slug);
  return item ? buildMetadata(item) : {};
}

export default async function Page({ params }: { params: Params }) {
  const { category, slug } = await params;
  const item = getItem("guide", category, slug);
  if (!item || item.type !== "guide") notFound();
  return (
    <GuideDetail
      item={item}
      related={getRelated(item)}
      installables={getGuideInstallables(item)}
    />
  );
}
