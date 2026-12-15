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
 * alternatives. Supports both compact (in-article) and horizontal wide layouts.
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
  source: "home" | "news-index" | "news-detail" | "guide-detail";
  feedHref?: string;
  feedLabel?: string;
  heading?: string;
  description?: string;
  layout?: "stacked" | "horizontal";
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

  const wide = layout === "horizontal";

  return (
    <Panel
      variant="recessed"
      padding="md"
      className={cn(
        wide && "grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center",
        className,
      )}
      aria-label="Weekly AI recap subscription"
    >
      <div className={cn(wide && "lg:col-span-6")}>
        <Eyebrow className="mb-2 text-primary">{heading}</Eyebrow>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>

      <div className={cn(wide && "lg:col-span-6")}>
        {state.status === "subscribed" ? (
          <p
            role="status"
            className={cn(
              "inline-flex items-center gap-2 text-sm font-medium text-primary",
              !wide && "mt-4",
            )}
          >
            <Check className="size-4 shrink-0" aria-hidden />
            {state.message}
          </p>
        ) : (
          <form
            action={action}
            noValidate
            className={cn("flex flex-col gap-2 sm:flex-row", !wide && "mt-4")}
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
              className="h-10 flex-1 rounded-md border border-input bg-card px-3 text-sm text-foreground shadow-card transition-colors placeholder:text-muted-foreground hover:border-foreground focus:border-foreground"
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
      </div>
    </Panel>
  );
}
