/**
 * Client-side submission guards. With no backend these cannot stop a
 * determined attacker, but they block casual bots and accidental repeats:
 *  - honeypot field must stay empty
 *  - a human takes at least a few seconds to fill a form
 *  - the same enquiry is not re-sent within a short window
 *  - a browser cannot fire more than a handful of enquiries per hour
 */

export const GUARD_LIMITS = {
  minFillMs: 2500,
  duplicateWindowMs: 10 * 60 * 1000,
  maxPerHour: 5,
} as const;

export type GuardStore = Pick<Storage, "getItem" | "setItem">;

const DUP_KEY = "vm:lead:last";
const RATE_KEY = "vm:lead:times";

/** Small stable hash (djb2) of the normalised payload. */
export function fingerprint(payload: unknown): string {
  const text = JSON.stringify(payload);
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

export type GuardVerdict =
  | { kind: "ok" }
  | { kind: "bot" }
  | { kind: "duplicate"; reference: string; url: string }
  | { kind: "rate-limited" };

type LastLead = { fp: string; at: number; reference: string; url: string };

function read<T>(store: GuardStore, key: string): T | null {
  try {
    const raw = store.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function checkSubmission(opts: {
  payload: unknown;
  honeypot: string;
  startedAt: number;
  now?: number;
  store: GuardStore;
}): GuardVerdict {
  const now = opts.now ?? Date.now();
  if (opts.honeypot.trim() !== "" || now - opts.startedAt < GUARD_LIMITS.minFillMs) return { kind: "bot" };

  const last = read<LastLead>(opts.store, DUP_KEY);
  if (last && last.fp === fingerprint(opts.payload) && now - last.at < GUARD_LIMITS.duplicateWindowMs) {
    return { kind: "duplicate", reference: last.reference, url: last.url };
  }

  const times = (read<number[]>(opts.store, RATE_KEY) ?? []).filter((t) => now - t < 60 * 60 * 1000);
  if (times.length >= GUARD_LIMITS.maxPerHour) return { kind: "rate-limited" };

  return { kind: "ok" };
}

export function recordSubmission(opts: { payload: unknown; reference: string; url: string; now?: number; store: GuardStore }) {
  const now = opts.now ?? Date.now();
  const times = (read<number[]>(opts.store, RATE_KEY) ?? []).filter((t) => now - t < 60 * 60 * 1000);
  try {
    opts.store.setItem(DUP_KEY, JSON.stringify({ fp: fingerprint(opts.payload), at: now, reference: opts.reference, url: opts.url }));
    opts.store.setItem(RATE_KEY, JSON.stringify([...times, now]));
  } catch {
    // Storage may be unavailable (private mode); guards degrade gracefully.
  }
}
