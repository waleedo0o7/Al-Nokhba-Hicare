import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SectionHeaderAlign = "center" | "start";

export interface SectionHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: SectionHeaderAlign;
  underline?: boolean;
  className?: string;
}

const ALIGN_CLASSES: Record<SectionHeaderAlign, string> = {
  center: "mx-auto text-center items-center",
  start: "text-start items-start",
};

/**
 * Consistent heading block for page sections with optional eyebrow, description, and accent bar.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "start",
  underline = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex max-w-2xl flex-col gap-3",
        ALIGN_CLASSES[align],
        className,
      )}
    >
      {eyebrow ? (
        <span className="text-[0.8125rem] font-bold tracking-wider uppercase text-brand-secondary">
          {eyebrow}
        </span>
      ) : null}

      <h2 className="text-[clamp(1.5rem,1.4vw+1rem,2.25rem)] font-bold leading-tight tracking-tight text-heading">
        {title}
      </h2>

      {underline ? (
        <span
          aria-hidden="true"
          className={cn(
            "block h-1 w-14 rounded-pill bg-brand-secondary",
            align === "center" ? "mx-auto" : "ms-0",
          )}
        />
      ) : null}

      {description ? (
        <p className="text-base leading-relaxed text-muted md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
