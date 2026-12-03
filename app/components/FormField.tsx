import { CircleCheck, LoaderCircle } from "lucide-react";
import type { Status } from "./useFormSubmit";
import { useT } from "../i18n";
import COMMON from "../content/common";

export const inputClass =
  "w-full rounded-xl border border-zinc-200 bg-white appearance-none px-3.5 py-2.5 text-base text-zinc-900 outline-none sm:text-sm transition placeholder:text-zinc-400 focus:border-brand focus:ring-4 focus:ring-brand/10 aria-invalid:border-red-400 aria-invalid:focus:ring-red-500/10 dark:border-zinc-800 dark:aria-invalid:border-red-500/70 dark:bg-zinc-900 dark:text-zinc-100";

// Shared field rules: return an error message, or undefined when valid. Firestore rules repeat the essential checks.
type Msgs = (typeof COMMON)["en"]["form"];
export const nameRule = (v: string, m: Msgs) =>
  !v ? m.name.empty
  : v.length < 2 || v.length > 60 ? m.name.length
  : !/^\p{L}[\p{L}\p{M}]*(?:[ .'-]+\p{L}[\p{L}\p{M}]*)*\.?$/u.test(v) ? m.name.chars
  : undefined;

export const mobileRule = (v: string, m: Msgs) =>
  !v ? m.mobileErr.empty
  : !/^\d{10}$/.test(v) ? m.mobileErr.digits(v.length)
  : !/^[6-9]/.test(v) ? m.mobileErr.start
  : /^(\d)\1{9}$/.test(v) ? m.mobileErr.fake
  : undefined;

// Pass `error` to show a message under the input; give the input aria-invalid and aria-describedby={`${htmlFor}-error`}.
export function Field({ label, htmlFor, error, children }: { label: React.ReactNode; htmlFor: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
        {label} <span className="text-zinc-400">*</span>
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
  const msg = useT(COMMON).form.error;
  if (status !== "error") return null;
  return (
    <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/50 dark:text-red-300">
      {msg}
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
