import { cx } from "@/lib/utils/cx";

export function Container({
  children,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer" | "nav";
}) {
  return <Tag className={cx("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10", className)}>{children}</Tag>;
}
