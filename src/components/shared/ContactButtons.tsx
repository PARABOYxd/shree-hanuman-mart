import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { whatsappIntro, whatsappUrl } from "@/lib/leads/message";
import { ButtonLink, type ButtonSize, type ButtonVariant } from "./Button";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function PhoneButton({
  variant = "outline",
  size = "md",
  placement,
  className,
  label = "Call now",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  placement: string;
  className?: string;
  label?: string;
}) {
  return (
    <ButtonLink
      href={`tel:${siteConfig.contact.phone}`}
      variant={variant}
      size={size}
      placement={placement}
      className={className}
      aria-label={`${label}: ${siteConfig.contact.phoneDisplay}`}
    >
      <Phone className="size-4.5" aria-hidden="true" />
      {label}
    </ButtonLink>
  );
}

export function WhatsAppButton({
  variant = "secondary",
  size = "md",
  placement,
  topic,
  className,
  label = "WhatsApp us",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  placement: string;
  /** Prefills the chat with what the visitor was looking at. */
  topic?: string;
  className?: string;
  label?: string;
}) {
  return (
    <ButtonLink
      href={whatsappUrl(whatsappIntro(topic))}
      variant={variant}
      size={size}
      placement={placement}
      className={className}
      external
    >
      <WhatsAppIcon className="size-5" />
      {label}
    </ButtonLink>
  );
}
