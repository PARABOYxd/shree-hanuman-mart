import Link from "next/link";
import { FileText, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { whatsappIntro, whatsappUrl } from "@/lib/leads/message";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

/** Sticky bottom actions on small screens: call, WhatsApp, quote. */
export function MobileContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-forest-deep bg-forest pb-[env(safe-area-inset-bottom)] lg:hidden">
      <ul className="grid grid-cols-3 text-paper">
        <li>
          <a
            href={`tel:${siteConfig.contact.phone}`}
            data-placement="mobile-bar"
            className="flex h-15 flex-col items-center justify-center gap-0.5 text-[0.8rem] font-semibold"
          >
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
            className="flex h-15 flex-col items-center justify-center gap-0.5 bg-accent text-[0.8rem] font-semibold text-white"
          >
            <WhatsAppIcon className="size-5" />
            WhatsApp
          </a>
        </li>
        <li>
          <Link
            href="/bulk-scrap#quote"
            className="flex h-15 flex-col items-center justify-center gap-0.5 text-[0.8rem] font-semibold"
          >
            <FileText className="size-5" aria-hidden="true" />
            Get a quote
          </Link>
        </li>
      </ul>
    </div>
  );
}
