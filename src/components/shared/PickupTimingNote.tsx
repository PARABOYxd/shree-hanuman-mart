import { Clock } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cx } from "@/lib/utils/cx";

/** The pickup timing promise, shown beside the main quote and WhatsApp buttons. */
export function PickupTimingNote({ onDark = false, className }: { onDark?: boolean; className?: string }) {
  return (
    <p className={cx("flex items-start gap-2 text-sm leading-snug", onDark ? "text-paper/80" : "text-ink-soft", className)}>
      <Clock className={cx("mt-0.5 size-4 shrink-0", onDark ? "text-signal" : "text-accent")} aria-hidden="true" />
      <span>{siteConfig.pickupTiming}</span>
    </p>
  );
}
