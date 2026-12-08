import { useState } from "react";

// Submissions are stored in Cloud Firestore through its REST API (no SDK), one collection per form.
// firestore.rules allows create-only writes with validated fields; nothing can be read back from the browser.
const PROJECT = import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined;
const API_KEY = import.meta.env.VITE_FIREBASE_API_KEY as string | undefined;
const DOCS = `projects/${PROJECT}/databases/(default)/documents`;

export type Status = "idle" | "sending" | "done" | "duplicate" | "error";

// `form` is the Firestore collection name ("waitlist", "contact"). `docId` makes entries unique (e.g. one per mobile):
// a second entry with the same ID is refused by the database and reported as "duplicate".
export function useFormSubmit(form: string, prepare?: (data: FormData) => void, docId?: (data: FormData) => string) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("website")) return setStatus("done"); // honeypot: bots fill hidden fields
    data.delete("website");
    for (const [k, v] of data) if (typeof v === "string") data.set(k, v.trim());
    prepare?.(data);

    if (!PROJECT || !API_KEY) {
      console.error("VITE_FIREBASE_PROJECT_ID / VITE_FIREBASE_API_KEY are not set; form submissions cannot be stored.");
      return setStatus("error");
    }
    const id = docId?.(data);
    // Remember IDs this browser already stored, so a repeat is answered locally without a Firestore call.
    const sentKey = `sent:${form}:${id}`;
    try {
      if (id && localStorage[sentKey]) return setStatus("duplicate");
    } catch {}
    const remember = () => {
      try { if (id) localStorage[sentKey] = 1; } catch {}
    };
    const fields = Object.fromEntries([...data].map(([k, v]) => [k, { stringValue: String(v) }]));
    setStatus("sending");
    try {
      const res = await fetch(`https://firestore.googleapis.com/v1/${DOCS}:commit?key=${API_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          writes: [
            {
              update: { name: `${DOCS}/${form}/${id ?? crypto.randomUUID()}`, fields },
              currentDocument: { exists: false },
              updateTransforms: [{ fieldPath: "createdAt", setToServerValue: "REQUEST_TIME" }],
            },
          ],
        }),
      });
      if (res.ok) return remember(), setStatus("done");
      const err = (await res.json().catch(() => null))?.error?.status;
      const dup = id && (err === "ALREADY_EXISTS" || err === "FAILED_PRECONDITION");
      if (dup) remember();
      setStatus(dup ? "duplicate" : "error");
    } catch {
      setStatus("error");
    }
  }

  return { status, onSubmit, reset: () => setStatus("idle") };
}
