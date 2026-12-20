"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { activeChannel, LAST_ENQUIRY_KEY, type DeliveryResult, type LastEnquiry } from "@/lib/leads/channel";
import { checkSubmission, recordSubmission } from "@/lib/leads/guard";
import { generateReference, type LeadKind, type LeadMeta } from "@/lib/leads/message";
import { readUtm } from "@/lib/utm";
import { validate, type FieldErrors, type Schema } from "@/schemas/lead.schema";

export type Notice = { tone: "error" | "info"; text: string; action?: { label: string; href: string } };

type Options<T> = {
  kind: LeadKind;
  schema: Schema<T>;
  buildMessage: (data: T, meta: LeadMeta) => string;
  /** Service or material the page is about, included in the lead. */
  context?: string;
  /** Extra analytics event fired on success. */
  successEvent?: "bulk_quote_request" | "property_clearance_request";
};

const memoryStore = new Map<string, string>();
const fallbackStore = {
  getItem: (k: string) => memoryStore.get(k) ?? null,
  setItem: (k: string, v: string) => void memoryStore.set(k, v),
};

function safeStorage(kind: "localStorage" | "sessionStorage") {
  try {
    const s = window[kind];
    s.getItem("vm:probe");
    return s;
  } catch {
    return fallbackStore;
  }
}

export function useLeadForm<T>({ kind, schema, buildMessage, context, successEvent }: Options<T>) {
  const router = useRouter();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [notice, setNotice] = useState<Notice | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const startedAt = useRef(0);
  const startTracked = useRef(false);
  const noticeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (notice) noticeRef.current?.focus();
  }, [notice]);

  const onFocusCapture = () => {
    if (startTracked.current) return;
    startTracked.current = true;
    track("enquiry_form_start", { form_type: kind, page: window.location.pathname });
  };

  /** Clear a field's error as soon as the visitor edits it. */
  const clearError = (name: string) => {
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const onChange = (e: React.FormEvent<HTMLFormElement>) => {
    const name = (e.target as HTMLInputElement).name;
    if (name) clearError(name);
  };

  const finish = (result: DeliveryResult, reference: string, payload: unknown) => {
    if (result.status === "failed") {
      setSubmitting(false);
      setNotice({
        tone: "error",
        text: "Your enquiry could not be sent. Please call or message us directly on WhatsApp.",
      });
      return;
    }
    const url = result.status === "handoff" ? result.url : "";
    recordSubmission({ payload, reference, url, store: safeStorage("localStorage") });
    // Keep a copy in the owner's Google Sheet even if the visitor never presses Send in WhatsApp.
    // Loaded on demand so the tracking code stays out of the initial form bundle.
    import("@/lib/tracking")
      .then(({ leadRow, sendToSheet }) => sendToSheet(leadRow(kind, reference, payload as Record<string, unknown>, context)))
      .catch(() => {
        /* logging is optional; never affect the visitor's enquiry */
      });
    const last: LastEnquiry = { reference, kind, url, at: Date.now() };
    safeStorage("sessionStorage").setItem(LAST_ENQUIRY_KEY, JSON.stringify(last));
    const data = payload as { jobType?: string };
    const jobType = kind === "bulk" ? "bulk-scrap" : data.jobType;
    track("generate_lead", { form_type: kind, page: window.location.pathname, job_type: jobType });
    track("enquiry_form_success", { form_type: kind, page: window.location.pathname, job_type: jobType });
    if (successEvent) track(successEvent, { page: window.location.pathname, job_type: jobType });
    router.push("/thank-you");
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const honeypot = String(fd.get("company_website") ?? "");
    const raw: Record<string, unknown> = {};
    fd.forEach((value, key) => {
      if (key !== "company_website") raw[key] = typeof value === "string" ? value : "";
    });
    // Multi-choice chips submit several values under one name → array (empty when none tapped).
    const multi = new Set(Array.from(form.querySelectorAll<HTMLInputElement>("input[data-multi]"), (el) => el.name));
    for (const key of multi) raw[key] = fd.getAll(key).map(String);

    track("enquiry_form_submit", { form_type: kind, page: window.location.pathname });
    setNotice(null);

    const result = validate(schema, raw);
    if (!result.success) {
      setErrors(result.errors);
      const first = Object.keys(result.errors)[0];
      // Searchable dropdowns submit through a hidden input; focus their visible box instead.
      const el = form.querySelector<HTMLElement>(`[data-field="${first}"], [name="${first}"]:not([type="hidden"])`);
      el?.focus();
      return;
    }
    setErrors({});

    const verdict = checkSubmission({
      payload: result.data,
      honeypot,
      startedAt: startedAt.current,
      store: safeStorage("localStorage"),
    });

    if (verdict.kind === "bot") {
      if (honeypot) return; // silently drop obvious bots
      // Submitted unusually fast (e.g. autofill). Ask once more rather than losing a real lead.
      startedAt.current = 0;
      setNotice({ tone: "info", text: "Please check your details once more and press the button again." });
      return;
    }
    if (verdict.kind === "duplicate") {
      setNotice({
        tone: "info",
        text: `You already prepared this enquiry a few minutes ago (reference ${verdict.reference}). If you have not sent it yet, open WhatsApp again.`,
        action: verdict.url ? { label: "Open WhatsApp again", href: verdict.url } : undefined,
      });
      return;
    }
    if (verdict.kind === "rate-limited") {
      setNotice({
        tone: "error",
        text: "Several enquiries were sent from this device recently. Please call us or message on WhatsApp directly.",
      });
      return;
    }

    setSubmitting(true);
    const reference = generateReference();
    const meta: LeadMeta = { reference, sourcePage: window.location.pathname, context, utm: readUtm() };
    const message = buildMessage(result.data, meta);
    const delivery = activeChannel.deliver({ kind, meta, message });

    if (delivery instanceof Promise) {
      delivery
        .then((r) => finish(r, reference, result.data))
        .catch(() => finish({ status: "failed", error: "network" }, reference, result.data));
      return;
    }
    if (delivery.status === "handoff") {
      // Must run synchronously inside the submit event to avoid popup blockers.
      const win = window.open(delivery.url, "_blank");
      if (win) win.opener = null;
    }
    finish(delivery, reference, result.data);
  };

  return { errors, notice, noticeRef, submitting, onSubmit, onChange, onFocusCapture };
}
