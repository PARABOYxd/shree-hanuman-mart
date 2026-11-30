import { describe, expect, it } from "vitest";
import { checkSubmission, GUARD_LIMITS, recordSubmission, type GuardStore } from "@/lib/leads/guard";

function memoryStore(): GuardStore {
  const m = new Map<string, string>();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v) };
}

const payload = { name: "Ravi", mobile: "9876543210" };
const T0 = 1_800_000_000_000;

describe("checkSubmission", () => {
  it("flags a filled honeypot as a bot", () => {
    expect(checkSubmission({ payload, honeypot: "http://spam", startedAt: 0, now: T0, store: memoryStore() }).kind).toBe("bot");
  });

  it("flags implausibly fast submissions", () => {
    expect(checkSubmission({ payload, honeypot: "", startedAt: T0 - 500, now: T0, store: memoryStore() }).kind).toBe("bot");
  });

  it("detects the same enquiry inside the duplicate window, and allows it afterwards", () => {
    const store = memoryStore();
    recordSubmission({ payload, reference: "SHM-1", url: "https://wa.me/x", now: T0, store });
    const dup = checkSubmission({ payload, honeypot: "", startedAt: 0, now: T0 + 60_000, store });
    expect(dup).toEqual({ kind: "duplicate", reference: "SHM-1", url: "https://wa.me/x" });
    const later = checkSubmission({ payload, honeypot: "", startedAt: 0, now: T0 + GUARD_LIMITS.duplicateWindowMs + 1, store });
    expect(later.kind).toBe("ok");
  });

  it("allows a different enquiry immediately", () => {
    const store = memoryStore();
    recordSubmission({ payload, reference: "SHM-1", url: "u", now: T0, store });
    expect(checkSubmission({ payload: { ...payload, name: "Asha" }, honeypot: "", startedAt: 0, now: T0 + 5000, store }).kind).toBe("ok");
  });

  it("rate-limits after the hourly maximum", () => {
    const store = memoryStore();
    for (let i = 0; i < GUARD_LIMITS.maxPerHour; i++) {
      recordSubmission({ payload: { i }, reference: `SHM-${i}`, url: "u", now: T0 + i, store });
    }
    expect(checkSubmission({ payload: { new: true }, honeypot: "", startedAt: 0, now: T0 + 10_000, store }).kind).toBe("rate-limited");
    expect(checkSubmission({ payload: { new: true }, honeypot: "", startedAt: 0, now: T0 + 3_700_000, store }).kind).toBe("ok");
  });
});
