import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categoryParams } from "@/lib/seo/params";
import { categoryCollection } from "@/lib/seo/collections";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { CollectionView } from "@/components/content/CollectionView";
import { SponsorSlot } from "@/components/sponsors/SponsorSlot";

type Params = Promise<{ category: string }>;

export function generateStaticParams() {
  return categoryParams("command");
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { category } = await params;
  const c = categoryCollection("command", category);
  if (!c) return {};
  return buildPageMetadata({
    title: c.title,
    description: c.description,
    path: `/commands/${category}`,
    noindex: c.noindex,
  });
}

export default async function Page({ params }: { params: Params }) {
  const { category } = await params;
  const c = categoryCollection("command", category);
  if (!c) notFound();
  return (
    <CollectionView
      title={c.title}
      description={c.description}
      path={`/commands/${category}`}
      items={c.items}
      crumbs={c.crumbs}
      banner={
        <SponsorSlot
          slot="category-banner"
          context={{
            path: `/commands/${category}`,
            type: "command",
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
