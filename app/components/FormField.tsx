import { CircleCheck, LoaderCircle } from "lucide-react";
import type { Status } from "./useFormSubmit";

export const inputClass =
  "w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-brand focus:ring-4 focus:ring-brand/10 aria-invalid:border-red-400 aria-invalid:focus:ring-red-500/10 dark:border-zinc-800 dark:aria-invalid:border-red-500/70 dark:bg-zinc-900 dark:text-zinc-100";

// Shared field rules: return an error message, or undefined when valid. Firestore rules repeat the essential checks.
export const nameRule = (v: string) =>
  !v ? "Please enter your full name."
  : v.length < 2 || v.length > 60 ? "Name must be 2 to 60 characters."
  : !/^\p{L}+(?:[ .'-]+\p{L}+)*\.?$/u.test(v) ? "Use letters only, with spaces, dots, apostrophes or hyphens between words."
  : undefined;

export const mobileRule = (v: string) =>
  !v ? "Please enter your mobile number."
  : !/^\d{10}$/.test(v) ? `Mobile number must be 10 digits (${v.length}/10).`
  : !/^[6-9]/.test(v) ? "Indian mobile numbers start with 6, 7, 8 or 9."
  : /^(\d)\1{9}$/.test(v) ? "Please enter a real mobile number."
  : undefined;

// Pass `error` to show a message under the input; give the input aria-invalid and aria-describedby={`${htmlFor}-error`}.
export function Field({ label, htmlFor, error, optional, children }: { label: React.ReactNode; htmlFor: string; error?: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
        {label} <span className="text-zinc-400">{optional ? "(optional)" : "*"}</span>
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="mt-1.5 text-xs text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

// Hidden from people, filled by bots; useFormSubmit drops submissions that fill it.
export const Honeypot = () => <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />;

export function FormError({ status }: { status: Status }) {
  if (status !== "error") return null;
  return (
    <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/50 dark:text-red-300">
      Sorry, we couldn't send your details right now. Please try again in a few minutes.
    </p>
  );
}

export function SubmitButton({ status, disabled, children }: { status: Status; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button
      type="submit"
      disabled={disabled || status === "sending"}
      className="flex w-full items-center justify-center gap-2 rounded-full bg-zinc-900 py-3 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-zinc-900 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
    >
      {status === "sending" && <LoaderCircle className="size-5 animate-spin" />}
      {children}
    </button>
  );
}

export function Success({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="py-8 text-center" role="status">
      <CircleCheck className="mx-auto mb-4 size-12 text-emerald-500" />
      <h2 className="mb-2 text-xl font-semibold text-zinc-900 dark:text-white">{title}</h2>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">{children}</p>
    </div>
  );
}
