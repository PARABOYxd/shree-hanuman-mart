import Link from "next/link";
import { footerNav } from "@/config/navigation";
import { directoryLinks, hoursLines, mapsUrl, siteConfig, socialEntries } from "@/config/site";
import { whatsappIntro, whatsappUrl } from "@/lib/leads/message";
import { Container } from "@/components/shared/Container";
import { Logo } from "@/components/shared/Logo";

export function Footer() {
  const groups = footerNav();
  const { contact, address, businessHours, gstin } = siteConfig;
  const socials = socialEntries();

  return (
    <footer className="bg-forest-deep pb-24 text-paper/80 lg:pb-0">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2.4fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-sm leading-relaxed">{siteConfig.description}</p>
            {siteConfig.shopName && siteConfig.foundedYear && (
              <p className="mt-3 max-w-sm text-[0.95rem] text-paper">
                Shop: {siteConfig.shopName}, Mahim (W) — since {siteConfig.foundedYear}
              </p>
            )}
            <dl className="mt-7 space-y-3 text-[0.95rem]">
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-paper/50">Phone</dt>
                <dd>
                  <a href={`tel:${contact.phone}`} data-placement="footer" className="font-semibold text-paper hover:underline">
                    {contact.phoneDisplay}
                  </a>
                  {contact.altPhones.map((p) => (
                    <span key={p.phone} className="mt-1 block text-sm text-paper/70">
                      Not reachable? Call{" "}
                      <a href={`tel:${p.phone}`} data-placement="footer-alt" className="hover:text-paper hover:underline">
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
                    className="font-semibold text-paper hover:underline"
                  >
                    Message us on WhatsApp
                  </a>
                </dd>
              </div>
              {contact.email && (
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-paper/50">Email</dt>
                  <dd>
                    <a href={`mailto:${contact.email}`} className="text-paper hover:underline">
                      {contact.email}
                    </a>
                  </dd>
                </div>
              )}
              {address && (
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-paper/50">Address</dt>
                  <dd>
                    <a href={mapsUrl() ?? "#"} target="_blank" rel="noopener noreferrer" className="hover:underline">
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
                  <dd className="flex flex-wrap gap-x-5 gap-y-1">
                    {socials.map(({ key, label, url }) => (
                      <a key={key} href={url} target="_blank" rel="noopener noreferrer me" className="inline-block py-1 hover:underline">
                        {label}
                      </a>
                    ))}
                    <a href="/review" target="_blank" rel="noopener" data-placement="footer-review" className="inline-block py-1 hover:underline">
                      Review us on Google
                    </a>
                  </dd>
                </div>
              )}
            </dl>
            {directoryLinks.length > 0 && (
              <p className="mt-4 text-sm text-paper/70">
                Find us on:{" "}
                {directoryLinks.map((d, i) => (
                  <span key={d.label}>
                    {i > 0 && " · "}
                    <a href={d.url} target="_blank" rel="noopener" className="hover:text-paper hover:underline">
                      {d.label}
                    </a>
                  </span>
                ))}
              </p>
            )}
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 xl:grid-cols-5">
            {groups.map((g) => (
              <div key={g.heading}>
                <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-paper">{g.heading}</p>
                <ul className="mt-4 space-y-2 text-[0.92rem]">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} prefetch={false} className="hover:text-paper hover:underline">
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
        <Container className="flex flex-col gap-3 py-6 text-sm text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName ?? siteConfig.name}
            {gstin ? ` · GSTIN ${gstin}` : ""}
          </p>
          <ul className="flex flex-wrap gap-5">
            <li>
              <Link href="/hi" prefetch={false} hrefLang="hi-IN" lang="hi-IN" className="hover:text-paper">
                हिंदी
              </Link>
            </li>
            <li>
              <Link href="/mr" prefetch={false} hrefLang="mr-IN" lang="mr-IN" className="hover:text-paper">
                मराठी
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" prefetch={false} className="hover:text-paper">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/terms-and-conditions" prefetch={false} className="hover:text-paper">
                Terms and conditions
              </Link>
            </li>
          </ul>
        </Container>
      </div>
    </footer>
  );
}
