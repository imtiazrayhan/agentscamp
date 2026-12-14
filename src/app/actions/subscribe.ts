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

/**
 * Adds a subscriber to Resend Contacts (global contacts list, plus an optional
 * Resend segment when RESEND_SEGMENT_ID or RESEND_AUDIENCE_ID is configured).
 */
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
  const payload: Record<string, unknown> = {
    email: parsed.data.email,
    unsubscribed: false,
  };
  if (segmentId) {
    payload.segments = [{ id: segmentId }];
  }

  try {
    const res = await fetch("https://api.resend.com/contacts", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    });

    // 200/201 created or updated; 409 already exists in contacts.
    if (!res.ok && res.status !== 409) {
      console.error(
        `[digest] Resend Contacts returned ${res.status}: ${await res.text()}`,
      );
      return { status: "error", message: subscribeFailed, email };
    }
  } catch (err) {
    console.error("[digest] Request to Resend Contacts failed:", err);
    return { status: "error", message: subscribeFailed, email };
  }

  return {
    status: "subscribed",
    message: `You're subscribed to the ${site.name} weekly AI recap.`,
  };
}
