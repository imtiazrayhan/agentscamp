// US web pricing, checked 2026-12-29. Sources are linked in ClaudePlanPicker.
// Keep this module independent of the content loader so both pages can use it.
export type Scope = "solo" | "team" | "enterprise";
export type Intensity = "light" | "daily" | "heavy" | "allday";

export interface PlanInputs {
  scope: Scope;
  intensity: Intensity;
  code: boolean;
  annual: boolean;
  credits: boolean;
  api: number;
  other: number;
  standard: number;
  premium: number;
  standardUsage: number;
  premiumUsage: number;
}

export const defaults: PlanInputs = {
  scope: "solo",
  intensity: "daily",
  code: true,
  annual: true,
  credits: true,
  api: 0,
  other: 0,
  standard: 2,
  premium: 0,
  standardUsage: 15,
  premiumUsage: 180,
};

export interface PlanCost {
  plan: "Free" | "Pro" | "Max" | "Ultra" | "Team" | "Enterprise";
  annual: boolean;
  fee: number;
  usage: number;
  credit: number;
  used: number;
  total: number;
  fits: boolean;
}

// Compare in cents over 12 identical months. Rounding $200/12 before comparing
// would lose the annual Pro break-even at $83.34 of eligible API usage.
const cents = (amount: number) => Math.round(amount * 100);

export function comparePlans(input: PlanInputs) {
  const { scope, intensity, standard, premium, standardUsage, premiumUsage, api, other, annual } = input;
  const seats = standard + premium;
  const rows: PlanCost[] = [];

  function add(
    plan: PlanCost["plan"],
    annualBilling: boolean,
    invoice: number,
    allowance: number,
    fits: boolean,
    usage = 0,
  ) {
    const credit = input.credits ? allowance : 0;
    const used = Math.min(credit, api);
    const yearlyFee = annualBilling ? invoice : invoice * 12;
    const yearlyCost = cents(yearlyFee) + 12 * (cents(api) - cents(used) + cents(other) + cents(usage));
    rows.push({
      plan,
      annual: annualBilling,
      fee: yearlyFee / 12,
      usage,
      credit,
      used,
      total: yearlyCost / 1200,
      fits,
    });
  }

  if (scope === "solo") {
    add("Free", false, 0, 0, !input.code && intensity === "light");
    add("Pro", annual, annual ? 200 : 20, 0, intensity === "light" || intensity === "daily");
    add("Max", false, 100, 100, intensity !== "allday");
    add("Ultra", false, 200, 200, true);
  } else {
    if (seats >= 2 && seats <= 150) {
      const pool = standard * 20 + premium * 100;
      add(
        "Team",
        annual,
        annual ? pool * 12 : standard * 25 + premium * 125,
        Math.min(pool, 500),
        scope === "team",
      );
    }
    // Self-serve Enterprise has one seat type. The two groups model how much
    // those same people would consume at metered rates, on top of API spend.
    const usage = (standard * cents(standardUsage) + premium * cents(premiumUsage)) / 100;
    add("Enterprise", true, Math.max(20, seats) * 240, 0, true, usage);
  }

  const ranked = rows.filter((row) => row.fits).sort((a, b) => a.total - b.total);
  const [pick, alternative] = ranked;
  const savings = alternative ? (cents(alternative.total * 12) - cents(pick.total * 12)) / 1200 : 0;
  return { rows, pick, alternative, savings };
}

export const numericKeys = [
  "api",
  "other",
  "standard",
  "premium",
  "standardUsage",
  "premiumUsage",
] as const;
export type NumericKey = (typeof numericKeys)[number];

export function parseField(key: NumericKey, value: string): number | null {
  if (!value) return 0;
  const seats = key === "standard" || key === "premium";
  const valid = seats ? /^\d+$/ : /^(?:\d+\.?\d{0,2}|\.\d{1,2})$/;
  if (!valid.test(value)) return null;
  const amount = Number(value);
  return amount <= (seats ? 100000 : 10000000) ? amount : null;
}

export const pickerPath = "/calculators/claude-plan-picker";

// The original four options stay in the query. Keep new amounts in the
// fragment so they aren't sent to the web server with a calculator request.
export function pickerHref(input: PlanInputs, current = pickerPath) {
  const url = new URL(current, "https://agentscamp.com");
  const query = url.searchParams;
  query.set("scope", input.scope);
  query.set("intensity", input.intensity);
  query.set("code", input.code ? "1" : "0");
  query.set("annual", input.annual ? "1" : "0");
  const costs = new URLSearchParams();
  if (!input.credits) costs.set("credits", "0");
  for (const key of numericKeys) {
    if (input.scope === "solo" && key !== "api" && key !== "other") continue;
    if (input[key] !== defaults[key]) costs.set(key, String(input[key]));
  }
  if (costs.size || url.hash.startsWith("#costs=")) {
    url.hash = costs.size ? "costs=1&" + costs.toString() : "";
  }
  return url.pathname + url.search + url.hash;
}

export function readPickerUrl(url: URL): PlanInputs {
  const query = url.searchParams;
  const scope = query.get("scope");
  const intensity = query.get("intensity");
  const costs = new URLSearchParams(url.hash.slice(1));
  const values = { ...defaults };
  if (scope === "team" || scope === "enterprise") values.scope = scope;
  if (intensity === "light" || intensity === "heavy" || intensity === "allday")
    values.intensity = intensity;
  values.code = query.get("code") !== "0";
  values.annual = query.get("annual") !== "0";
  if (costs.get("costs") === "1") {
    values.credits = costs.get("credits") !== "0";
    for (const key of numericKeys) {
      const param = costs.get(key);
      if (param !== null) values[key] = parseField(key, param) ?? defaults[key];
    }
  }
  return values;
}
