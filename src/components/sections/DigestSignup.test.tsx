import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test, type TestContext } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { subscribeDigest, type SubscribeState } from "@/app/actions/subscribe";
import { DigestSignup } from "./DigestSignup";

const email = "Reader+Weekly@example.com";
const contact = { id: "reader", email: email.toLowerCase(), unsubscribed: false };
const idle: SubscribeState = { status: "idle" };

function signupForm() {
  const form = new FormData();
  form.set("email", email);
  return form;
}

function mockContacts(t: TestContext, ...responses: Response[]) {
  const env = process.env;
  process.env = {
    ...env,
    RESEND_API_KEY: randomUUID(),
    RESEND_SEGMENT_ID: "weekly",
    RESEND_AUDIENCE_ID: "legacy",
  };
  t.after(() => {
    process.env = env;
  });

  const requests: Request[] = [];
  t.mock.method(globalThis, "fetch", async (url: string | URL, init?: RequestInit) => {
    requests.push(new Request(url, init));
    const response = responses.shift();
    assert.ok(response, "Unexpected Resend request");
    return response;
  });
  return requests;
}

test("unconfirmed membership and a failed retry keep the signup form available", async (t) => {
  const requests = mockContacts(
    t,
    new Response(null, { status: 409 }),
    Response.json(contact),
    Response.json({ data: [{ id: "legacy" }], has_more: false }),
    new Response(null, { status: 409 }),
    Response.json(contact),
    new Response(null, { status: 503 }),
  );

  const first = await subscribeDigest(idle, signupForm());
  assert.equal(first.status, "error");
  assert.equal(first.email, email);
  assert.match(first.message ?? "", /try again/i);

  const retry = await subscribeDigest(first, signupForm());
  assert.equal(retry.status, "error");
  assert.equal(retry.email, email);
  assert.match(retry.message ?? "", /try again/i);
  assert.deepEqual(requests.map((r) => r.method), [
    "POST", "GET", "GET", "POST", "GET", "GET",
  ]);

  // Render the state React receives when the second submission settles.
  t.mock.method(React, "useActionState", () => [retry, () => {}, false]);
  for (const layout of ["horizontal", "stacked", "compact"] as const) {
    const html = renderToStaticMarkup(<DigestSignup source="home" layout={layout} />);
    assert.match(html, /<form\b/);
    assert.ok(html.includes(`value="${email}"`));
    assert.match(html, /<button[^>]*type="submit"/);
    assert.doesNotMatch(html, /<button[^>]*\sdisabled=""/);
    assert.match(html, /role="alert"/);
    assert.match(html, /try again/i);
    assert.doesNotMatch(html, /role="status"/);
  }
});

test("an active existing contact in the weekly segment is confirmed", async (t) => {
  const requests = mockContacts(
    t,
    new Response(null, { status: 409 }),
    Response.json(contact),
    Response.json({ data: [{ id: "other" }], has_more: true }),
    Response.json({ data: [{ id: "weekly" }], has_more: false }),
  );

  const state = await subscribeDigest(idle, signupForm());
  assert.equal(state.status, "subscribed");
  assert.deepEqual(requests.map((r) => [r.method, r.url]), [
    ["POST", "https://api.resend.com/contacts"],
    ["GET", "https://api.resend.com/contacts/reader%2Bweekly%40example.com"],
    ["GET", "https://api.resend.com/contacts/reader/segments?limit=100"],
    ["GET", "https://api.resend.com/contacts/reader/segments?limit=100&after=other"],
  ]);
  assert.deepEqual(await requests[0].json(), {
    email: contact.email,
    segments: [{ id: "weekly" }],
  });
});

for (const [status, reason, record] of [
  [200, "opted out", { ...contact, unsubscribed: true }],
  [201, "opted out", { ...contact, unsubscribed: true }],
  [409, "opted out", { ...contact, unsubscribed: true }],
  [409, "missing opt-out status", { id: contact.id, email: contact.email }],
  [409, "different email", { ...contact, email: "other@example.com" }],
] as const) {
  test(`no confirmation or change to opt-out preferences (${status}, ${reason})`, async (t) => {
    const requests = mockContacts(
      t,
      status === 409
        ? new Response(null, { status })
        : Response.json({ id: contact.id }, { status }),
      Response.json(record),
    );

    const state = await subscribeDigest(idle, signupForm());
    assert.equal(state.status, "error");
    assert.equal(state.email, email);
    assert.match(state.message ?? "", /try again/i);
    assert.deepEqual(requests.map((r) => r.method), ["POST", "GET"]);
    assert.equal("unsubscribed" in (await requests[0].json()), false);
  });
}

test("a successful contact update without weekly membership is recoverable", async (t) => {
  const requests = mockContacts(
    t,
    Response.json({ id: contact.id }, { status: 200 }),
    Response.json(contact),
    Response.json({ data: [{ id: "legacy" }], has_more: false }),
  );

  const state = await subscribeDigest(idle, signupForm());
  assert.equal(state.status, "error");
  assert.equal(state.email, email);
  assert.match(state.message ?? "", /try again/i);
  assert.deepEqual(requests.map((r) => r.method), ["POST", "GET", "GET"]);
});

test("new contacts are confirmed after verifying the audience fallback", async (t) => {
  const requests = mockContacts(
    t,
    Response.json({ id: contact.id }, { status: 201 }),
    Response.json(contact),
    Response.json({ data: [{ id: "legacy" }], has_more: false }),
  );
  delete process.env.RESEND_SEGMENT_ID;
  const state = await subscribeDigest(idle, signupForm());
  assert.equal(state.status, "subscribed");
  assert.deepEqual(requests.map((r) => r.method), ["POST", "GET", "GET"]);
  assert.deepEqual((await requests[0].json()).segments, [{ id: "legacy" }]);
});

test("a missing digest segment keeps the email without creating a contact", async (t) => {
  const requests = mockContacts(t);
  delete process.env.RESEND_SEGMENT_ID;
  delete process.env.RESEND_AUDIENCE_ID;
  const state = await subscribeDigest(idle, signupForm());
  assert.equal(state.status, "error");
  assert.equal(state.email, email);
  assert.equal(requests.length, 0);
});

test("the honeypot still returns success without contacting Resend", async (t) => {
  const requests = mockContacts(t);
  const form = signupForm();
  form.set("website", "filled");
  const state = await subscribeDigest(idle, form);
  assert.equal(state.status, "subscribed");
  assert.equal(requests.length, 0);
});
