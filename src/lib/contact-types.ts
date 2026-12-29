/**
 * Shared types + initial state for the contact form.
 *
 * These live outside app/actions.ts on purpose: a "use server" module is only
 * allowed to export async functions, so the initial state constant cannot sit
 * next to the action itself.
 */

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  /** Field-level errors, keyed by input name. */
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  /** Echoed back so a failed submit does not wipe what they typed. */
  values?: { name: string; email: string; message: string };
};

export const initialContactState: ContactState = { status: "idle" };
