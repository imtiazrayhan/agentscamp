import Link from "next/link";
import type { ToolItem } from "@/lib/content/types";
import type { AlternativesEditorial } from "@/lib/seo/alternatives-editorial";
import { titleCaseLabel } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { label, sectionHeading } from "@/components/ui/typography";

export const pricingLabel = (p: ToolItem["pricing"]) => p.replace("-", " ");

/**
 * Intro + quick-pick switching verdicts + comparison table for a tool's
 * alternatives page. Uses hand-written switching editorial when available
 * (`src/lib/seo/alternatives-editorial.ts`), falling back to data-derived
 * summary facts from the real tool profiles.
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
  const th = `px-3 py-2 text-left ${label}`;
  const td = "px-3 py-2 align-top";
  return (
    <div className="mt-6">
      {editorial ? (
        <div className="space-y-6">
          <p className="measure leading-relaxed text-muted-foreground">
            {editorial.whySwitch}
          </p>
          {editorial.picks.length > 0 && (
            <section className="rounded-lg border border-border bg-card p-5">
              <h2 className={sectionHeading}>
                Quick picks: which {tool.title} alternative fits best
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                {editorial.picks.map((pick) => {
                  const target = bySlug.get(pick.slug);
                  if (!target) return null;
                  return (
                    <li key={pick.slug}>
                      <Link
                        href={target.href}
                        className="font-semibold text-foreground hover:text-primary hover:underline"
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
      <div className="mt-6 overflow-x-auto rounded-md border border-border">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-secondary">
            <tr>
              <th className={th}>Tool</th>
              <th className={th}>Pricing</th>
              <th className={th}>License</th>
              <th className={th}>Platforms</th>
              <th className={th}>Category</th>
            </tr>
          </thead>
          <tbody>
            {items.map((t) => (
              <tr key={t.href} className="border-b border-border last:border-b-0">
                <td className={td}>
                  <Link href={t.href} className="font-medium text-primary hover:underline">
                    {t.title}
                  </Link>
                  {t.deprecated && (
                    <Badge variant="outline" className="ml-2">
                      Deprecated
                    </Badge>
                  )}
                </td>
                <td className={`${td} capitalize`}>{pricingLabel(t.pricing)}</td>
                <td className={td}>{t.license ?? "—"}</td>
                <td className={td}>{t.os.length ? t.os.join(", ") : "—"}</td>
                <td className={td}>{titleCaseLabel(t.category)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
