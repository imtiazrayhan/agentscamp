import type { FaqEntry } from "@/lib/content/types";
import { sectionHeading } from "@/components/ui/typography";
import { Panel } from "@/components/ui/panel";
import { cn } from "@/lib/utils";

/**
 * Visible Q&A pairing 1:1 with FAQPage JSON-LD.
 */
export function FaqSection({
  faq,
  heading = "Frequently asked questions",
}: {
  faq: FaqEntry[];
  heading?: string;
}) {
  if (!faq.length) return null;
  return (
    <section className="mt-12 border-t border-border pt-8">
      <h2 className={cn("mb-6", sectionHeading)}>{heading}</h2>
      <Panel variant="raised" padding="none" className="overflow-hidden">
        <dl className="divide-y divide-border">
          {faq.map((f, i) => (
            <div key={i} className="p-6">
              <dt className="text-base font-semibold leading-snug text-foreground">
                {f.q}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {f.a}
              </dd>
            </div>
          ))}
        </dl>
      </Panel>
    </section>
  );
}
