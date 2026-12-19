"use client";

import { Suspense, useEffect, useId, useState } from "react";
import { useSearchParams } from "next/navigation";
import { windowEnquiryMessage } from "@/lib/leads/message";
import {
  WHEN_CHOICES,
  WINDOW_NEEDS,
  WINDOW_SCOPES,
  windowEnquirySchema,
  type WindowNeed,
} from "@/schemas/lead.schema";
import { ChoiceChips, TextField, TextareaField } from "./FormField";
import { FormShell } from "./FormShell";
import { useLeadForm } from "./useLeadForm";

const isWindowNeed = (v: string | null): v is WindowNeed => WINDOW_NEEDS.some((w) => w.value === v);

function WindowModeSync({
  idPrefix,
  onSelect,
}: {
  idPrefix: string;
  onSelect: (need: WindowNeed) => void;
}) {
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode");

  useEffect(() => {
    if (!isWindowNeed(mode)) return;
    onSelect(mode);
    const idx = WINDOW_NEEDS.findIndex((w) => w.value === mode);
    const input = document.getElementById(`${idPrefix}-windowNeed-${idx}`);
    if (input instanceof HTMLInputElement && !input.checked) input.click();
  }, [idPrefix, mode, onSelect]);

  return null;
}

/** Dedicated enquiry form for new windows, used windows and old window exchange. */
export function WindowEnquiryForm({
  context = "Windows page",
  defaultNeed = "buy-new",
}: {
  context?: string;
  defaultNeed?: WindowNeed;
}) {
  const idPrefix = `win${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [selectedNeed, setSelectedNeed] = useState<WindowNeed>(defaultNeed);
  const form = useLeadForm({
    kind: "windows",
    schema: windowEnquirySchema,
    buildMessage: windowEnquiryMessage,
    context,
    successEvent: "property_clearance_request",
  });
  const e = form.errors;
  const f = { idPrefix };

  const handleFormChange = (event: React.FormEvent<HTMLFormElement>) => {
    form.onChange(event);
    const target = event.target as HTMLInputElement;
    if (target.name === "windowNeed" && isWindowNeed(target.value)) {
      setSelectedNeed(target.value);
    }
  };

  return (
    <FormShell
      {...form}
      onChange={handleFormChange}
      idPrefix={idPrefix}
      ariaLabel="Window enquiry form"
      submitLabel="Send on WhatsApp"
      photoNote="Don't know exact sizes? No problem — just send a photo of your windows on WhatsApp and our team will guide you."
    >
      <Suspense fallback={null}>
        <WindowModeSync idPrefix={idPrefix} onSelect={setSelectedNeed} />
      </Suspense>
      <div className="sm:col-span-2">
        <ChoiceChips
          {...f}
          name="windowNeed"
          label="What do you need?"
          options={WINDOW_NEEDS}
          required
          defaultValue={defaultNeed}
          error={e.windowNeed}
        />
      </div>
      {selectedNeed !== "remove-only" && (
        <div className="sm:col-span-2">
          <ChoiceChips
            {...f}
            name="windowScope"
            label="Fitting or pickup?"
            options={WINDOW_SCOPES}
            defaultValue="supply-and-fit"
            error={e.windowScope}
          />
        </div>
      )}
      <TextField
        {...f}
        name="phone"
        label="Mobile number"
        required
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        maxLength={16}
        placeholder="10-digit number"
        error={e.phone}
      />
      <TextField
        {...f}
        name="area"
        label="Your area"
        autoComplete="address-level2"
        placeholder="e.g. Mahim, Dadar, Bandra"
        error={e.area}
      />
      <details className="sm:col-span-2 rounded-sm border border-rule bg-paper/60 p-4">
        <summary className="cursor-pointer text-sm font-semibold text-ink">
          + Add window count, sizes or name (optional)
        </summary>
        <p className="mt-2 text-xs text-muted">
          Skip this if you are unsure of sizes — you can share window photos directly on WhatsApp after tapping the button below.
        </p>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <TextField {...f} name="name" label="Your name" autoComplete="name" error={e.name} />
          <TextField
            {...f}
            name="jobSize"
            label="How many windows / approx size"
            placeholder="e.g. 4 windows or 2 BHK flat"
            error={e.jobSize}
          />
          <ChoiceChips {...f} name="when" label="When do you need it?" options={WHEN_CHOICES} className="sm:col-span-2" error={e.when} />
          <TextareaField
            {...f}
            name="details"
            label="Extra details (floor, lift, grill, glass)"
            rows={3}
            maxLength={500}
            placeholder="Optional — floor number, lift availability, MS grill, or Domal 2-track / 3-track…"
            className="sm:col-span-2"
            error={e.details}
          />
        </div>
      </details>
    </FormShell>
  );
}
