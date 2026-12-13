import * as React from "react";
import { cn } from "@/lib/cn";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ error = false, className, ...props }, ref) {
    return (
      <textarea
        ref={ref}
        aria-invalid={error || props["aria-invalid"] || undefined}
        className={cn(
          "min-h-[112px] w-full resize-y rounded-md border bg-surface px-3.5 py-2.5 text-sm text-body placeholder:text-neutral-400 transition-colors duration-200 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-400",
          error
            ? "border-danger-500 focus:border-danger-500 focus:ring-danger-500/20"
            : "border-border hover:border-primary-300 focus:border-brand-secondary focus:ring-brand-secondary/20",
          className,
        )}
        {...props}
      />
    );
  },
);
