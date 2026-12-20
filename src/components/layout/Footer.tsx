import Link from "next/link";
import { footerNav } from "@/config/navigation";
import { directoryLinks, hoursLines, mapsUrl, siteConfig, socialEntries } from "@/config/site";
import { whatsappIntro, whatsappUrl } from "@/lib/leads/message";
import { Container } from "@/components/shared/Container";
import { Logo } from "@/components/shared/Logo";

const tapLink = "tl";

export function Footer() {
  const groups = footerNav();
  const { contact, address, businessHours, gstin } = siteConfig;
  const socials = socialEntries();

  return (
    <footer className="bg-forest-deep pb-24 text-paper/80 lg:pb-0">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_2.4fr] lg:gap-12">
          <div>
            <Logo tone="light" className="min-h-11" />
            <p className="mt-5 max-w-sm leading-relaxed">{siteConfig.description}</p>
            {siteConfig.shopName && siteConfig.foundedYear && (
              <p className="mt-3 max-w-sm text-[0.95rem] text-paper">
                Shop: {siteConfig.shopName}, Mahim (W) — since {siteConfig.foundedYear}
              </p>
            )}
            <dl className="mt-6 space-y-3 text-[0.95rem]">
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-paper/50">Phone</dt>
                <dd>
                  <a href={`tel:${contact.phone}`} data-placement="footer" className={`${tapLink} font-semibold`}>
                    {contact.phoneDisplay}
                  </a>
                  {contact.altPhones.map((p) => (
                    <span key={p.phone} className="block text-sm text-paper/70">
                      Not reachable? Call{" "}
                      <a href={`tel:${p.phone}`} data-placement="footer-alt" className={tapLink}>
                        {p.display}
                      </a>
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-paper/50">WhatsApp</dt>
                <dd>
                  <a
                    href={whatsappUrl(whatsappIntro())}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-placement="footer"
                    className={`${tapLink} font-semibold`}
                  >
                    Message us on WhatsApp
                  </a>
                </dd>
              </div>
              {contact.email && (
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-paper/50">Email</dt>
                  <dd>
                    <a href={`mailto:${contact.email}`} className={tapLink}>
                      {contact.email}
                    </a>
                  </dd>
                </div>
              )}
              {address && (
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-paper/50">Address</dt>
                  <dd>
                    <a
                      href={mapsUrl() ?? "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center hover:underline"
                    >
                      {address.streetAddress}, {address.locality} {address.postalCode}
                    </a>
                  </dd>
                </div>
              )}
              {businessHours && (
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-paper/50">Hours</dt>
                  {hoursLines().map((line) => (
                    <dd key={line}>{line}</dd>
                  ))}
                </div>
              )}
              {socials.length > 0 && (
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-paper/50">Follow</dt>
                  <dd className="flex flex-wrap gap-x-5">
                    {socials.map(({ key, label, url }) => (
                      <a key={key} href={url} target="_blank" rel="noopener noreferrer me" className={tapLink}>
                        {label}
                      </a>
                    ))}
                    <a href="/review" target="_blank" rel="noopener" data-placement="footer-review" className={tapLink}>
                      Review us on Google
                    </a>
                  </dd>
                </div>
              )}
            </dl>
            {directoryLinks.length > 0 && (
              <div className="mt-4 text-sm text-paper/70">
                <p>Find us on:</p>
                <ul className="mt-1 flex flex-wrap gap-x-5">
                  {directoryLinks.map((d) => (
                    <li key={d.label}>
                      <a href={d.url} target="_blank" rel="noopener" className={tapLink}>
                        {d.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-x-8">
            {groups.map((g) => (
              <div key={g.heading}>
                <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-paper">{g.heading}</p>
                <ul className="mt-2 text-[0.95rem]">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} prefetch={false} className={tapLink}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </Container>
      <div className="border-t border-paper/10">
        <Container className="flex flex-col gap-2 py-4 text-sm text-paper/60 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName ?? siteConfig.name}
            {gstin ? ` · GSTIN ${gstin}` : ""}
          </p>
          <ul className="flex flex-wrap gap-x-5">
            <li>
              <Link href="/hi" prefetch={false} hrefLang="hi-IN" lang="hi-IN" className={tapLink}>
                हिंदी
              </Link>
            </li>
            <li>
              <Link href="/mr" prefetch={false} hrefLang="mr-IN" lang="mr-IN" className={tapLink}>
                मराठी
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" prefetch={false} className={tapLink}>
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/terms-and-conditions" prefetch={false} className={tapLink}>
                Terms and conditions
              </Link>
            </li>
          </ul>
        </Container>
      </div>
    </footer>
  );
}
