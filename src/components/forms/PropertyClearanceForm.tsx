"use client";

import { useId } from "react";
import { propertyClearanceMessage } from "@/lib/leads/message";
import { PROPERTY_TYPES, propertyClearanceSchema, type PropertyType } from "@/schemas/lead.schema";
import { ChoiceChips, TextField, TextareaField } from "./FormField";
import { FormShell } from "./FormShell";
import { useLeadForm } from "./useLeadForm";

/** Clear a place: name, which place, where — details optional. */
export function PropertyClearanceForm({ context, defaults }: { context?: string; defaults?: { propertyType?: PropertyType } }) {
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

  return (
    <FormShell
      {...form}
      idPrefix={idPrefix}
      ariaLabel="Clear a place"
      submitLabel="Send on WhatsApp"
      photoNote="Have photos of the place? Send them in the same WhatsApp chat — it helps us plan and quote."
    >
      <ChoiceChips
        {...f}
        name="propertyType"
        label="What do you want cleared?"
        options={PROPERTY_TYPES}
        required
        defaultValue={defaults?.propertyType}
        className="sm:col-span-2"
        error={e.propertyType}
      />
      <TextField {...f} name="name" label="Your name" required autoComplete="name" error={e.name} />
      <TextField {...f} name="phone" label="Mobile number" required type="tel" inputMode="tel" autoComplete="tel" maxLength={16} placeholder="10-digit number" error={e.phone} />
      <TextField {...f} name="area" label="Your area" required autoComplete="address-level2" placeholder="e.g. Bandra West" error={e.area} />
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
    </FormShell>
  );
}
