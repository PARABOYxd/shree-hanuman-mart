export type PartnerType = "client" | "supplier" | "transporter" | "association";

export type Partner = {
  /** Business name as the partner uses it. */
  name: string;
  type: PartnerType;
  /** What they do and how we work together, in one or two short lines. */
  description: string;
  /** Their own website (https://…). Leave out when they have none. */
  website?: string;
  /** Area or city, e.g. "Dharavi, Mumbai". */
  location?: string;
};
