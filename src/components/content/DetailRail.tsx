import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Panel } from "@/components/ui/panel";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Toc } from "./Toc";
import { extractToc } from "@/lib/toc";
import { externalLinkProps } from "@/lib/utils";
import { formatDate, pageDates, titleCaseLabel } from "@/lib/format";
import type { ContentItem } from "@/lib/content/types";
import type { SponsorCampaign } from "@/lib/sponsors";
import { SponsorCard } from "@/components/sponsors/SponsorSlot";

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");
const factLink = "font-medium text-primary hover:underline";

function Fact({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-3 py-2 first:pt-0 last:pb-0">
      <dt className="w-20 shrink-0 font-mono text-xs text-muted-foreground">
        {label}
      </dt>
      <dd className="min-w-0 flex-1 break-words text-sm text-foreground">
        {children}
      </dd>
    </div>
  );
}

function ToolFacts({
  item,
  categoryHref,
  pricingHref,
}: {
  item: Extract<ContentItem, { type: "tool" }>;
  categoryHref?: string;
  pricingHref?: string;
}) {
  const pricing = item.pricing.replace("-", " ");
  const links = item.sameAs.filter((u) => u !== item.url && u !== item.repo);
  return (
    <>
      <Fact label="Pricing">
        {pricingHref ? (
          <Link href={pricingHref} className={`capitalize ${factLink}`}>
            {pricing}
          </Link>
        ) : (
          <span className="capitalize">{pricing}</span>
        )}
      </Fact>
      <Fact label="Category">
        {categoryHref ? (
          <Link href={categoryHref} className={factLink}>
            {titleCaseLabel(item.category)}
          </Link>
        ) : (
          <span>{titleCaseLabel(item.category)}</span>
        )}
      </Fact>
      {item.os.length > 0 && (
        <Fact label="Platforms">{item.os.join(", ")}</Fact>
      )}
      {item.license && <Fact label="License">{item.license}</Fact>}
      <Fact label="Website">
        <a href={item.url} {...externalLinkProps(item.url)} className={factLink}>
          {host(item.url)}
        </a>
      </Fact>
      {item.repo && (
        <Fact label="Source">
          <a
            href={item.repo}
            {...externalLinkProps(item.repo)}
            className={factLink}
          >
            {host(item.repo)}
          </a>
        </Fact>
      )}
      {links.length > 0 && (
        <Fact label="Links">
          <ul className="space-y-1">
            {links.map((u) => (
              <li key={u}>
                <a href={u} {...externalLinkProps(u)} className={factLink}>
                  {host(u)}
                </a>
              </li>
            ))}
          </ul>
        </Fact>
      )}
    </>
  );
}

const ToolNames = ({ names }: { names: string[] }) => (
  <span className="font-mono text-xs">{names.join(", ")}</span>
);

function InstallableFacts({ item }: { item: ContentItem }) {
  if (item.type === "agent") {
    return (
      <>
        <Fact label="Model">
          <span className="capitalize">{item.model}</span>
        </Fact>
        <Fact label="Tools">
          {item.tools?.length ? <ToolNames names={item.tools} /> : "All tools"}
        </Fact>
      </>
    );
  }
  if (item.type === "skill") {
    return (
      <>
        {item.userInvocable && (
          <Fact label="Invoke">
            <code className="font-mono text-xs">/{item.slug}</code>
          </Fact>
        )}
        {item.version && <Fact label="Version">v{item.version}</Fact>}
        {item.multiFile && <Fact label="Files">Multi-file</Fact>}
        {!!item.allowedTools?.length && (
          <Fact label="Tools">
            <ToolNames names={item.allowedTools} />
          </Fact>
        )}
      </>
    );
  }
  if (item.type === "command") {
    return (
      <>
        <Fact label="Command">
          <code className="font-mono text-xs">/{item.slug}</code>
        </Fact>
        {item.argumentHint && (
          <Fact label="Arguments">
            <code className="font-mono text-xs">{item.argumentHint}</code>
          </Fact>
        )}
        {item.model && (
          <Fact label="Model">
            <span className="capitalize">{item.model}</span>
          </Fact>
        )}
        {!!item.allowedTools?.length && (
          <Fact label="Tools">
            <ToolNames names={item.allowedTools} />
          </Fact>
        )}
      </>
    );
  }
  return null;
}

export function DetailRail({
  item,
  showSpecSheet = true,
  railCampaign = null,
  categoryHref,
  pricingHref,
  alternatives = [],
  alternativesHref,
}: {
  item: ContentItem;
  showSpecSheet?: boolean;
  railCampaign?: SponsorCampaign | null;
  categoryHref?: string;
  pricingHref?: string;
  alternatives?: ContentItem[];
  alternativesHref?: string;
}) {
  const toc = item.body ? extractToc(item.body) : [];
  const dates = pageDates(item);

  return (
    <aside
      className={
        showSpecSheet ? "mb-8 lg:mb-0" : "hidden lg:block"
      }
    >
      <div className="space-y-6 lg:sticky lg:top-24 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto lg:overscroll-contain lg:pr-1">
        {toc.length >= 2 && (
          <div className="hidden lg:block">
            <Toc items={toc} />
          </div>
        )}

        {showSpecSheet && (
          <Panel variant="raised" padding="md">
            <Eyebrow className="mb-3 text-primary">At a glance</Eyebrow>
            <dl className="divide-y divide-border">
              {item.type === "tool" ? (
                <ToolFacts
                  item={item}
                  categoryHref={categoryHref}
                  pricingHref={pricingHref}
                />
              ) : (
                <InstallableFacts item={item} />
              )}
              {dates.date && (
                <Fact label={dates.label}>
                  <time
                    dateTime={dates.date}
                    className="font-mono text-xs tabular-nums"
                  >
                    {formatDate(dates.date)}
                  </time>
                </Fact>
              )}
              {dates.reviewed && (
                <Fact label="Reviewed">
                  <time
                    dateTime={dates.reviewed}
                    className="font-mono text-xs tabular-nums"
                  >
                    {formatDate(dates.reviewed)}
                  </time>
                </Fact>
              )}
            </dl>
          </Panel>
        )}

        {alternatives.length > 0 && (
          <Panel variant="raised" padding="md" asChild className="hidden lg:block">
            <nav aria-label="Alternatives" className="text-sm">
              <Eyebrow className="mb-3">Top alternatives</Eyebrow>
              <ul className="divide-y divide-border">
                {alternatives.map((alt) => (
                  <li key={alt.slug}>
                    <Link
                      href={alt.href}
                      className="flex items-center justify-between py-2 text-muted-foreground transition-colors first:pt-0 hover:text-primary"
                    >
                      <span>{alt.title}</span>
                      <ArrowRight className="size-3.5 text-border-strong" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
              {alternativesHref && (
                <Link
                  href={alternativesHref}
                  className={`group mt-3 inline-flex items-center gap-1 ${factLink}`}
                >
                  <span>Compare all alternatives</span>
                  <ArrowRight
                    className="size-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Link>
              )}
            </nav>
          </Panel>
        )}

        {railCampaign && (
          <div className="hidden lg:block">
            <SponsorCard slot="rail" campaign={railCampaign} layout="rail" />
          </div>
        )}
      </div>
    </aside>
  );
}
