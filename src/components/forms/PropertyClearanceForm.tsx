"use client";

import { useEffect, useId, useState } from "react";
import { propertyClearanceMessage } from "@/lib/leads/message";
import {
  DEFAULT_JOB_SIZE_HINT,
  JOB_SIZE_HINTS,
  JOB_TYPES,
  WHEN_CHOICES,
  propertyClearanceSchema,
  type JobType,
} from "@/schemas/lead.schema";
import { ChoiceChips, TextField, TextareaField } from "./FormField";
import { FormShell } from "./FormShell";
import { useLeadForm } from "./useLeadForm";

const isJobType = (v: string | null): v is JobType => JOB_TYPES.some((j) => j.value === v);

/** Clearance, dismantling and other bulk jobs: job type, name, where — the rest is optional. */
export function PropertyClearanceForm({ context, defaults }: { context?: string; defaults?: { jobType?: JobType } }) {
  const idPrefix = `prop${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const form = useLeadForm({
    kind: "property",
    schema: propertyClearanceSchema,
    buildMessage: propertyClearanceMessage,
    context,
    successEvent: "property_clearance_request",
  });
  const e = form.errors;
  const f = { idPrefix };
  const [job, setJob] = useState<string | undefined>(defaults?.jobType);

  // A CTA can pre-select the job type with ?job=<type>, e.g. /services/redevelopment-clearance?job=redevelopment#quote
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("job");
    if (!isJobType(fromUrl)) return;
    const input = document.getElementById(`${idPrefix}-jobType-${JOB_TYPES.findIndex((j) => j.value === fromUrl)}`);
    // A real click fires the same change event as a tap, so the job-size hint follows.
    if (input instanceof HTMLInputElement && !input.checked) input.click();
  }, [idPrefix]);

  return (
    <FormShell
      {...form}
      idPrefix={idPrefix}
      ariaLabel="Get a quote for a job"
      submitLabel="Send on WhatsApp"
      showPickupTiming
      photoNote="After WhatsApp opens, tap the paperclip in the chat and attach your photos, then press Send. Photos are not uploaded on this website."
    >
      <div className="sm:col-span-2" onChange={(ev) => setJob((ev.target as HTMLInputElement).value)}>
        <ChoiceChips
          {...f}
          name="jobType"
          label="What is the job?"
          options={JOB_TYPES}
          required
          defaultValue={defaults?.jobType}
          error={e.jobType}
        />
      </div>
      <TextField {...f} name="phone" label="Mobile number" required type="tel" inputMode="tel" autoComplete="tel" maxLength={16} placeholder="10-digit number" className="sm:col-span-2" error={e.phone} />
      <details className="sm:col-span-2 rounded-sm border border-rule bg-paper/60 p-4">
        <summary className="cursor-pointer text-sm font-semibold text-ink">Add more details (optional)</summary>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <TextField {...f} name="name" label="Your name" autoComplete="name" error={e.name} />
          <TextField {...f} name="area" label="Your area" autoComplete="address-level2" placeholder="e.g. Bandra West" error={e.area} />
          <TextField
            {...f}
            name="jobSize"
            label="Job size (approx)"
            placeholder={(job && JOB_SIZE_HINTS[job]) || DEFAULT_JOB_SIZE_HINT}
            className="sm:col-span-2"
            error={e.jobSize}
          />
          <ChoiceChips {...f} name="when" label="When?" options={WHEN_CHOICES} className="sm:col-span-2" error={e.when} />
          <TextareaField
            {...f}
            name="details"
            label="Anything else?"
            rows={3}
            maxLength={500}
            placeholder="What needs to go, floor, lift, by which date…"
            className="sm:col-span-2"
            error={e.details}
          />
        </div>
      </details>
    </FormShell>
  );
}
