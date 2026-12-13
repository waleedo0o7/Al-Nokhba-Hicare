import * as React from "react";
import { cn } from "@/lib/cn";

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  inputSize?: "sm" | "md" | "lg";
  rounded?: boolean;
  error?: boolean;
  startIcon?: React.ReactNode;
  endContent?: React.ReactNode;
}

const SIZE_CLASSES: Record<NonNullable<InputProps["inputSize"]>, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-3.5 text-sm",
  lg: "h-12 px-4 text-base",
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input(
    {
      inputSize = "md",
      rounded = false,
      error = false,
      startIcon,
      endContent,
      className,
      ...props
    },
    ref,
  ) {
    const inputClasses = cn(
      "w-full border bg-surface text-body placeholder:text-neutral-400 transition-colors duration-200 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-400",
      rounded ? "rounded-pill" : "rounded-md",
      SIZE_CLASSES[inputSize],
      startIcon && "ps-10",
      endContent && "pe-10",
      error
        ? "border-danger-500 focus:border-danger-500 focus:ring-danger-500/20"
        : "border-border hover:border-primary-300 focus:border-brand-secondary focus:ring-brand-secondary/20",
      className,
    );

    if (!startIcon && !endContent) {
      return (
        <input
          ref={ref}
          aria-invalid={error || props["aria-invalid"] || undefined}
          className={inputClasses}
          {...props}
        />
      );
    }

    return (
      <div className="relative flex w-full items-center">
        {startIcon ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute start-3.5 flex items-center text-muted"
          >
            {startIcon}
          </span>
        ) : null}
        <input
          ref={ref}
          aria-invalid={error || props["aria-invalid"] || undefined}
          className={inputClasses}
          {...props}
        />
        {endContent ? (
          <span className="absolute end-3 flex items-center text-muted">
            {endContent}
          </span>
        ) : null}
      </div>
    );
  },
);
