import type { Utm } from "@/lib/leads/message";

const KEY = "vm:utm";
const FIELDS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

/** Store UTM parameters from the landing URL for the rest of the visit. */
export function captureUtm(search: string = window.location.search): void {
  const params = new URLSearchParams(search);
  const utm: Utm = {};
  for (const f of FIELDS) {
    const v = params.get(f)?.trim().slice(0, 100);
    if (v) utm[f] = v;
  }
  if (Object.keys(utm).length === 0) return;
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(utm));
  } catch {
    /* storage unavailable */
  }
}

export function readUtm(): Utm | undefined {
  try {
    const raw = window.sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Utm) : undefined;
  } catch {
    return undefined;
  }
}
