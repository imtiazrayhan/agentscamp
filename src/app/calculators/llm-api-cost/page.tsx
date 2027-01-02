import type { Metadata } from "next";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { LlmCostEstimator } from "@/components/content/GuideWidget";
import { CALCULATORS } from "@/lib/calculators/data";
import { buildPageMetadata } from "@/lib/seo/metadata";
import type { FaqEntry } from "@/lib/content/types";

const meta = CALCULATORS.find((c) => c.slug === "llm-api-cost")!;

export const metadata: Metadata = buildPageMetadata({
  title: "LLM API Monthly Cost Calculator",
  description:
    "Compare monthly LLM API spend across 19 models from Anthropic, OpenAI, Google, Meta, DeepSeek, Mistral, and xAI with prompt caching and Batch API discounts.",
  path: meta.href,
});

const FAQ: FaqEntry[] = [
  {
    q: "How are prompt-cache discounts calculated?",
    a: "The slider applies each provider's published cached-input multiplier (for example 95%–97.5% off on frontier Anthropic Claude 5.x models, 95% off on Gemini 4/Helium, 90% off on Mistral Large 4, and 98% off on DeepSeek V4.1 Flash) to the cached fraction of your monthly input tokens. For OpenAI, cached input costs 95% less on GPT-6.3 Astra, GPT-6.2 Sol, and GPT-6.1 Terra and 90% less on GPT-6 Luna. Cache write surcharges and storage fees are excluded so estimates stay comparable across providers.",
  },
  {
    q: "Which models include Batch API discounts?",
    a: "Anthropic, OpenAI, Google Gemini, and Mistral apply a 50% Batch API discount when enabled; xAI Grok applies a 20% batch discount. Providers without a separate batch discount stay at their standard rate.",
  },
  {
    q: "Can I share a pre-filled cost estimate with my team?",
    a: "Yes — the URL updates automatically as you adjust sliders and toggles. Click 'Copy shareable link' or 'Copy Markdown' to drop the exact table into an RFC, PR, or Slack thread.",
  },
  {
    q: "Where can I fetch the pricing table as JSON?",
    a: "The exact dataset behind this calculator is published at /data/llm-api-pricing.json under CC-BY-4.0 and verified against official provider pricing pages.",
  },
];

export default function LlmApiCostCalculatorPage() {
  return (
    <CalculatorShell
      meta={meta}
      heading="LLM API Monthly Cost Calculator"
      lead="Dial in your monthly input tokens, output tokens, prompt-cache hit rate, and Batch API eligibility to compare 19 frontier and open-weight API models side by side."
      faq={FAQ}
    >
      <LlmCostEstimator syncUrl standalone />
    </CalculatorShell>
  );
}
