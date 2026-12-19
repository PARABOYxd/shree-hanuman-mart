import Link from "next/link";
import { ChevronDown, Phone } from "lucide-react";
import { primaryNav, servicesMenu } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/shared/Container";
import { Logo } from "@/components/shared/Logo";
import { ButtonLink, buttonClass } from "@/components/shared/Button";
import { QuoteLink } from "@/components/shared/QuoteLink";
import { MobileNavigation } from "./MobileNavigation";

export function Header() {
  const menu = servicesMenu();

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-forest focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Container className="flex h-[4.5rem] items-center justify-between gap-3 sm:gap-5">
        <Logo className="shrink-0" />

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-0.5 2xl:gap-1">
            {primaryNav
              .filter((item) => item.href !== "/")
              .map((item) =>
              item.href === "/services" ? (
                <li key={item.href} className="group relative">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1 whitespace-nowrap px-1.5 py-2 text-[0.86rem] font-medium text-ink-soft hover:text-forest 2xl:px-2.5 2xl:text-[0.94rem]"
                  >
                    Services
                    <ChevronDown
                      className="size-4 transition-transform group-focus-within:rotate-180 group-hover:rotate-180"
                      aria-hidden="true"
                    />
                  </Link>
                  <div className="invisible absolute left-1/2 top-full z-50 w-[52rem] -translate-x-1/2 pt-2 opacity-0 transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <div className="grid grid-cols-3 gap-8 border border-rule bg-white p-7 shadow-[0_18px_40px_-24px_rgba(15,38,29,0.45)]">
                      {menu.map((group) => (
                        <div key={group.heading}>
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{group.heading}</p>
                          <ul className="mt-3 space-y-0.5">
                            {group.links.map((l) => (
                              <li key={l.href}>
                                <Link href={l.href} className="block py-1.5 text-[0.94rem] text-ink hover:text-accent-strong">
                                  {l.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <div className="col-span-3 flex items-center justify-between border-t border-rule pt-4 text-sm font-semibold">
                        <Link href="/services" className="text-accent-strong hover:underline">
                          View all services
                        </Link>
                        <Link href="/partners" className="text-forest hover:text-accent-strong hover:underline">
                          B2B partners (Contractors &amp; societies)
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="whitespace-nowrap px-1.5 py-2 text-[0.86rem] font-medium text-ink-soft hover:text-forest 2xl:px-2.5 2xl:text-[0.94rem]"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={`tel:${siteConfig.contact.phone}`}
            data-placement="header"
            className="hidden items-center gap-1.5 whitespace-nowrap px-1.5 text-[0.86rem] font-semibold text-forest hover:text-accent-strong xl:inline-flex 2xl:px-2 2xl:text-[0.92rem]"
          >
            <Phone className="size-4 shrink-0" aria-hidden="true" />
            {siteConfig.contact.phoneDisplay}
          </a>
          {/* Display is controlled by wrappers: ButtonLink's own inline-flex would override `hidden`. */}
          <span className="hidden sm:block xl:hidden">
            <ButtonLink href={`tel:${siteConfig.contact.phone}`} variant="primary" placement="header" className="whitespace-nowrap">
              <Phone className="size-4 shrink-0" aria-hidden="true" />
              Call now
            </ButtonLink>
          </span>
          <span className="hidden lg:block">
            <QuoteLink className={buttonClass("secondary", "whitespace-nowrap")} placement="header">Get a quote</QuoteLink>
          </span>
          <a
            href={`tel:${siteConfig.contact.phone}`}
            data-placement="header-mobile"
            className="inline-flex size-11 items-center justify-center rounded-sm bg-accent text-white sm:hidden"
            aria-label={`Call ${siteConfig.contact.phoneDisplay}`}
          >
            <Phone className="size-5" aria-hidden="true" />
          </a>
          <MobileNavigation primary={primaryNav} services={menu} />
        </div>
      </Container>
    </header>
  );
}
