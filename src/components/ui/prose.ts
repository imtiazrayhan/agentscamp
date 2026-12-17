/**
 * Single prose recipe for rendered Markdown across guides, news, tools,
 * glossary entries, installables, and editorial standalone pages.
 *
 * Uses cool-neutral Tailwind Typography tokens paired with tight grotesque
 * headings (`.prose h2` in globals.css) separated by 1px architectural rules.
 */
export const proseClasses = [
  "prose prose-neutral max-w-none",
  "prose-headings:scroll-mt-24 prose-headings:tracking-tight",
  "prose-h2:mt-12 prose-h2:mb-4",
  "prose-h3:mt-8 prose-h3:mb-3 prose-h3:text-xl prose-h3:font-semibold",
  "prose-h4:mt-6 prose-h4:mb-2 prose-h4:text-base prose-h4:font-semibold",
  "prose-pre:rounded-lg prose-pre:border prose-pre:border-border prose-pre:bg-card",
  "prose-pre:p-4 prose-pre:text-sm prose-pre:text-foreground",
  "prose-a:text-foreground prose-a:font-medium prose-a:underline-offset-4",
  "prose-code:before:content-none prose-code:after:content-none",
  "prose-img:rounded-lg",
].join(" ");
