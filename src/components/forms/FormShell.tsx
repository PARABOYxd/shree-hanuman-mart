"use client";

import { Camera, CircleAlert } from "lucide-react";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { PickupTimingNote } from "@/components/shared/PickupTimingNote";
import { cx } from "@/lib/utils/cx";
import { Honeypot } from "./FormField";
import type { Notice } from "./useLeadForm";

type Props = {
  idPrefix: string;
  ariaLabel: string;
  errors: Record<string, string>;
  notice: Notice | null;
  noticeRef: React.RefObject<HTMLDivElement | null>;
  submitting: boolean;
  submitLabel: string;
  photoNote?: string;
  showPickupTiming?: boolean;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onChange: (e: React.FormEvent<HTMLFormElement>) => void;
  onFocusCapture: () => void;
  children: React.ReactNode;
};

export function FormShell({
  ariaLabel,
  errors,
  notice,
  noticeRef,
  submitting,
  submitLabel,
  photoNote,
  showPickupTiming = false,
  onSubmit,
  onChange,
  onFocusCapture,
  children,
}: Props) {
  const errorCount = Object.keys(errors).length;
  return (
    <form
      noValidate
      aria-label={ariaLabel}
      // Never let session-recording tools capture what visitors type.
      data-clarity-mask="true"
      onSubmit={onSubmit}
      onChange={onChange}
      onFocusCapture={onFocusCapture}
      className="relative"
    >
      <Honeypot />

      {errorCount > 0 && (
        <div role="alert" className="mb-6 flex gap-3 border-l-4 border-danger bg-danger/5 px-4 py-3 text-[0.95rem] text-danger">
          <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <p>
            {errorCount === 1 ? "One field needs attention" : `${errorCount} fields need attention`} before we can prepare your
            enquiry.
          </p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">{children}</div>

      {notice && (
        <div
          ref={noticeRef}
          tabIndex={-1}
          role={notice.tone === "error" ? "alert" : "status"}
          className={cx(
            "mt-6 border-l-4 px-4 py-3 text-[0.95rem] focus:outline-none",
            notice.tone === "error" ? "border-danger bg-danger/5 text-danger" : "border-signal bg-signal/10 text-ink",
          )}
        >
          <p>{notice.text}</p>
          {notice.action && (
            <a
              href={notice.action.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block font-semibold text-accent-strong underline"
            >
              {notice.action.label}
            </a>
          )}
        </div>
      )}

      {photoNote && (
        <div className="mt-6 flex gap-3 border-l-4 border-signal bg-signal/10 px-4 py-3 text-[0.95rem] text-ink">
          <Camera className="mt-0.5 size-5 shrink-0 text-forest" aria-hidden="true" />
          <p>
            <strong className="font-semibold">Photos:</strong> {photoNote}
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        aria-busy={submitting || undefined}
        className="mt-6 inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-sm bg-accent px-6 text-base font-semibold text-white transition-colors hover:bg-accent-strong disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        <WhatsAppIcon className="size-5" />
        {submitting ? "Opening WhatsApp…" : submitLabel}
      </button>
      {showPickupTiming && <PickupTimingNote className="mt-3" />}
      <p className="mt-3 text-sm text-muted">
        WhatsApp will open with your details filled in — just press <strong>Send</strong>. We reply on the same chat. See our{" "}
        <a href="/privacy-policy" className="underline">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}
