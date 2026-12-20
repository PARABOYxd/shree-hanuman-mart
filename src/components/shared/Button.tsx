import Link from "next/link";
import { cx } from "@/lib/utils/cx";

export type ButtonVariant = "primary" | "secondary" | "outline" | "outlineLight" | "light" | "text";

export type ButtonSize = "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "bp",
  secondary: "bs",
  outline: "bo",
  outlineLight: "bol",
  light: "bx",
  text: "btx",
};

export function buttonClass(variant: ButtonVariant = "primary", className?: string, size: ButtonSize = "md") {
  return cx("bt", variant === "text" ? "" : size === "lg" ? "bl" : "bm", variants[variant], className);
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
