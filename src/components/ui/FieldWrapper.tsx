import * as React from "react";
import { cn } from "@/lib/cn";

export interface FieldWrapperProps {
  id?: string;
  label?: string;
  required?: boolean;
  helperText?: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}

export function FieldWrapper({
  id,
  label,
  required = false,
  helperText,
  error,
  className,
  children,
}: FieldWrapperProps) {
  return (
    <div className={cn("flex flex-col gap-1.5 text-start", className)}>
      {label ? (
        <label
          htmlFor={id}
          className="text-sm font-medium text-heading"
        >
          {label}
          {required ? (
            <span className="ms-1 text-danger-500" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      ) : null}
      {children}
      {error ? (
        <p
          id={id ? `${id}-error` : undefined}
          role="alert"
          className="text-xs font-medium text-danger-600"
        >
          {error}
        </p>
      ) : helperText ? (
        <p
          id={id ? `${id}-helper` : undefined}
          className="text-xs text-muted"
        >
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
