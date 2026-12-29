import type { Metadata } from "next";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { ClaudePlanPicker } from "@/components/calculators/ClaudePlanPicker";
import { CALCULATORS } from "@/lib/calculators/data";
import { buildPageMetadata } from "@/lib/seo/metadata";
import type { FaqEntry } from "@/lib/content/types";

const meta = CALCULATORS.find((c) => c.slug === "claude-plan-picker")!;

export const metadata: Metadata = buildPageMetadata({
  title: meta.title,
  description: meta.description,
  path: meta.href,
});

const FAQ: FaqEntry[] = [
  {
    q: "When does Max cost less than Claude Pro?",
    a: "With claimed credits and equal extra charges, monthly Pro and Max tie at $80 of eligible API spend. Max wins from $80.01, or $83.34 against the $200 annual Pro plan. At $200 of eligible spend, Max and Ultra tie. A charge that does not qualify adds the same amount to every plan.",
  },
  {
    q: "Which API charges should I enter?",
    a: "Use the amount before credits in the linked Console organization. Include direct API traffic and self-run claude -p or Agent SDK requests authenticated with that organization’s API key. Put separately billed Claude Code GitHub Action runs, interactive Code and third-party cloud purchases under excluded charges. Leave out work covered by your subscription.",
  },
  {
    q: "How do I compare Team and Enterprise?",
    a: "Enter the number of Standard and Premium seats. Team supports 2–150 seats and shares up to $500 in monthly API credits. For self-serve Enterprise, edit the sample usage rates to reflect what those same people would spend on Claude apps at API rates. Enterprise charges for at least 20 seats plus usage. Choose Enterprise if you need its controls even when Team costs less.",
  },
  {
    q: "How does the picker suggest a plan?",
    a: "It compares monthly totals for plans that fit your choices. Occasional chat can start on Free, everyday work or Claude Code on Pro, heavy coding on Max and parallel all-day use on Ultra. These are starting points. Actual limits depend on your workload. Annual fees are divided by 12 and the estimate assumes a full month with the same spending on each plan.",
  },
];

export default function ClaudePlanPickerPage() {
  return (
    <CalculatorShell
      meta={meta}
      heading="Claude Plan & Cost Calculator"
      lead="Compare Claude plans using your API bill, workload and seat mix. See which credits you can use and what you’d pay each month."
      faq={FAQ}
    >
      <ClaudePlanPicker standalone />
    </CalculatorShell>
  );
}
