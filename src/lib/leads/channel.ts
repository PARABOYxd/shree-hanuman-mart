import type { LeadKind, LeadMeta } from "./message";
import { whatsappUrl } from "./message";

/**
 * Delivery channel abstraction. Today the only channel is WhatsApp
 * click-to-chat: the visitor's own WhatsApp opens with the enquiry prefilled
 * and THEY press send. Nothing is sent automatically.
 *
 * To add a backend later (WhatsApp Business API, email, CRM), implement
 * another LeadChannel that returns `{ status: "delivered" }` and switch
 * `activeChannel` — the forms do not need to change.
 */
export type PreparedLead = {
  kind: LeadKind;
  meta: LeadMeta;
  message: string;
};

export type DeliveryResult =
  | { status: "handoff"; url: string } // user must complete sending in another app
  | { status: "delivered" }
  | { status: "failed"; error: string };

export interface LeadChannel {
  name: string;
  /**
   * Click-to-chat channels must resolve synchronously so the new window opens
   * inside the click's user-activation window (otherwise popup blockers,
   * especially Safari, stop it). API-based channels may return a Promise.
   */
  deliver(lead: PreparedLead): DeliveryResult | Promise<DeliveryResult>;
}

export const whatsappClickToChat: LeadChannel = {
  name: "whatsapp-click-to-chat",
  deliver(lead) {
    return { status: "handoff", url: whatsappUrl(lead.message) };
  },
};

export const activeChannel: LeadChannel = whatsappClickToChat;

/** What the thank-you page needs to show, kept in sessionStorage only. */
export type LastEnquiry = {
  reference: string;
  kind: LeadKind;
  url: string;
  at: number;
};

export const LAST_ENQUIRY_KEY = "vm:lead:thankyou";
