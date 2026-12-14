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
 * Lightweight weekly AI recap signup backed by Resend Contacts, paired with
 * direct RSS and X follow links for readers who prefer feeds over email.
 */
export function DigestSignup({
  source,
  feedHref = "/news/feed.xml",
  feedLabel = "News RSS",
  heading = "Get the weekly AI recap",
  description = "One Sunday dispatch covering the week's primary-sourced model releases, coding-agent updates, and refreshed comparisons. No hype, no daily spam.",
  className,
}: {
  source: "news-index" | "news-detail" | "guide-detail";
  feedHref?: string;
  feedLabel?: string;
  heading?: string;
  description?: string;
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

  return (
    <Panel
      variant="recessed"
      className={cn(className)}
      aria-label="Weekly AI recap subscription"
    >
      <Eyebrow className="mb-2">{heading}</Eyebrow>
      <p className="text-sm text-muted-foreground">{description}</p>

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
            className="h-10 flex-1 rounded-md border border-input bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground"
          />
          <Button type="submit" disabled={pending}>
            {pending ? "Subscribing…" : "Subscribe"}
          </Button>
        </form>
      )}

      {state.status === "error" && state.message && (
        <p role="alert" className="mt-2 text-xs text-destructive">
          {state.message}
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
        <a
          href={feedHref}
          className="inline-flex items-center gap-1 hover:text-foreground"
        >
          <Rss className="size-3.5" aria-hidden />
          {feedLabel}
        </a>
        <a
          href={`https://x.com/${site.xHandle.slice(1)}`}
          {...externalLinkProps(`https://x.com/${site.xHandle.slice(1)}`, {
            vouch: true,
          })}
          className="hover:text-foreground"
        >
          Follow {site.xHandle}
        </a>
      </div>
    </Panel>
  );
}
