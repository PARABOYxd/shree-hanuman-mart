/**
 * First-party lead & click log → the owner's Google Sheet (via an Apps Script
 * web app). Fire-and-forget with navigator.sendBeacon, so it never delays the
 * page, the form or WhatsApp. Disabled until NEXT_PUBLIC_LEADS_WEBHOOK_URL is set.
 *
 * Clicks carry no personal data (no name/phone) and use no cookies. Lead rows
 * contain what the visitor typed into the form, which the privacy policy states.
 */
import { readUtm } from "@/lib/utm";
import { JOB_TYPES, SCRAP_CHOICES, WHEN_CHOICES, WINDOW_NEEDS, WINDOW_SCOPES, labelFor } from "@/schemas/lead.schema";

const RAW_URL = process.env.NEXT_PUBLIC_LEADS_WEBHOOK_URL?.trim() ?? "";
/** Only a Google Apps Script web-app URL is accepted. */
export const SHEET_URL = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(RAW_URL) ? RAW_URL : "";

const SOURCE_KEY = "vm:source";

type FirstTouch = { source: string; landing: string };

/** Classify where a visitor came from, from the referrer host. */
export function sourceFromReferrer(referrer: string, ownHost: string): string {
  if (!referrer) return "direct";
  let host = "";
  try {
    host = new URL(referrer).hostname.replace(/^www\./, "");
  } catch {
    return "direct";
  }
  if (!host || host === ownHost.replace(/^www\./, "")) return "direct";
  const known: [RegExp, string][] = [
    [/(^|\.)google\./, "google"],
    [/(^|\.)bing\.com$/, "bing"],
    [/(^|\.)duckduckgo\.com$/, "duckduckgo"],
    [/(^|\.)yahoo\./, "yahoo"],
    [/(chatgpt\.com|openai\.com)$/, "chatgpt"],
    [/perplexity\.ai$/, "perplexity"],
    [/(copilot\.microsoft\.com)$/, "copilot"],
    [/(claude\.ai)$/, "claude"],
    [/(instagram\.com)$/, "instagram"],
    [/(facebook\.com|fb\.com|m\.facebook\.com)$/, "facebook"],
    [/(youtube\.com|youtu\.be)$/, "youtube"],
    [/(whatsapp\.com|wa\.me)$/, "whatsapp"],
    [/(justdial\.com)$/, "justdial"],
    [/(indiamart\.com)$/, "indiamart"],
  ];
  // gemini.google.com must win over the generic google match
  if (/gemini\.google\.com$/.test(host)) return "gemini";
  for (const [re, name] of known) if (re.test(host)) return name;
  return host;
}

/** Remember how the visitor first arrived in this visit (call once on landing). */
export function captureSource(): void {
  try {
    if (window.sessionStorage.getItem(SOURCE_KEY)) return;
    const first: FirstTouch = {
      source: sourceFromReferrer(document.referrer, window.location.hostname),
      landing: window.location.pathname,
    };
    window.sessionStorage.setItem(SOURCE_KEY, JSON.stringify(first));
  } catch {
    /* storage unavailable */
  }
}

function firstTouch(): FirstTouch {
  try {
    const raw = window.sessionStorage.getItem(SOURCE_KEY);
    if (raw) return JSON.parse(raw) as FirstTouch;
  } catch {
    /* ignore */
  }
  return { source: "direct", landing: window.location.pathname };
}

/** Context shared by every row: page, source (UTM wins over referrer), device. */
export function visitContext() {
  const utm = readUtm();
  const first = firstTouch();
  return {
    page: window.location.pathname,
    source: utm?.utm_source ?? first.source,
    medium: utm?.utm_medium ?? "",
    campaign: utm?.utm_campaign ?? "",
    landing: first.landing,
    device: window.matchMedia?.("(max-width: 1023px)")?.matches ? "mobile" : "desktop",
  };
}

export type SheetRow = Record<string, string>;

/** Send one row to the Google Sheet without waiting for an answer. */
export function sendToSheet(row: SheetRow): void {
  if (!SHEET_URL || typeof navigator === "undefined") return;
  const body = JSON.stringify(row);
  try {
    // text/plain keeps it a "simple" request: no CORS preflight to Apps Script.
    const ok = navigator.sendBeacon?.(SHEET_URL, new Blob([body], { type: "text/plain;charset=UTF-8" }));
    if (ok) return;
  } catch {
    /* fall through */
  }
  fetch(SHEET_URL, { method: "POST", body, mode: "no-cors", keepalive: true }).catch(() => {});
}

export type ClickAction = "call" | "whatsapp" | "quote";

/** Log a call / WhatsApp / quote click (no personal data). */
export function logClick(action: ClickAction, placement: string): void {
  sendToSheet({ type: "click", action, placement, ...visitContext() });
}

/** Flatten a validated lead into sheet columns. */
export function leadRow(kind: string, reference: string, data: Record<string, unknown>, context?: string): SheetRow {
  const text = (v: unknown) => (Array.isArray(v) ? v.join(", ") : v == null ? "" : String(v)).slice(0, 600);
  return {
    type: "lead",
    reference,
    kind,
    context: context ?? "",
    name: text(data.name),
    phone: text(data.phone),
    items: Array.isArray(data.scrapTypes)
      ? data.scrapTypes.map((v) => labelFor(SCRAP_CHOICES, String(v))).join(", ")
      : data.windowNeed
        ? labelFor(WINDOW_NEEDS, String(data.windowNeed))
        : data.jobType
          ? labelFor(JOB_TYPES, String(data.jobType))
          : "",
    area: text(data.area),
    quantity: text(data.quantity),
    details: [data.windowScope ? labelFor(WINDOW_SCOPES, String(data.windowScope)) : "", text(data.details ?? data.message)]
      .filter(Boolean)
      .join(" — "),
    ...visitContext(),
    // Added Dec 2026; the Apps Script appends these after the existing columns.
    jobType:
      kind === "bulk"
        ? labelFor(JOB_TYPES, "bulk-scrap")
        : data.windowNeed
          ? labelFor(WINDOW_NEEDS, String(data.windowNeed))
          : data.jobType
            ? labelFor(JOB_TYPES, String(data.jobType))
            : "",
    jobSize: text(data.jobSize ?? (kind === "bulk" ? data.quantity : "")),
    when: data.when ? labelFor(WHEN_CHOICES, String(data.when)) : "",
  };
}
