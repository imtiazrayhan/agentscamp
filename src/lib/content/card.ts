import type {
  AgentItem,
  SkillItem,
  GuideItem,
  ToolItem,
  CommandItem,
  GlossaryItem,
  NewsItem,
  ContentItem,
} from "./types";

type Base =
  | "type"
  | "slug"
  | "href"
  | "title"
  | "description"
  | "category"
  | "tags"
  | "date"
  | "updated";

export type CardItem =
  | Pick<AgentItem, Base | "model" | "tools">
  | Pick<SkillItem, Base | "userInvocable" | "multiFile" | "version">
  | Pick<GuideItem, Base | "readingTime" | "author" | "depth">
  | (Pick<ToolItem, Base | "pricing" | "license"> & { host?: string })
  | Pick<CommandItem, Base | "argumentHint">
  | Pick<GlossaryItem, Base>
  | Pick<NewsItem, Base | "kind" | "readingTime" | "author">;

function safeHost(url?: string): string | undefined {
  if (!url) return undefined;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return undefined;
  }
}

export function toCard(i: ContentItem): CardItem {
  const base = {
    type: i.type,
    slug: i.slug,
    href: i.href,
    title: i.title,
    description: i.description,
    category: i.category,
    tags: i.tags,
    date: i.date,
    updated: i.updated,
  };

  switch (i.type) {
    case "agent":
      return { ...base, type: "agent", model: i.model, tools: i.tools };
    case "skill":
      return {
        ...base,
        type: "skill",
        userInvocable: i.userInvocable,
        multiFile: i.multiFile,
        version: i.version,
      };
    case "guide":
      return {
        ...base,
        type: "guide",
        readingTime: i.readingTime,
        author: i.author,
        depth: i.depth,
      };
    case "tool":
      return {
        ...base,
        type: "tool",
        pricing: i.pricing,
        license: i.license,
        host: safeHost(i.url),
      };
    case "command":
      return { ...base, type: "command", argumentHint: i.argumentHint };
    case "glossary":
      return { ...base, type: "glossary" };
    case "news":
      return {
        ...base,
        type: "news",
        category: i.category,
        kind: i.kind,
        readingTime: i.readingTime,
        author: i.author,
      };
  }
}
