import type { Metadata } from "next";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { ClaudePlanPicker } from "@/components/content/GuideWidget";
import { CALCULATORS } from "@/lib/calculators/data";
import { buildPageMetadata } from "@/lib/seo/metadata";
import type { FaqEntry } from "@/lib/content/types";

const meta = CALCULATORS.find((c) => c.slug === "claude-plan-picker")!;

export const metadata: Metadata = buildPageMetadata({
  title: "Claude Plan & Pricing Picker",
  description:
    "Pick the right Claude subscription (Free, Pro, Max, Ultra, Team Standard/Premium, or Enterprise) from team size, Claude Code usage, and billing cycle.",
  path: meta.href,
});

const FAQ: FaqEntry[] = [
  {
    q: "When should a solo developer move from Claude Pro to Max or Ultra?",
    a: "Stay on Pro ($17/mo annual or $20/mo monthly) if you only occasionally hit 5-hour caps. Move to Max ($100/mo) once daily Claude Code or Cowork sessions regularly trigger rate limits, and Ultra ($200/mo) if you run parallel all-day agent sessions.",
  },
  {
    q: "Can a Claude Team workspace mix Standard and Premium seats?",
    a: "Yes. Teams of 2–150 people can assign Standard seats ($20/seat/mo annual) to occasional users and Premium seats ($100/seat/mo annual) only to daily Claude Code power users.",
  },
  {
    q: "Does this picker reflect annual vs. monthly billing differences?",
    a: "Yes. Annual billing discounts apply to Pro and Team seats, while Max and Ultra are billed monthly only and Enterprise is billed annually with a 20-seat self-serve minimum.",
  },
];

export default function ClaudePlanPickerPage() {
  return (
    <CalculatorShell
      meta={meta}
      heading="Claude Plan & Pricing Picker"
      lead="Answer up to three quick questions about team size, Claude Code usage, and daily intensity to see the lowest-cost Anthropic plan that fits without constant rate limits."
      faq={FAQ}
    >
      <ClaudePlanPicker syncUrl standalone />
    </CalculatorShell>
  );
}
