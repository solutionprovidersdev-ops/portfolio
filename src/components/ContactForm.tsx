"use client";

import { useActionState, useId, useState } from "react";
import { submitContact } from "@/app/actions";
import { initialContactState } from "@/lib/contact-types";
import { Arrow } from "./Arrow";

/*
   text-base (16px) on phones, 15px from sm up.

   Not a style choice: Safari on iOS zooms the page in when a field smaller
   than 16px takes focus, and it does not zoom back out on blur. Tapping
   "Name" left the visitor on a magnified, sideways-shifted page for the rest
   of the form. 16px is the threshold that stops it. The breakpoint is lg, not sm,
   because an iPad in portrait is 768px wide and Safari zooms there too;
   only from 1024px up, where there is no iOS Safari, does the 15 return.
*/
const fieldBase =
  "w-full rounded-xl border-2 bg-paper px-4 py-3 text-base text-ink lg:text-[0.9375rem] " +
  "placeholder:text-ink-3 transition-colors duration-200 " +
  "focus:border-accent-deep focus:outline-none";

function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p
      id={id}
      role="alert"
      className="text-danger mt-2 block text-[0.8125rem] leading-snug font-medium"
    >
      {children}
    </p>
  );
}

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContact,
    initialContactState,
  );
  const uid = useId();

  /*
    Server errors live in `state` until the next submit, so without this a
    message stays under a field the person has already corrected. Clearing is
    local and per-field: it hides the stale message, it does not claim the new
    value is valid — the server still decides that on submit.
  */
  const [cleared, setCleared] = useState<Record<string, boolean>>({});

  /*
    A fresh result from the action supersedes anything dismissed by typing.
    Compared during render rather than in an effect: an effect would commit a
    render showing the stale dismissals, then immediately render again.
  */
  const [seenResult, setSeenResult] = useState(state);
  if (seenResult !== state) {
    setSeenResult(state);
    setCleared({});
  }

  const errorFor = (field: "name" | "email" | "message") =>
    cleared[field] ? undefined : state.errors?.[field];

  const clearOnType = (field: "name" | "email" | "message") => () =>
    setCleared((prev) => (prev[field] ? prev : { ...prev, [field]: true }));

  const ids = {
    name: `${uid}-name`,
    email: `${uid}-email`,
    message: `${uid}-message`,
  };

  if (state.status === "success") {
    return (
      <div
        className="border-ink bg-paper-2 rounded-2xl border-2 p-8"
        role="status"
        aria-live="polite"
      >
        <p className="t-h3">Message sent.</p>
        <p className="t-body mt-3">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="space-y-6">
      {/* Honeypot — hidden from people, irresistible to naive bots. */}
      <div
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor={`${uid}-company`}>Company</label>
        <input
          id={`${uid}-company`}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={ids.name} className="t-label mb-2.5 block">
            Your name
          </label>
          <input
            id={ids.name}
            name="name"
            type="text"
            autoComplete="name"
            required
            defaultValue={state.values?.name}
            aria-invalid={Boolean(errorFor("name"))}
            onInput={clearOnType("name")}
            aria-describedby={
              errorFor("name") ? `${ids.name}-error` : undefined
            }
            className={`${fieldBase} ${errorFor("name") ? "border-danger" : "border-ink"}`}
          />
          <FieldError id={`${ids.name}-error`}>{errorFor("name")}</FieldError>
        </div>

        <div>
          <label htmlFor={ids.email} className="t-label mb-2.5 block">
            Email
          </label>
          <input
            id={ids.email}
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={state.values?.email}
            aria-invalid={Boolean(errorFor("email"))}
            onInput={clearOnType("email")}
            aria-describedby={
              errorFor("email") ? `${ids.email}-error` : undefined
            }
            className={`${fieldBase} ${errorFor("email") ? "border-danger" : "border-ink"}`}
          />
          <FieldError id={`${ids.email}-error`}>{errorFor("email")}</FieldError>
        </div>
      </div>

      <div>
        <label htmlFor={ids.message} className="t-label mb-2.5 block">
          What are you building?
        </label>
        <textarea
          id={ids.message}
          name="message"
          rows={6}
          required
          defaultValue={state.values?.message}
          /* Keep this on ONE line. A line break inside a JSX string attribute
             is kept verbatim, newline and indentation and all, and it shows up
             inside the field as a gap. */
          placeholder="A marketplace for studio rentals. Listings, accounts and payments. Launching in spring."
          aria-invalid={Boolean(errorFor("message"))}
          onInput={clearOnType("message")}
          aria-describedby={
            errorFor("message") ? `${ids.message}-error` : undefined
          }
          className={`${fieldBase} resize-y ${errorFor("message") ? "border-danger" : "border-ink"}`}
        />
        <FieldError id={`${ids.message}-error`}>
          {errorFor("message")}
        </FieldError>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={isPending}
          className="pill pill-solid shrink-0 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "Sending…" : "Send message"}
          {!isPending && <Arrow />}
        </button>

        {state.status === "error" && state.message && (
          <p
            role="alert"
            className="text-danger text-[0.8125rem] leading-snug font-medium"
          >
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
