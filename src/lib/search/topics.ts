import { topics } from "@/lib/content/registry";

export function matchTopics(query: string, populated: ReadonlySet<string>) {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  return topics
    .filter(
      ({ slug, label }) =>
        populated.has(slug) &&
        (slug.includes(q) || label.toLowerCase().includes(q)),
    )
    .map(({ slug, label }) => ({ href: `/topics/${slug}`, label }));
}
