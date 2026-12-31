import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categoryParams } from "@/lib/seo/params";
import { categoryCollection } from "@/lib/seo/collections";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { CollectionView } from "@/components/content/CollectionView";
import { SponsorSlot } from "@/components/sponsors/SponsorSlot";

type Params = Promise<{ category: string }>;

export function generateStaticParams() {
  return categoryParams("guide");
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { category } = await params;
  const c = categoryCollection("guide", category);
  if (!c) return {};
  return buildPageMetadata({
    title: c.title,
    description: c.description,
    path: `/guides/${category}`,
    feed: "/guides/feed.xml",
    noindex: c.noindex,
  });
}

export default async function Page({ params }: { params: Params }) {
  const { category } = await params;
  const c = categoryCollection("guide", category);
  if (!c) notFound();
  return (
    <CollectionView
      title={c.title}
      description={c.description}
      path={`/guides/${category}`}
      items={c.items}
      crumbs={c.crumbs}
      banner={
        <SponsorSlot
          slot="category-banner"
          context={{
            path: `/guides/${category}`,
            type: "guide",
            category,
          }}
          className="mb-8"
        />
      }
      intro={c.intro?.map((p) => (
        <p key={p} className="measure mt-4 text-base leading-relaxed text-muted-foreground">
          {p}
        </p>
      ))}
    />
  );
}
