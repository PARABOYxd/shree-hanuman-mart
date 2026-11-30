import { cx } from "@/lib/utils/cx";

export function SectionHeading({
  title,
  intro,
  id,
  className,
  tone = "dark",
  as: Tag = "h2",
}: {
  title: string;
  intro?: string;
  id?: string;
  className?: string;
  tone?: "dark" | "light";
  as?: "h1" | "h2";
}) {
  return (
    <div className={cx("max-w-3xl", className)}>
      <Tag
        id={id}
        className={cx(
          "text-[1.75rem] font-bold leading-[1.15] sm:text-4xl",
          tone === "light" ? "text-paper" : "text-ink",
        )}
      >
        {title}
      </Tag>
      {intro && (
        <p className={cx("mt-4 text-lg leading-relaxed", tone === "light" ? "text-paper/80" : "text-muted")}>{intro}</p>
      )}
    </div>
  );
}
