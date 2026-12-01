import { getItem } from "@/lib/content";
import { renderItemOg } from "@/lib/seo/og";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "AgentsCamp command";

export default async function Image({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  return renderItemOg(getItem("command", category, slug));
}
