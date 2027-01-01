"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { sendContact, type ContactState } from "./actions";
import { contactTopics, type ContactTopic } from "./topics";

type Field = keyof NonNullable<ContactState["errors"]>;

const initialState: ContactState = { status: "idle" };

// The <Input> box, for the textarea, which has no primitive.
const control =
  "w-full rounded-md border border-input bg-card px-3 py-2 text-sm placeholder:text-muted-foreground";

function isContactTopic(value: string | null | undefined): value is ContactTopic {
  return Boolean(value && Object.hasOwn(contactTopics, value));
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContact, initialState);
  const [topic, setTopic] = useState<ContactTopic>(
    isContactTopic(state.values?.topic) ? state.values.topic : "general",
  );
  const sentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isContactTopic(state.values?.topic)) {
      setTopic(state.values.topic);
      return;
    }
    const param = new URLSearchParams(window.location.search).get("topic");
    if (isContactTopic(param)) {
      setTopic(param);
    }
  }, [state.values?.topic]);

  useEffect(() => {
    if (state.status === "sent") {
      sentRef.current?.focus({ preventScroll: true });
    }
  }, [state.status]);

  if (state.status === "sent") {
    return (
      // Reserve the form's vertical footprint so async completion (>500ms) never
      // collapses the panel and causes post-submit CLS.
      <div
        ref={sentRef}
        tabIndex={-1}
        className="flex min-h-[28rem] items-start gap-3 focus:outline-none"
      >
        <CheckCircle2 aria-hidden className="mt-0.5 size-5 shrink-0 text-type-mint-ink" />
        <div>
          <p className="font-medium">Thanks, your message is on its way.</p>
          <p className="mt-1 text-sm text-muted-foreground">
            We&apos;ll reply by email to the address you gave.
          </p>
        </div>
      </div>
    );
  }

  const errorProps = (f: Field) =>
    state.errors?.[f]
      ? { "aria-invalid": true, "aria-describedby": `contact-${f}-error` }
      : {};

  return (
    <form action={formAction} className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <FieldRow id="name" label="Name" error={state.errors?.name}>
          <Input
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            defaultValue={state.values?.name}
            {...errorProps("name")}
          />
        </FieldRow>
        <FieldRow id="email" label="Email" error={state.errors?.email}>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            defaultValue={state.values?.email}
            {...errorProps("email")}
          />
        </FieldRow>
      </div>

      {/* Inline radio cards instead of a native <select>: 1 click instead of an
          OS popup menu that stalls desktop Chrome Event Timing / INP. */}
      <fieldset
        id="contact-topic"
        {...errorProps("topic")}
        className="min-w-0"
      >
        <legend className="text-sm font-medium">Topic</legend>
        <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {(Object.entries(contactTopics) as [ContactTopic, string][]).map(
            ([value, label]) => {
              const selected = topic === value;
              return (
                <label
                  key={value}
                  className={cn(
                    "flex cursor-pointer items-center gap-2.5 rounded-md border px-3 py-2.5 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring",
                    selected
                      ? "border-foreground bg-secondary font-medium text-foreground"
                      : "border-input bg-card text-secondary-foreground hover:border-foreground hover:text-foreground",
                  )}
                >
                  <input
                    type="radio"
                    name="topic"
                    value={value}
                    checked={selected}
                    onChange={() => setTopic(value)}
                    required
                    className="size-4 shrink-0 accent-primary focus-visible:outline-none"
                  />
                  <span>{label}</span>
                </label>
              );
            },
          )}
        </div>
        {state.errors?.topic && (
          <p id="contact-topic-error" className="mt-1.5 text-sm text-destructive">
            {state.errors.topic}
          </p>
        )}
      </fieldset>

      <FieldRow id="message" label="Message" error={state.errors?.message}>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={7}
          placeholder="For a correction, include the page URL and the evidence."
          defaultValue={state.values?.message}
          className={control}
          {...errorProps("message")}
        />
      </FieldRow>

      {/* Honeypot: off-screen and out of the tab order, so only bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" disabled={pending}>
          {pending ? "Sending…" : "Send message"}
        </Button>
        {state.status === "error" && state.message && (
          <p role="alert" className="text-sm text-destructive">
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}

function FieldRow({
  id,
  label,
  error,
  children,
}: {
  id: Field;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={`contact-${id}`} className="text-sm font-medium">
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
      {error && (
        <p id={`contact-${id}-error`} className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
