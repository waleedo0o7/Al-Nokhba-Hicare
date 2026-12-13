import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  selectSize?: "sm" | "md" | "lg";
  error?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<SelectProps["selectSize"]>, string> = {
  sm: "h-9 ps-3 pe-9 text-sm",
  md: "h-11 ps-3.5 pe-10 text-sm",
  lg: "h-12 ps-4 pe-10 text-base",
};

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    { selectSize = "md", error = false, className, children, ...props },
    ref,
  ) {
    return (
      <div className="relative flex w-full items-center">
        <select
          ref={ref}
          aria-invalid={error || props["aria-invalid"] || undefined}
          className={cn(
            "w-full appearance-none rounded-md border bg-surface text-body transition-colors duration-200 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-400",
            SIZE_CLASSES[selectSize],
            error
              ? "border-danger-500 focus:border-danger-500 focus:ring-danger-500/20"
              : "border-border hover:border-primary-300 focus:border-brand-secondary focus:ring-brand-secondary/20",
            className,
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          aria-hidden="true"
          strokeWidth={1.85}
          className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
        />
      </div>
    );
  },
);
