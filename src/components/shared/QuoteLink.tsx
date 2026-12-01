"use client";

import Link from "next/link";

/**
 * "Get a quote" link. If the current page already has the quotation form
 * (#quote), scroll to it immediately and flash it, instead of loading another
 * page. Otherwise navigate to the bulk scrap form.
 */
export function QuoteLink({
  className,
  children,
  fallbackHref = "/bulk-scrap#quote",
  placement,
}: {
  className?: string;
  /** Where the link sits (header, mobile-bar…), recorded with click analytics. */
  placement?: string;
  children: React.ReactNode;
  fallbackHref?: string;
}) {
  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("quote");
    if (!target) return; // normal navigation
    e.preventDefault();
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
    history.replaceState(null, "", "#quote");
    // Move focus to the heading (not an input, so the phone keyboard stays closed).
    document.getElementById("quote-title")?.focus({ preventScroll: true });
    target.classList.remove("quote-flash");
    void target.offsetWidth; // restart the animation
    target.classList.add("quote-flash");
  };

  return (
    <Link href={fallbackHref} onClick={onClick} className={className} data-placement={placement}>
      {children}
    </Link>
  );
}
