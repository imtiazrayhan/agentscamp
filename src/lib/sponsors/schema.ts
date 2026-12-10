import { z } from "zod";
import { ALL_CAMPAIGNS } from "./index";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const sponsorImageSchema = z.object({
  src: z
    .string()
    .min(1)
    .refine(
      (s) => s.startsWith("/") || /^https:\/\//i.test(s),
      "image src must be a public /path or https:// URL",
    ),
  alt: z.string().min(1),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

const sponsorMatchSchema = z.object({
  paths: z.array(z.string().startsWith("/")).optional(),
  types: z
    .array(
      z.enum(["agent", "skill", "guide", "tool", "command", "glossary", "news"]),
    )
    .optional(),
  categories: z.array(z.string().min(1)).optional(),
  topics: z.array(z.string().min(1)).optional(),
  slugs: z.array(z.string().min(1)).optional(),
});

export const sponsorCampaignSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/, "id must be lowercase kebab-case"),
    kind: z.enum(["paid", "house"]),
    slots: z
      .array(
        z.enum([
          "top-bar",
          "rail",
          "alternatives",
          "category-banner",
          "article-end",
        ]),
      )
      .min(1),
    brand: z.string().min(1).max(60),
    headline: z.string().min(1).max(110),
    description: z.string().min(1).max(220),
    cta: z.string().min(1).max(36),
    href: z
      .string()
      .min(1)
      .refine(
        (s) => s.startsWith("/") || /^https:\/\//i.test(s),
        "href must be an internal /path or https:// URL",
      ),
    logo: sponsorImageSchema.optional(),
    banner: sponsorImageSchema.optional(),
    imageOnly: z.boolean().optional(),
    match: z.union([sponsorMatchSchema, z.array(sponsorMatchSchema).min(1)]).optional(),
    startsAt: z.string().regex(ISO_DATE, "startsAt must be YYYY-MM-DD").optional(),
    endsAt: z.string().regex(ISO_DATE, "endsAt must be YYYY-MM-DD").optional(),
    label: z.string().min(1).max(40).optional(),
    barPrefix: z.string().max(80).optional(),
    barSuffix: z.string().max(120).optional(),
  })
  .superRefine((c, ctx) => {
    if (c.imageOnly && !c.banner) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["imageOnly"],
        message: "imageOnly requires a banner image",
      });
    }
    if (c.startsAt && c.endsAt && c.startsAt > c.endsAt) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["endsAt"],
        message: "endsAt must be on or after startsAt",
      });
    }
  });

/** Returns validation errors for ALL_CAMPAIGNS (empty array when valid). */
export function validateSponsorCampaigns(): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();

  for (const c of ALL_CAMPAIGNS) {
    if (seen.has(c.id)) {
      problems.push(`sponsors: duplicate campaign id "${c.id}"`);
    }
    seen.add(c.id);

    const parsed = sponsorCampaignSchema.safeParse(c);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        problems.push(
          `sponsors[${c.id}]: ${issue.path.join(".") || "campaign"} — ${issue.message}`,
        );
      }
    }
  }

  return problems;
}
