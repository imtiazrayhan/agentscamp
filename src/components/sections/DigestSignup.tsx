"use client";

import { useActionState, useEffect, useId, useRef } from "react";
import { Check, Rss } from "lucide-react";
import { Panel } from "@/components/ui/panel";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { subscribeDigest, type SubscribeState } from "@/app/actions/subscribe";
import { track } from "@/lib/analytics";
import { site } from "@/lib/site";
import { cn, externalLinkProps } from "@/lib/utils";

const initial: SubscribeState = { status: "idle" };

/**
 * Weekly AI recap subscription band backed by Resend Contacts, with RSS and X
 * alternatives.
 *   - `horizontal`: bold deep forest-emerald editorial plate for page closers.
 *   - `stacked`:    calm hairline studio-gray card for rails and inline slots.
 */
export function DigestSignup({
  source,
  feedHref = "/news/feed.xml",
  feedLabel = "News RSS",
  heading = "Get the weekly AI recap",
  description = "One Sunday dispatch covering the week's primary-sourced model releases, coding-agent updates, and refreshed comparisons. No hype, no daily spam.",
  layout = "stacked",
  className,
}: {
  source: "home" | "news-index" | "news-detail" | "guide-detail" | "guide-table";
  feedHref?: string;
  feedLabel?: string;
  heading?: string;
  description?: string;
  layout?: "stacked" | "horizontal" | "compact";
  className?: string;
}) {
  const [state, action, pending] = useActionState(subscribeDigest, initial);
  const inputId = useId();
  const trackedRef = useRef(false);

  useEffect(() => {
    if (state.status === "subscribed" && !trackedRef.current) {
      trackedRef.current = true;
      track("newsletter_subscribe", { source });
    }
  }, [state.status, source]);

  if (layout === "compact") {
    return (
      <div className={cn("min-w-0", className)}>
        <Eyebrow as="p" className="text-primary">
          {heading}
        </Eyebrow>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          {description}
        </p>
        {state.status === "subscribed" ? (
          <p
            role="status"
            className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-primary"
          >
            <Check className="size-3.5 shrink-0" aria-hidden />
            {state.message}
          </p>
        ) : (
          <form
            action={action}
            noValidate
            className="mt-2.5 flex items-center gap-1.5"
          >
            <div aria-hidden className="sr-only">
              <label htmlFor={`${inputId}-website`}>Website</label>
              <input
                id={`${inputId}-website`}
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            <label htmlFor={inputId} className="sr-only">
              Email address
            </label>
            <input
              id={inputId}
              name="email"
              type="email"
              required
              autoComplete="email"
              defaultValue={state.email ?? ""}
              placeholder="you@company.com"
              aria-invalid={state.status === "error" || undefined}
              className="h-8 min-w-0 flex-1 rounded-full border border-input bg-card px-3 text-xs text-foreground transition-colors placeholder:text-muted-foreground hover:border-foreground focus:border-foreground"
            />
            <Button type="submit" size="sm" disabled={pending} className="h-8 px-3 text-xs">
              {pending ? "…" : "Join"}
            </Button>
          </form>
        )}
        {state.status === "error" && state.message && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-destructive">
            {state.message}
          </p>
        )}
      </div>
    );
  }

  const wide = layout === "horizontal";

  if (wide) {
    return (
      <section
        aria-label="Weekly AI recap subscription"
        className={cn(
          "border border-primary-deep bg-primary p-8 text-primary-foreground lg:p-12",
          className,
        )}
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-primary-soft">
              {heading}
            </p>
            <h2 className="display-lead mt-3 text-primary-foreground">
              The Sunday dispatch,{" "}
              <span className="italic text-primary-soft">with sources.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-primary-soft sm:text-base">
              {description}
            </p>
          </div>

          <div className="lg:col-span-6">
            {state.status === "subscribed" ? (
              <p
                role="status"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary-foreground"
              >
                <Check className="size-4 shrink-0" aria-hidden />
                {state.message}
              </p>
            ) : (
              <form
                action={action}
                noValidate
                className="flex flex-col gap-3 sm:flex-row"
              >
                <div aria-hidden className="sr-only">
                  <label htmlFor={`${inputId}-website`}>Website</label>
                  <input
                    id={`${inputId}-website`}
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>
                <label htmlFor={inputId} className="sr-only">
                  Email address
                </label>
                <input
                  id={inputId}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  defaultValue={state.email ?? ""}
                  placeholder="you@company.com"
                  aria-invalid={state.status === "error" || undefined}
                  className="h-11 flex-1 rounded-full border border-primary-foreground bg-card px-4 text-sm text-foreground transition-colors placeholder:text-muted-foreground"
                />
                <Button
                  type="submit"
                  size="lg"
                  disabled={pending}
                  className="bg-obsidian text-obsidian-foreground hover:bg-obsidian-surface"
                >
                  {pending ? "Subscribing…" : "Subscribe"}
                </Button>
              </form>
            )}

            {state.status === "error" && state.message && (
              <p
                role="alert"
                className="mt-3 text-xs font-medium text-primary-foreground underline underline-offset-4"
              >
                {state.message}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 font-mono text-xs font-medium text-primary-soft">
              <a
                href={feedHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-primary-foreground"
              >
                <Rss className="size-3.5" aria-hidden />
                {feedLabel}
              </a>
              <a
                href={`https://x.com/${site.xHandle.slice(1)}`}
                {...externalLinkProps(
                  `https://x.com/${site.xHandle.slice(1)}`,
                  { vouch: true },
                )}
                className="transition-colors hover:text-primary-foreground"
              >
                Follow {site.xHandle}
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <Panel
      variant="recessed"
      padding="md"
      className={cn("border-t-2 border-t-primary", className)}
      aria-label="Weekly AI recap subscription"
    >
      <Eyebrow className="mb-2 text-primary">{heading}</Eyebrow>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>

      {state.status === "subscribed" ? (
        <p
          role="status"
          className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary"
        >
          <Check className="size-4 shrink-0" aria-hidden />
          {state.message}
        </p>
      ) : (
        <form
          action={action}
          noValidate
          className="mt-4 flex flex-col gap-2 sm:flex-row"
        >
          <div aria-hidden className="sr-only">
            <label htmlFor={`${inputId}-website`}>Website</label>
            <input
              id={`${inputId}-website`}
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          <label htmlFor={inputId} className="sr-only">
            Email address
          </label>
          <input
            id={inputId}
            name="email"
            type="email"
            required
            autoComplete="email"
            defaultValue={state.email ?? ""}
            placeholder="you@company.com"
            aria-invalid={state.status === "error" || undefined}
            className="h-10 flex-1 rounded-full border border-input bg-card px-4 text-sm text-foreground transition-colors placeholder:text-muted-foreground hover:border-foreground focus:border-foreground"
          />
          <Button type="submit" disabled={pending}>
            {pending ? "Subscribing…" : "Subscribe"}
          </Button>
        </form>
      )}

      {state.status === "error" && state.message && (
        <p role="alert" className="mt-2 text-xs font-medium text-destructive">
          {state.message}
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
        <a
          href={feedHref}
          className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
        >
          <Rss className="size-3.5" aria-hidden />
          {feedLabel}
        </a>
        <a
          href={`https://x.com/${site.xHandle.slice(1)}`}
          {...externalLinkProps(`https://x.com/${site.xHandle.slice(1)}`, {
            vouch: true,
          })}
          className="transition-colors hover:text-foreground"
        >
          Follow {site.xHandle}
        </a>
      </div>
    </Panel>
  );
}
