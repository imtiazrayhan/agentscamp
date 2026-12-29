import { strict as assert } from "node:assert";
import { test } from "node:test";
import {
  comparePlans,
  defaults,
  parseField,
  pickerHref,
  readPickerUrl,
  type PlanInputs,
} from "../src/lib/calculators/claude-plans";

function compare(changes: Partial<PlanInputs>) {
  return comparePlans({ ...defaults, ...changes });
}

test("monthly Pro vs Max depends on where the $100 is billed", () => {
  const api = compare({ annual: false, api: 100 });
  assert.equal(api.pick.plan, "Max");
  assert.equal(api.pick.total, 100);
  assert.equal(api.savings, 20);
  const excluded = compare({ annual: false, other: 100 });
  assert.equal(excluded.pick.plan, "Pro");
  assert.equal(excluded.pick.total, 120);
  assert.equal(excluded.alternative.total, 200);
  const split = compare({ annual: false, api: 60, other: 40 });
  assert.equal(split.alternative.used, 60);
  assert.equal(split.alternative.total, 140);
});

test("break-even uses the annual invoice and handles ties", () => {
  assert.equal(compare({ annual: false, api: 80 }).savings, 0);
  assert.equal(compare({ annual: false, api: 80.01 }).pick.plan, "Max");
  assert.equal(compare({ api: 83.33 }).pick.plan, "Pro");
  assert.equal(compare({ api: 83.34 }).pick.plan, "Max");
  assert.equal(compare({}).pick.fee, 200 / 12);
  const tie = compare({ api: 234.56, other: 10.01 });
  assert.equal(tie.pick.total, 244.57);
  assert.equal(tie.alternative.plan, "Ultra");
  assert.equal(tie.savings, 0);
});

test("workload sets a minimum fit and unclaimed credits are worth zero", () => {
  assert.equal(compare({ intensity: "light", code: false }).pick.plan, "Free");
  assert.equal(compare({ intensity: "light", code: true }).pick.plan, "Pro");
  assert.equal(compare({ intensity: "heavy", api: 60, other: 15 }).pick.total, 115);
  assert.equal(compare({ intensity: "allday" }).pick.plan, "Ultra");
  const costs = compare({ credits: false, api: 300 });
  assert.equal(costs.pick.plan, "Pro");
  assert.ok(costs.rows.every((row) => row.used === 0));
});

test("guide mixed-seat example and Team pool cap", () => {
  const team = compare({ scope: "team", standard: 8, premium: 12, api: 400 });
  assert.equal(team.pick.plan, "Team");
  assert.equal(team.pick.credit, 500);
  assert.equal(team.pick.used, 400);
  assert.equal(team.pick.total, 1360);
  assert.equal(team.alternative.total, 3080);
  assert.equal(team.savings, 1720);
  const capped = compare({ scope: "team", standard: 0, premium: 6, api: 650, other: 30 });
  assert.equal(capped.pick.used, 500);
  assert.equal(capped.pick.total, 780);
  for (const annual of [true, false]) {
    const mixed = compare({ scope: "team", standard: 3, premium: 2, api: 300, annual });
    assert.equal(mixed.pick.total, annual ? 300 : 365);
    assert.equal(mixed.pick.credit, 260);
  }
});

test("self-serve Enterprise uses the floor, metered usage and annual seats", () => {
  const small = compare({ scope: "enterprise", standard: 2, premium: 2, annual: false });
  assert.equal(small.pick.plan, "Enterprise");
  assert.equal(small.pick.annual, true);
  assert.equal(small.pick.fee, 400);
  assert.equal(small.pick.total, 790);
  const premium = { scope: "team", standard: 0, premium: 20, api: 500 } as const;
  assert.equal(compare({ ...premium, premiumUsage: 55 }).savings, 0);
  assert.equal(compare({ ...premium, premiumUsage: 54.99 }).pick.plan, "Enterprise");
  assert.equal(compare({ scope: "team", standard: 150 }).rows.length, 2);
  assert.equal(compare({ scope: "team", standard: 151 }).rows.length, 1);
});

test("shared URLs preserve inputs, keep the original query format and omit hidden seat costs for solo", () => {
  const inputs: PlanInputs = {
    ...defaults,
    scope: "team",
    annual: false,
    credits: false,
    api: 45.67,
    other: 4,
    standard: 0,
    premium: 6,
    premiumUsage: 100.25,
  };
  const url = new URL(pickerHref(inputs, "https://example.com/tool?ref=guide"), "https://example.com");
  assert.equal(url.search, "?ref=guide&scope=team&intensity=daily&code=1&annual=0");
  assert.deepEqual(readPickerUrl(url), inputs);
  assert.ok(!pickerHref({ ...inputs, scope: "solo" }).includes("premium"));
  assert.ok(!pickerHref(defaults, url.href).includes("#costs"));
  const legacy = new URL("https://example.com/tool?intensity=heavy&annual=0&code=0#faq");
  assert.deepEqual(readPickerUrl(legacy), {
    ...defaults,
    intensity: "heavy",
    annual: false,
    code: false,
  });
  assert.ok(pickerHref(defaults, legacy.href).endsWith("#faq"));
});

test("malformed values cannot create negative bills, non-finite numbers or fractional seats", () => {
  const url = new URL(
    "https://example.com/?scope=no&intensity=invalid#costs=1&api=-99&other=Infinity&standard=0.5&premium=1e8",
  );
  assert.deepEqual(readPickerUrl(url), defaults);
  assert.equal(parseField("api", ".45"), 0.45);
  assert.equal(parseField("api", "100.001"), null);
  assert.equal(parseField("api", ""), 0);
});
