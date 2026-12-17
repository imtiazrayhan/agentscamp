import Link from "next/link";
import type { ToolItem } from "@/lib/content/types";
import type { AlternativesEditorial } from "@/lib/seo/alternatives-editorial";
import { titleCaseLabel } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Panel } from "@/components/ui/panel";
import { Eyebrow } from "@/components/ui/eyebrow";
import { label, sectionHeading } from "@/components/ui/typography";

export const pricingLabel = (p: ToolItem["pricing"]) => p.replace("-", " ");

export const pricingBadgeVariant = (p: ToolItem["pricing"]) =>
  p === "open-source" || p === "free"
    ? ("brand" as const)
    : p === "freemium"
      ? ("subtle" as const)
      : ("outline" as const);

/**
 * Intro + quick-pick switching verdicts + framed comparison table for a tool's
 * alternatives page.
 */
export function AlternativesTable({
  tool,
  items,
  editorial,
}: {
  tool: ToolItem;
  items: ToolItem[];
  editorial?: AlternativesEditorial;
}) {
  if (items.length === 0) return null;
  const bySlug = new Map(items.map((t) => [t.slug, t]));
  const openOrFree = items.filter(
    (t) => t.pricing === "free" || t.pricing === "open-source",
  ).length;
  const categories = [...new Set(items.map((t) => titleCaseLabel(t.category)))];
  const th = `px-4 py-3 text-left ${label}`;
  const td = "px-4 py-3 align-top";

  return (
    <div className="mt-6">
      {editorial ? (
        <div className="space-y-6">
          <p className="measure leading-relaxed text-muted-foreground">
            {editorial.whySwitch}
          </p>
          {editorial.picks.length > 0 && (
            <Panel variant="raised" padding="md" asChild>
              <section>
                <Eyebrow className="mb-2 text-primary">Quick picks</Eyebrow>
                <h2 className={sectionHeading}>
                  Which {tool.title} alternative fits best
                </h2>
                <ul className="mt-4 divide-y divide-border text-sm leading-relaxed text-muted-foreground">
                  {editorial.picks.map((pick) => {
                    const target = bySlug.get(pick.slug);
                    if (!target) return null;
                    return (
                      <li key={pick.slug} className="py-3 first:pt-0 last:pb-0">
                        <Link
                          href={target.href}
                          className="font-semibold text-primary hover:underline"
                        >
                          {target.title}
                        </Link>
                        {" — "}
                        <span className="font-medium text-foreground">
                          {pick.bestFor}:
                        </span>{" "}
                        {pick.note}
                      </li>
                    );
                  })}
                </ul>
              </section>
            </Panel>
          )}
        </div>
      ) : (
        <p className="measure text-muted-foreground">
          <Link
            href={tool.href}
            className="font-medium text-foreground hover:underline"
          >
            {tool.title}
          </Link>{" "}
          sits in {titleCaseLabel(tool.category)} (
          <span className="lowercase">{pricingLabel(tool.pricing)}</span>). The{" "}
          {items.length} {items.length === 1 ? "alternative" : "alternatives"}{" "}
          below span{" "}
          {categories.length === 1
            ? categories[0]
            : `${categories.slice(0, 3).join(", ")}`}
          {openOrFree > 0
            ? `, including ${openOrFree} free or open-source ${openOrFree === 1 ? "option" : "options"}`
            : ""}
          , ordered by closest overlap first.
        </p>
      )}

      <div className="mt-8 overflow-x-auto rounded-lg border border-border bg-card">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="border-b border-border bg-secondary">
            <tr>
              <th className={th}>Tool</th>
              <th className={th}>Pricing</th>
              <th className={th}>License</th>
              <th className={th}>Platforms</th>
              <th className={th}>Category</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {items.map((t) => (
              <tr
                key={t.href}
                className="transition-colors hover:bg-secondary"
              >
                <td className={td}>
                  <Link
                    href={t.href}
                    className="font-medium text-primary hover:underline"
                  >
                    {t.title}
                  </Link>
                  {t.deprecated && (
                    <Badge variant="outline" className="ml-2">
                      Deprecated
                    </Badge>
                  )}
                </td>
                <td className={td}>
                  <Badge variant={pricingBadgeVariant(t.pricing)} className="lowercase">
                    {pricingLabel(t.pricing)}
                  </Badge>
                </td>
                <td className={`${td} font-mono text-xs text-muted-foreground`}>
                  {t.license ?? "—"}
                </td>
                <td className={`${td} text-muted-foreground`}>
                  {t.os.length ? t.os.join(", ") : "—"}
                </td>
                <td className={`${td} text-muted-foreground`}>
                  {titleCaseLabel(t.category)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
