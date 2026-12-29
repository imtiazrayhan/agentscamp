"use client";

import { createContext, useContext, useEffect, useId, useState, type ReactNode } from "react";
import { ArrowRight, RotateCcw, SlidersHorizontal } from "lucide-react";
import { CopyButton } from "@/components/content/CopyButton";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Panel } from "@/components/ui/panel";
import { track } from "@/lib/analytics";
import {
  comparePlans,
  defaults,
  numericKeys,
  parseField,
  pickerHref,
  readPickerUrl,
  type NumericKey,
  type PlanInputs,
} from "@/lib/calculators/claude-plans";
import { site } from "@/lib/site";
import { cn, externalLinkProps } from "@/lib/utils";

const sources = [
  ["Pricing", "https://claude.com/pricing"],
  [
    "API credits",
    "https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans",
  ],
  ["Team", "https://support.claude.com/en/articles/9266767-what-is-the-team-plan"],
  [
    "Enterprise",
    "https://support.claude.com/en/articles/11526368-how-am-i-billed-for-my-enterprise-plan",
  ],
];

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  trailingZeroDisplay: "stripIfInteger",
});
const usd = currency.format;

function Choices<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: [T, string][];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1.5 text-xs font-medium">{label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map(([key, text]) => (
          <button
            key={key}
            type="button"
            aria-pressed={value === key}
            onClick={() => onChange(key)}
            className={cn(
              "min-h-9 cursor-pointer rounded-full border px-3 text-xs font-medium transition-colors",
              value === key
                ? "border-foreground bg-foreground text-card"
                : "border-border-strong hover:border-foreground",
            )}
          >
            {text}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

// Keep partial decimal input (for example "12.") intact while typing.
type Drafts = Partial<Record<NumericKey, string>>;
function validate(input: PlanInputs, drafts: Drafts) {
  const values = { ...input };
  const errors: Drafts = {};
  for (const key of numericKeys) {
    if (input.scope === "solo" && key !== "api" && key !== "other") continue;
    if (drafts[key] === undefined) continue;
    const value = parseField(key, drafts[key]);
    if (value !== null) values[key] = value;
    else
      errors[key] =
        key === "standard" || key === "premium"
          ? "Enter a whole number from 0 to 100,000."
          : "Enter $0 to $10,000,000 with up to two decimal places.";
  }
  if (
    input.scope !== "solo" &&
    !errors.standard &&
    !errors.premium &&
    values.standard + values.premium < 2
  ) {
    errors.standard = "Enter at least two people across both groups.";
  }
  return { values, errors, valid: Object.keys(errors).length === 0 };
}

function Results({ input }: { input: PlanInputs }) {
  const { rows, pick, alternative, savings } = comparePlans(input);
  const solo = input.scope === "solo";
  const seats = input.standard + input.premium;
  const enterprise = rows.find((row) => row.plan === "Enterprise");
  const team = rows.find((row) => row.plan === "Team");
  const delta = Math.round(savings * 100) / 100;

  return (
    <div className="rounded-lg border border-border bg-secondary p-4 tabular-nums @min-[58rem]:p-5">
      <div role="status" aria-atomic="true">
        <Eyebrow className="text-primary">Suggested plan</Eyebrow>
        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-2 font-semibold tracking-tight">
          <span className="text-xl">{pick.plan}</span>
          <span className="text-2xl @min-[58rem]:text-3xl">
            {usd(pick.total)}
            <span className="text-sm font-normal tracking-normal"> / month</span>
          </span>
        </div>
        {alternative && (
          <p className="mt-1 text-sm">
            {delta > 0 ? (
              <>
                Save <strong>{usd(delta)}/month</strong> vs {alternative.plan} at this usage.
              </>
            ) : (
              <>
                {pick.plan} and {alternative.plan} cost the same to the nearest cent.
              </>
            )}
          </p>
        )}
      </div>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        {usd(pick.fee)} plan
        {pick.usage > 0 && <> + {usd(pick.usage)} metered use</>}
        {" + "}
        {usd(input.api)} API
        {pick.used > 0 && <> − {usd(pick.used)} credit</>}
        {input.other > 0 && <> + {usd(input.other)} other charges</>}.
        {pick.annual && <> Annual subscription billed upfront at {usd(pick.fee * 12)}.</>}
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-right text-xs leading-5">
          <caption className="sr-only">
            Monthly estimates including the API and other charges entered above
          </caption>
          <thead className="text-muted-foreground">
            <tr>
              <th className="pb-1 text-left font-medium" scope="col">
                Plan
              </th>
              <th className="px-1 pb-1 font-medium" scope="col">
                Base
              </th>
              <th className="px-1 pb-1 font-medium" scope="col">
                Credit used
              </th>
              <th className="pb-1 font-medium" scope="col">
                Total/mo
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.plan}
                className={cn("border-t border-border", row === pick && "font-semibold text-primary")}
              >
                <th scope="row" className="py-1.5 text-left font-medium">
                  {row.plan}
                  {!row.fits && <span aria-hidden> *</span>}
                  {!row.fits && <span className="sr-only"> (outside selected requirements)</span>}
                </th>
                <td className="px-1">{usd(row.fee)}</td>
                <td className="px-1">
                  {row.credit ? (
                    <>
                      {usd(row.used)} / {usd(row.credit)}
                    </>
                  ) : (
                    "—"
                  )}
                </td>
                <td>{usd(row.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 space-y-1.5 text-xs leading-relaxed text-muted-foreground">
        {solo && (
          <>
            {rows.some((row) => !row.fits) && (
              <p>
                * Below the suggested starting tier for{" "}
                {input.intensity === "allday"
                  ? "parallel all-day sessions"
                  : input.intensity === "heavy"
                    ? "heavy coding"
                    : input.code
                      ? "Claude Code, Cowork or Opus"
                      : "everyday work"}
                . Actual limits vary.
              </p>
            )}
            <p>
              Annual Pro saves $40 a year. Max and Ultra bill monthly.
              {input.credits && (
                <>
                  {" "}
                  With claimed credits, Max costs less than Pro from {input.annual
                    ? "$83.34"
                    : "$80.01"}{" "}
                  in eligible monthly API spend.
                </>
              )}
            </p>
          </>
        )}
        {team && (
          <p>
            {team.fits ? "" : "* Team lacks the Enterprise controls you selected. "}
            Annual Team billing {input.annual ? "saves" : "would save"}{" "}
            {usd(input.standard * 60 + input.premium * 300)} a year on {seats} seats.
            {input.credits && " The shared credit pool tops out at $500 a month."}
          </p>
        )}
        {enterprise && (
          <p>
            {seats > 150 && "Team stops at 150 seats. "}
            Self-serve Enterprise bills {Math.max(20, seats)} seats annually
            {seats < 20 && " (20 minimum)"} plus {usd(enterprise.usage)}/month in estimated app usage. No
            bundled API credit.
          </p>
        )}
      </div>
    </div>
  );
}

// The guide has a second standalone link after its first comparison table.
// Keep both links in sync without putting readers' figures in the article URL.
const EstimateHref = createContext<string | null>(null);

export function ClaudeEstimateLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  const estimate = useContext(EstimateHref);
  return (
    <a
      href={estimate ?? href}
      className={className}
      onClick={() => track("guide_widget", { widget: "claude_plan", action: "open_picker" })}
    >
      {children}
    </a>
  );
}

export function ClaudePlanPicker({
  standalone = false,
  children,
}: {
  standalone?: boolean;
  children?: ReactNode;
}) {
  const id = useId();
  const [input, setInput] = useState(defaults);
  const [drafts, setDrafts] = useState<Drafts>({});
  const { values, errors, valid } = validate(input, drafts);
  const solo = input.scope === "solo";
  const seats = values.standard + values.premium;
  const href = pickerHref(values);

  // Read on mount and navigation. Only explicit edits write to history, so a
  // hydration pass can never replace a shared estimate with the defaults.
  useEffect(() => {
    if (!standalone) return;
    function restore() {
      setInput(readPickerUrl(new URL(window.location.href)));
      setDrafts({});
    }
    restore();
    window.addEventListener("popstate", restore);
    window.addEventListener("hashchange", restore);
    return () => {
      window.removeEventListener("popstate", restore);
      window.removeEventListener("hashchange", restore);
    };
  }, [standalone]);

  function update(changes: Partial<PlanInputs>, action?: string, fields = drafts) {
    const next = { ...input, ...changes };
    setInput(next);
    setDrafts(fields);
    if (action) track("guide_widget", { widget: "claude_plan", action });
    if (standalone) {
      const estimate = validate(next, fields);
      if (estimate.valid) {
        window.history.replaceState(null, "", pickerHref(estimate.values, window.location.href));
      }
    }
  }

  function field(key: NumericKey, label: string) {
    const count = key === "standard" || key === "premium";
    const inputId = id + "-" + key;
    const errorId = inputId + "-error";
    return (
      <div className="flex min-w-0 flex-col text-xs font-medium">
        <label htmlFor={inputId} className="mb-1.5 grow">
          {label}
        </label>
        <span
          className={cn(
            "flex items-center gap-2 rounded-md border bg-card px-3 focus-within:ring-2 focus-within:ring-primary",
            errors[key] ? "border-destructive" : "border-border-strong",
          )}
        >
          {!count && (
            <span aria-hidden className="text-muted-foreground">
              $
            </span>
          )}
          <input
            id={inputId}
            type="text"
            inputMode={count ? "numeric" : "decimal"}
            autoComplete="off"
            value={drafts[key] ?? String(input[key])}
            onChange={(event) => update({}, undefined, { ...drafts, [key]: event.target.value })}
            onFocus={(event) => event.target.select()}
            placeholder="0"
            aria-invalid={!!errors[key]}
            aria-describedby={errors[key] ? errorId : undefined}
            className="h-10 w-full min-w-0 bg-transparent text-base font-medium tabular-nums outline-none"
          />
        </span>
        {errors[key] && (
          <span className="mt-1 text-destructive" id={errorId}>
            {errors[key]}
          </span>
        )}
      </div>
    );
  }

  const picker = (
    <Panel
      id="claude-plan-picker"
      role="region"
      aria-label="Interactive Claude plan picker"
      className="@container mb-8 scroll-mt-24 space-y-5 p-4 text-sm text-foreground sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="size-4 text-primary" aria-hidden />
          <Eyebrow>Claude plan picker</Eyebrow>
        </div>
        <button
          type="button"
          onClick={() => update(defaults, "reset", {})}
          className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
        >
          <RotateCcw className="size-3.5" aria-hidden /> Reset
        </button>
      </div>
      <div className="grid min-w-0 grid-cols-1 gap-5 @min-[51rem]:grid-cols-2 @min-[58rem]:gap-10">
        <div className="min-w-0 space-y-5">
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            <Choices
              label="Who needs Claude?"
              value={input.scope}
              options={[
                ["solo", "Just me"],
                ["team", "Team"],
                ["enterprise", "Enterprise"],
              ]}
              onChange={(scope) => update({ scope }, scope)}
            />
            {(solo || seats <= 150) && (
              <Choices
                label={solo ? "Pro billing" : "Team billing"}
                value={input.annual ? "annual" : "monthly"}
                options={[
                  ["monthly", "Monthly"],
                  ["annual", "Annual"],
                ]}
                onChange={(key) => update({ annual: key === "annual" }, key)}
              />
            )}
          </div>
          {solo ? (
            <div className="space-y-3">
              <Choices
                label="Typical workload"
                value={input.intensity}
                options={[
                  ["light", "Occasional"],
                  ["daily", "Everyday"],
                  ["heavy", "Heavy coding"],
                  ["allday", "All-day parallel sessions"],
                ]}
                onChange={(intensity) => update({ intensity }, intensity)}
              />
              <label className="flex cursor-pointer items-start gap-2 text-sm">
                <input
                  type="checkbox"
                  className="mt-0.5 size-4 shrink-0"
                  checked={input.code}
                  onChange={(event) => update({ code: event.target.checked }, "features")}
                />
                I need Claude Code, Cowork or Opus
              </label>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs leading-relaxed text-muted-foreground">
                {input.scope === "team"
                  ? "Compare 2–150 Team seats with self-serve Enterprise. Use Premium for heavier workloads."
                  : "Choose Enterprise if you require controls like SCIM or audit logs. Group users by their equivalent Team seat for comparison."}
              </p>
              <div className="grid grid-cols-2 gap-3">
                {field("standard", "Standard seats")}
                {field("premium", "Premium seats")}
              </div>
              <details className="rounded-md bg-secondary px-3 py-2.5 text-xs">
                <summary className="cursor-pointer font-medium leading-relaxed">
                  Enterprise usage · {usd(values.standardUsage)} / {usd(values.premiumUsage)} per user
                  {values.standardUsage === defaults.standardUsage &&
                    values.premiumUsage === defaults.premiumUsage &&
                    " (example)"}
                </summary>
                <p className="my-2.5 leading-relaxed text-muted-foreground">
                  The starting rates are examples. Enter each group's monthly Claude app, Code and Cowork
                  usage at API prices. Keep these costs out of the spending fields below.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {field("standardUsage", "Per Standard user")}
                  {field("premiumUsage", "Per Premium user")}
                </div>
              </details>
            </div>
          )}

          <div className="space-y-3 border-t border-border pt-4">
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <p className="font-semibold">
                Monthly spending{" "}
                <span className="text-xs font-normal text-muted-foreground">before credits</span>
              </p>
              <button
                type="button"
                className="min-h-8 cursor-pointer text-xs font-medium text-primary hover:underline"
                onClick={() => update({}, "example", { ...drafts, api: "100" })}
              >
                Try $100 in API spend
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {field("api", "Eligible API spend")}
              {field("other", "Excluded charges")}
            </div>
            <details className="text-xs leading-relaxed text-muted-foreground">
              <summary className="cursor-pointer font-medium text-primary">
                Which charges qualify?
              </summary>
              <p className="mt-2">
                <strong>Eligible</strong> · Direct API calls, batches, Playground and Managed Agents in
                the linked Console organization. Self-run <code>claude -p</code> and Agent SDK calls
                qualify with that organization's API key.
              </p>
              <p className="mt-2">
                <strong>Excluded</strong> · Separately billed interactive Code, GitHub Action, IDE or
                desktop launches, extra app usage, third-party billing and cloud providers. Count only
                charges you expect on every plan. Leave out sessions covered by your subscription.
              </p>
            </details>
            <div>
              <label className="flex cursor-pointer items-start gap-2">
                <input
                  type="checkbox"
                  className="mt-0.5 size-4 shrink-0"
                  checked={input.credits}
                  onChange={(event) => update({ credits: event.target.checked }, "credits")}
                />
                Apply claimed monthly API credits
              </label>
              <p className="ml-6 mt-1 text-xs leading-relaxed text-muted-foreground">
                After seven days, link one Console organization to claim credits. Unused credit expires
                each month.
              </p>
            </div>
          </div>
        </div>
        <div className="min-w-0 space-y-4">
          {valid ? (
            <>
              <Results input={values} />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <CopyButton
                    getText={() => site.url + href}
                    label="Copy estimate link"
                    copiedLabel="Link copied"
                    eventLabel="claude_plan_share_link"
                  />
                  <span className="text-xs text-muted-foreground">Links include your figures.</span>
                </div>
                {!standalone && (
                  <ClaudeEstimateLink
                    href={href}
                    className="inline-flex min-h-9 items-center gap-1 text-xs font-medium text-primary hover:underline"
                  >
                    Open standalone picker <ArrowRight className="size-3" aria-hidden />
                  </ClaudeEstimateLink>
                )}
              </div>
            </>
          ) : (
            <p role="alert" className="text-sm text-destructive">
              Check the highlighted fields to see and share your estimate.
            </p>
          )}
        </div>
      </div>
      <div className="flex flex-wrap gap-x-3 gap-y-1 border-t border-border pt-3 text-xs text-muted-foreground">
        <span>US web prices before tax · Dec 29, 2026</span>
        {sources.map(([label, url]) => (
          <a
            key={url}
            href={url}
            {...externalLinkProps(url)}
            className="underline underline-offset-2 hover:text-foreground"
          >
            {label}
          </a>
        ))}
      </div>
    </Panel>
  );

  if (standalone) return picker;
  return (
    <EstimateHref.Provider value={valid ? href : "#claude-plan-picker"}>
      {picker}
      {children}
    </EstimateHref.Provider>
  );
}
