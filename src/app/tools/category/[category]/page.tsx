import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { toolCategoryParams } from "@/lib/seo/params";
import {
  toolCategoryCollection,
  toolCategoryRoundups,
} from "@/lib/seo/collections";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { CollectionView } from "@/components/content/CollectionView";
import { SponsorSlot } from "@/components/sponsors/SponsorSlot";

type Params = Promise<{ category: string }>;

export function generateStaticParams() {
  return toolCategoryParams();
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { category } = await params;
  const c = toolCategoryCollection(category);
  if (!c) return {};
  return buildPageMetadata({
    title: c.title,
    description: c.description,
    path: `/tools/category/${category}`,
    noindex: c.noindex,
  });
}

export default async function Page({ params }: { params: Params }) {
  const { category } = await params;
  const c = toolCategoryCollection(category);
  if (!c) notFound();
  const roundups = toolCategoryRoundups(category);
  return (
    <CollectionView
      title={c.title}
      description={c.description}
      path={`/tools/category/${category}`}
      items={c.items}
      crumbs={c.crumbs}
      banner={
        <SponsorSlot
          slot="category-banner"
          context={{
            path: `/tools/category/${category}`,
            type: "tool",
            category,
          }}
          className="mb-8"
        />
      }
      intro={
        roundups.length > 0 && (
          <p className="mt-4 text-sm">
            {roundups.length === 1 ? "Roundup" : "Roundups"}:{" "}
            {roundups.map((g, i) => (
              <Fragment key={g.href}>
                {i > 0 && " · "}
                <Link
                  href={g.href}
                  className="font-medium text-primary hover:underline"
                >
                  {g.title}
                </Link>
              </Fragment>
            ))}
          </p>
        )
      }
    />
  );
}
