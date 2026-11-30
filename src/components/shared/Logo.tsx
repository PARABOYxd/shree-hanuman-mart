import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cx } from "@/lib/utils/cx";

export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="2" fill="#17362a" />
      <path d="M10 9h5v8.5h10V9h5v21h-5v-8h-10v8h-5V9Z" fill="#f6f4ee" />
      <rect x="9" y="32" width="22" height="2.4" fill="#e0a526" />
    </svg>
  );
}

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" className={cx("inline-flex items-center gap-2.5", className)} aria-label={`${siteConfig.name}, home`}>
      <LogoMark className="size-8 sm:size-9" />
      <span className="leading-none">
        <span
          className={cx(
            "block whitespace-nowrap font-display text-[0.9rem] font-extrabold uppercase tracking-[0.03em] sm:text-[1.05rem] sm:tracking-[0.06em]",
            tone === "light" ? "text-paper" : "text-forest",
          )}
        >
          {siteConfig.name}
        </span>
        <span
          className={cx(
            "mt-1 block whitespace-nowrap text-[0.62rem] font-medium uppercase tracking-[0.08em] sm:text-[0.68rem] sm:tracking-[0.14em]",
            tone === "light" ? "text-paper/65" : "text-muted",
          )}
        >
          Metal &amp; Paper{siteConfig.foundedYear ? ` · Since ${siteConfig.foundedYear}` : ""}
        </span>
      </span>
    </Link>
  );
}
