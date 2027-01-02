"use server";

import { z } from "zod";
import { site } from "@/lib/site";

export type SubscribeState = {
  status: "idle" | "subscribed" | "error";
  message?: string;
  email?: string;
};

const schema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Enter a valid email address.")
    .max(200, "Keep your email under 200 characters."),
});

const subscribeFailed = `Couldn't subscribe right now. Please try again, or follow via RSS.`;

const contactsUrl = "https://api.resend.com/contacts";
const contactSchema = z.object({
  id: z.string().min(1),
  email: z.string().toLowerCase(),
  unsubscribed: z.boolean(),
});
const segmentsSchema = z.object({
  data: z.array(z.object({ id: z.string().min(1) })),
  has_more: z.boolean().optional(),
});

async function isDigestMember(
  email: string,
  segmentId: string,
  options: RequestInit,
): Promise<boolean> {
  const res = await fetch(`${contactsUrl}/${encodeURIComponent(email)}`, options);
  if (!res.ok) return false;

  const contact = contactSchema.parse(await res.json());
  if (contact.email !== email || contact.unsubscribed) return false;

  const url = new URL(`${contactsUrl}/${encodeURIComponent(contact.id)}/segments`);
  url.searchParams.set("limit", "100");
  while (true) {
    const segments = await fetch(url, options);
    if (!segments.ok) return false;

    const page = segmentsSchema.parse(await segments.json());
    if (page.data.some(({ id }) => id === segmentId)) return true;

    const last = page.data.at(-1);
    if (!page.has_more || !last || last.id === url.searchParams.get("after")) {
      return false;
    }
    url.searchParams.set("after", last.id);
  }
}

export async function subscribeDigest(
  _prev: SubscribeState,
  formData: FormData,
): Promise<SubscribeState> {
  const email = String(formData.get("email") ?? "");

  // Honeypot: bots fill it and see success without hitting Resend.
  if (formData.get("website")) {
    return { status: "subscribed", message: "You're on the list for Sunday's AI weekly recap." };
  }

  const parsed = schema.safeParse({ email });
  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Enter a valid email address.",
      email,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[digest] RESEND_API_KEY is not set; subscriber not stored.");
    return { status: "error", message: subscribeFailed, email };
  }

  const segmentId =
    process.env.RESEND_SEGMENT_ID?.trim() ||
    process.env.RESEND_AUDIENCE_ID?.trim();
  if (!segmentId) {
    console.error("[digest] No weekly digest segment is configured.");
    return { status: "error", message: subscribeFailed, email };
  }

  try {
    const options: RequestInit = {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    };
    const res = await fetch(contactsUrl, {
      ...options,
      method: "POST",
      body: JSON.stringify({
        email: parsed.data.email,
        segments: [{ id: segmentId }],
      }),
    });

    if (!res.ok && res.status !== 409) {
      console.error(`[digest] Resend Contacts returned ${res.status}.`);
      return { status: "error", message: subscribeFailed, email };
    }

    // A successful POST can update an existing contact who is still opted out.
    if (!(await isDigestMember(parsed.data.email, segmentId, options))) {
      return { status: "error", message: subscribeFailed, email };
    }
  } catch {
    console.error("[digest] Request to Resend Contacts failed.");
    return { status: "error", message: subscribeFailed, email };
  }

  return {
    status: "subscribed",
    message: `You're subscribed to the ${site.name} weekly AI recap.`,
  };
}
