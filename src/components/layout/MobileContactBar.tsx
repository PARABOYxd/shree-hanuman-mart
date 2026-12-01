import { FileText, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { whatsappIntro, whatsappUrl } from "@/lib/leads/message";
import { QuoteLink } from "@/components/shared/QuoteLink";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

/** All three actions share one style; only a tap shows a brief pressed state. */
const item =
  "flex h-15 flex-col items-center justify-center gap-0.5 text-[0.8rem] font-semibold text-paper transition-colors active:bg-forest-soft";

/** Sticky bottom actions on small screens: call, WhatsApp, quote. */
export function MobileContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-forest-deep bg-forest pb-[env(safe-area-inset-bottom)] lg:hidden">
      <ul className="grid grid-cols-3 divide-x divide-forest-soft">
        <li>
          <a href={`tel:${siteConfig.contact.phone}`} data-placement="mobile-bar" className={item}>
            <Phone className="size-5" aria-hidden="true" />
            Call
          </a>
        </li>
        <li>
          <a
            href={whatsappUrl(whatsappIntro())}
            target="_blank"
            rel="noopener noreferrer"
            data-placement="mobile-bar"
            className={item}
          >
            <WhatsAppIcon className="size-5 text-[#4ade80]" />
            WhatsApp
          </a>
        </li>
        <li>
          <QuoteLink className={item} placement="mobile-bar">
            <FileText className="size-5" aria-hidden="true" />
            Get a quote
          </QuoteLink>
        </li>
      </ul>
    </div>
  );
}
