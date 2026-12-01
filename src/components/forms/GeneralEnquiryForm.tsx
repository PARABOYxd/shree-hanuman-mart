"use client";

import { useId } from "react";
import { generalEnquiryMessage } from "@/lib/leads/message";
import { generalEnquirySchema } from "@/schemas/lead.schema";
import { TextField, TextareaField } from "./FormField";
import { FormShell } from "./FormShell";
import { useLeadForm } from "./useLeadForm";

export function GeneralEnquiryForm({ context }: { context?: string }) {
  const idPrefix = `gen${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const form = useLeadForm({ kind: "general", schema: generalEnquirySchema, buildMessage: generalEnquiryMessage, context });
  const e = form.errors;
  const f = { idPrefix };

  return (
    <FormShell {...form} idPrefix={idPrefix} ariaLabel="Ask a question" submitLabel="Send on WhatsApp">
      <TextField {...f} name="name" label="Your name" required autoComplete="name" error={e.name} />
      <TextField {...f} name="phone" label="Mobile number" required type="tel" inputMode="tel" autoComplete="tel" maxLength={16} placeholder="10-digit number" error={e.phone} />
      <TextareaField {...f} name="message" label="Your question" required rows={4} maxLength={500} className="sm:col-span-2" error={e.message} />
    </FormShell>
  );
}
