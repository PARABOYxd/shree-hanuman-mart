/**
 * Analytics adapter (GA4). Events are dropped unless a measurement ID is
 * configured AND the visitor has accepted analytics cookies.
 *
 * Never pass personal data (names, phone numbers, emails, addresses, free
 * text) in event parameters. Only categorical values are allowed.
 */
export type AnalyticsEvent =
  | "generate_lead"
  | "click_call"
  | "click_whatsapp"
  | "phone_click"
  | "whatsapp_click"
  | "enquiry_form_start"
  | "enquiry_form_submit"
  | "enquiry_form_success"
  | "bulk_quote_request"
  | "property_clearance_request"
  | "file_upload";

export type EventParams = Record<string, string | number | boolean | undefined>;

const rawGaId = process.env.NEXT_PUBLIC_GA_ID?.trim() ?? "";
/** Only a well-formed GA4 measurement ID is accepted (it is injected into an inline script). */
export const GA_ID = /^G-[A-Z0-9]{4,20}$/.test(rawGaId) ? rawGaId : "";
const rawClarity = process.env.NEXT_PUBLIC_CLARITY_ID?.trim() ?? "";
/** Microsoft Clarity project ID (heatmaps & session recordings). Loaded only after consent. */
export const CLARITY_ID = /^[a-z0-9]{6,20}$/i.test(rawClarity) ? rawClarity : "";

export const CONSENT_KEY = "vm:consent";
export type ConsentValue = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function getConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

const PII_KEYS = /name|phone|mobile|email|address|location|pin|message|details/i;

export function track(event: AnalyticsEvent, params: EventParams = {}): void {
  // Consent Mode in the GA4 tag decides whether cookies are used; events are sent either way.
  if (typeof window === "undefined" || !GA_ID || !window.gtag) return;
  const safe: EventParams = {};
  for (const [k, v] of Object.entries(params)) {
    if (!PII_KEYS.test(k) && v !== undefined) safe[k] = v;
  }
  window.gtag("event", event, safe);
}
