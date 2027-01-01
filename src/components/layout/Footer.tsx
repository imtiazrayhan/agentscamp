import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Film,
  Kanban,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { contentTypes, audiences } from "@/lib/content/registry";
import { getCountsByType, getByAudience } from "@/lib/content";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/container";
import { site, network } from "@/lib/site";
import { getColorClasses, cn, externalLinkProps } from "@/lib/utils";
import type { ComponentType, SVGProps } from "react";
import type { ContentTypeDef } from "@/lib/content/registry";
import { Eyebrow } from "@/components/ui/eyebrow";

/** Icon per network sibling, keyed by its `id` in the site registry. */
const networkIcons: Record<
  (typeof network)[number]["id"],
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  optimizecamp: Search,
  gritship: Kanban,
  sureprompts: SlidersHorizontal,
  trimstats: BarChart3,
  framesfield: Film,
};

const endpoints = [
  { href: "/llms.txt", label: "llms.txt" },
  { href: "/sitemap.xml", label: "Sitemap" },
  { href: "/feed.xml", label: "RSS" },
  { href: "/guides/feed.xml", label: "Guides feed" },
  { href: "/news/feed.xml", label: "News feed" },
];

function TypeLink({ def, count }: { def: ContentTypeDef; count: number }) {
  const accent = getColorClasses(def.id);
  const Icon = def.icon;
  return (
    <li>
      <Link
        href={def.basePath}
        className="group flex items-baseline justify-between gap-3 py-1"
      >
        <span className="flex items-center gap-2">
          <Icon className={cn("size-3.5 shrink-0", accent.text)} aria-hidden />
          <span className="text-sm text-muted-foreground transition-colors group-hover:text-foreground">
            {def.label}
          </span>
        </span>
        <span className="font-mono text-xs font-medium tabular-nums text-muted-foreground">
          {count.toLocaleString("en-US")}
        </span>
      </Link>
    </li>
  );
}

function TextLink({
  href,
  children,
  vouch,
}: {
  href: string;
  children: React.ReactNode;
  vouch?: boolean;
}) {
  return (
    <li>
      <Link
        href={href}
        {...externalLinkProps(href, { vouch })}
        className="block py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        {children}
      </Link>
    </li>
  );
}

export function Footer() {
  const counts = getCountsByType();
  const roles = audiences
    .map((a) => ({ ...a, count: getByAudience(a.slug).length }))
    .filter((a) => a.count > 0);

  return (
    <footer className="mt-24 border-t-2 border-foreground bg-secondary">
      <Container className="py-12 lg:py-16">
        <h2 className="sr-only">Site footer — browse AgentsCamp</h2>

        {/* Balanced 12-col editorial footer: brand anchored left, 3 even-height link groups */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" aria-label="AgentsCamp home" className="text-base">
              <Logo />
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {site.description}
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/sponsor"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Sponsor
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="https://x.com/agentscamp"
                  {...externalLinkProps("https://x.com/agentscamp", {
                    vouch: true,
                  })}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  X ({site.xHandle})
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <Eyebrow as="h3" className="mb-3 text-foreground">
              Read
            </Eyebrow>
            <ul className="space-y-0.5">
              <TypeLink def={contentTypes.guide} count={counts.guide} />
              <TypeLink def={contentTypes.news} count={counts.news} />
              <TypeLink def={contentTypes.tool} count={counts.tool} />
              <TypeLink def={contentTypes.glossary} count={counts.glossary} />
              <TextLink href="/topics">Topics</TextLink>
              <TextLink href="/calculators">Calculators</TextLink>
            </ul>
          </div>

          <div className="md:col-span-2">
            <Eyebrow as="h3" className="mb-3 text-foreground">
              For Claude Code
            </Eyebrow>
            <ul className="space-y-0.5">
              <TypeLink def={contentTypes.agent} count={counts.agent} />
              <TypeLink def={contentTypes.skill} count={counts.skill} />
              <TypeLink def={contentTypes.command} count={counts.command} />
              <TextLink href="/how-to-use">How to use</TextLink>
              <TextLink href="https://www.npmjs.com/package/agentscamp" vouch>
                npm: agentscamp
              </TextLink>
              <TextLink
                href="https://github.com/imtiazrayhan/agentscamp-library"
                vouch
              >
                GitHub library
              </TextLink>
            </ul>
          </div>

          <div className="md:col-span-4">
            <Eyebrow as="h3" className="mb-3 text-foreground">
              Start here
            </Eyebrow>
            <ul className="space-y-0.5 sm:columns-2 sm:gap-x-6">
              {roles.map((r) => (
                <TextLink key={r.slug} href={`/for/${r.slug}`}>
                  {r.label}
                </TextLink>
              ))}
              <TextLink href="/for">All role paths →</TextLink>
            </ul>
          </div>
        </div>

        {/* Symmetrical 5-col studio projects strip */}
        <div className="mt-12 border-t border-border pt-8">
          <Eyebrow as="h3" className="mb-4 text-foreground">
            Our projects
          </Eyebrow>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {network.map((n) => {
              const Icon = networkIcons[n.id];
              return (
                <li key={n.id}>
                  <Link
                    href={n.url}
                    {...externalLinkProps(n.url)}
                    className="group flex h-full flex-col justify-between gap-3 rounded-lg border border-border bg-card p-4 transition-[border-color,box-shadow] duration-200 hover:border-foreground hover:shadow-raised"
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                        <Icon
                          className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                          aria-hidden
                        />
                        {n.name}
                      </span>
                      <ArrowUpRight
                        className="size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                        aria-hidden
                      />
                    </span>
                    <span className="block text-xs leading-relaxed text-muted-foreground">
                      {n.tagline}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getUTCFullYear()} AgentsCamp. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono font-medium">
            {endpoints.map((e) => (
              <li key={e.href}>
                <Link
                  href={e.href}
                  target="_blank"
                  className="transition-colors hover:text-foreground"
                >
                  {e.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
