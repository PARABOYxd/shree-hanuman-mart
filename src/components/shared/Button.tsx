import Link from "next/link";
import { cx } from "@/lib/utils/cx";

export type ButtonVariant = "primary" | "secondary" | "outline" | "outlineLight" | "light" | "text";

const base =
  "inline-flex items-center justify-center gap-2 rounded-sm font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60";

export type ButtonSize = "md" | "lg";
const sizes: Record<ButtonSize, string> = {
  md: "min-h-12 px-5 text-[0.95rem]",
  lg: "min-h-13 px-6 text-base",
};

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-white hover:bg-accent-strong",
  secondary: "bg-forest text-paper hover:bg-forest-deep",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink/[0.03]",
  outlineLight: "border border-paper/40 text-paper hover:border-paper hover:bg-paper/5",
  light: "bg-paper text-forest hover:bg-white",
  text: "text-accent-strong underline-offset-4 hover:underline",
};

export function buttonClass(variant: ButtonVariant = "primary", className?: string, size: ButtonSize = "md") {
  return cx(base, variant === "text" ? "" : sizes[size], variants[variant], className);
}

type ButtonLinkProps = {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
  /** Where on the page the CTA sits; sent with click analytics. */
  placement?: string;
  external?: boolean;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">;

/** Link styled as a button. Internal routes use next/link; tel:, https: and wa.me use <a>. */
export function ButtonLink({ href, variant = "primary", size = "md", className, children, placement, external, ...rest }: ButtonLinkProps) {
  const cls = buttonClass(variant, className, size);
  const data = placement ? { "data-placement": placement } : {};
  if (href.startsWith("/") && !external) {
    return (
      <Link href={href} className={cls} {...data} {...rest}>
        {children}
      </Link>
    );
  }
  const newTab = external || href.startsWith("http");
  return (
    <a href={href} className={cls} {...data} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {children}
    </a>
  );
}
