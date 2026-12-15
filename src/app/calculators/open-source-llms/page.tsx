import type { Metadata } from "next";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { OpenSourceLlmFinder } from "@/components/content/GuideWidget";
import { CALCULATORS } from "@/lib/calculators/data";
import { buildPageMetadata } from "@/lib/seo/metadata";
import type { FaqEntry } from "@/lib/content/types";

const meta = CALCULATORS.find((c) => c.slug === "open-source-llms")!;

export const metadata: Metadata = buildPageMetadata({
  title: "Open-Weight LLM Finder",
  description:
    "Filter 17 open-weight LLMs (DeepSeek, Qwen, GLM, Kimi, Mistral, Meta Muse, Gemma, OLMo) by MIT/Apache-2.0 licence, hardware size, and multimodal support.",
  path: meta.href,
});

const FAQ: FaqEntry[] = [
  {
    q: "What counts as a permissive licence in this finder?",
    a: "Models tagged MIT or Apache-2.0 (including OLMo's Apache-2.0 release with open training data) are grouped under permissive licences. Models with usage caps, MaaS restrictions, or non-commercial defaults are grouped under Custom / gated.",
  },
  {
    q: "How are the three hardware tiers defined?",
    a: "Single GPU / laptop covers dense or MoE checkpoints up to ~35B total parameters; 70B–450B covers multi-GPU workstation or single-node server deployments; 500B+ covers multi-node or high-memory cluster checkpoints.",
  },
  {
    q: "Is the checkpoint list available as JSON?",
    a: "Yes — fetch /data/open-source-llms.json (CC-BY-4.0) for the full structured table including Hugging Face links, context windows, and licence classifications.",
  },
];

export default function OpenSourceLlmsCalculatorPage() {
  return (
    <CalculatorShell
      meta={meta}
      heading="Open-Weight LLM Finder"
      lead="Filter 17 current open-weight language model families by commercial licence, hardware footprint, and multimodal capability — with direct links to official Hugging Face model cards."
      faq={FAQ}
    >
      <OpenSourceLlmFinder syncUrl standalone />
    </CalculatorShell>
  );
}
