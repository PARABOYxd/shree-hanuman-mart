"use client";

import { useId } from "react";
import { bulkScrapMessage } from "@/lib/leads/message";
import { SCRAP_CHOICES, bulkScrapSchema, scrapChoiceFor, type ScrapCategory } from "@/schemas/lead.schema";
import { ChoiceChips, TextField, TextareaField } from "./FormField";
import { FormShell } from "./FormShell";
import { useLeadForm } from "./useLeadForm";

/** Sell scrap: name, what, where — the rest is optional. */
export function BulkScrapForm({ context, defaults }: { context?: string; defaults?: { scrapCategory?: ScrapCategory } }) {
  const idPrefix = `bulk${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const form = useLeadForm({
    kind: "bulk",
    schema: bulkScrapSchema,
    buildMessage: bulkScrapMessage,
    context,
    successEvent: "bulk_quote_request",
  });
  const e = form.errors;
  const f = { idPrefix };

  return (
    <FormShell
      {...form}
      idPrefix={idPrefix}
      ariaLabel="Sell scrap"
      submitLabel="Send on WhatsApp"
      showPickupTiming
      photoNote="After WhatsApp opens, tap the paperclip in the chat and attach your photos, then press Send. Photos are not uploaded on this website."
    >
      <ChoiceChips
        {...f}
        name="scrapTypes"
        label="What do you want to sell?"
        options={SCRAP_CHOICES}
        multiple
        required
        defaultValue={scrapChoiceFor(defaults?.scrapCategory)}
        className="sm:col-span-2"
        error={e.scrapTypes}
      />
      <TextField {...f} name="phone" label="Mobile number" required type="tel" inputMode="tel" autoComplete="tel" maxLength={16} placeholder="10-digit number" className="sm:col-span-2" error={e.phone} />
      <details className="sm:col-span-2 rounded-sm border border-rule bg-paper/60 p-4">
        <summary className="cursor-pointer text-sm font-semibold text-ink">Add more details (optional)</summary>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <TextField {...f} name="name" label="Your name" autoComplete="name" error={e.name} />
          <TextField {...f} name="area" label="Your area" autoComplete="address-level2" placeholder="e.g. Dadar West" error={e.area} />
          <TextField
            {...f}
            name="quantity"
            label="How much? (approx)"
            placeholder="e.g. 200 kg, 1 room, 1 tempo"
            className="sm:col-span-2"
            error={e.quantity}
          />
          <TextareaField
            {...f}
            name="details"
            label="Anything else?"
            rows={3}
            maxLength={500}
            placeholder="Floor, lift, best time to call…"
            className="sm:col-span-2"
            error={e.details}
          />
        </div>
      </details>
    </FormShell>
  );
}
