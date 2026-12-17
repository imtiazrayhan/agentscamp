import { Panel } from "@/components/ui/panel";
import { Eyebrow } from "@/components/ui/eyebrow";
import type { GuideItem } from "@/lib/content/types";

/**
 * Unified 2-zone editorial brief combining the direct-answer summary and key
 * takeaways into one cohesive card rather than two stacked boxes.
 */
export function ExecutiveBrief({
  summary,
  takeaways,
}: {
  summary?: string;
  takeaways: string[];
}) {
  if (!summary && takeaways.length === 0) return null;
  return (
    <Panel
      variant="raised"
      padding="none"
      className="mb-8 overflow-hidden border-t-2 border-t-primary"
    >
      {summary && (
        <div className="bg-card p-6">
          <Eyebrow className="mb-2 text-primary">Bottom line</Eyebrow>
          <p className="text-base leading-relaxed text-foreground sm:text-lg">
            {summary}
          </p>
        </div>
      )}
      {takeaways.length > 0 && (
        <div
          className={
            summary
              ? "border-t border-border bg-secondary p-6"
              : "bg-secondary p-6"
          }
        >
          <Eyebrow className="mb-3 text-primary">Key takeaways</Eyebrow>
          <ul className="space-y-2 text-sm leading-relaxed text-foreground">
            {takeaways.map((t, i) => (
              <li key={i} className="flex items-start gap-3">
                <span
                  aria-hidden
                  className="mt-1 font-mono text-xs text-primary"
                >
                  —
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Panel>
  );
}

export function SummaryBrief({ summary }: { summary?: string }) {
  if (!summary) return null;
  return (
    <Panel variant="raised" padding="md" className="mb-6 border-t-2 border-t-primary">
      <Eyebrow className="mb-2 text-primary">Bottom line</Eyebrow>
      <p className="text-base leading-relaxed text-foreground sm:text-lg">
        {summary}
      </p>
    </Panel>
  );
}

export function StepsAtAGlance({ steps }: { steps: GuideItem["howtoSteps"] }) {
  if (!steps.length) return null;
  return (
    <Panel
      variant="raised"
      padding="none"
      className="mb-8 overflow-hidden border-t-2 border-t-primary"
    >
      <div className="border-b border-border bg-secondary px-6 py-3">
        <Eyebrow className="text-primary">Steps at a glance</Eyebrow>
      </div>
      <ol className="divide-y divide-border">
        {steps.map((s, i) => (
          <li
            key={i}
            className="flex items-start gap-4 px-6 py-4 text-sm leading-relaxed"
          >
            <span className="mt-0.5 shrink-0 font-mono text-sm font-semibold tabular-nums leading-none text-primary">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>
              <span className="font-semibold text-foreground">{s.name}.</span>{" "}
              <span className="text-muted-foreground">{s.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </Panel>
  );
}

export function KeyTakeaways({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <Panel variant="recessed" padding="md" className="mb-6">
      <Eyebrow className="mb-3 text-primary">Key takeaways</Eyebrow>
      <ul className="space-y-2 text-sm leading-relaxed text-foreground">
        {items.map((t, i) => (
          <li key={i} className="flex items-start gap-3">
            <span aria-hidden className="mt-1 font-mono text-xs text-primary">
              —
            </span>
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
