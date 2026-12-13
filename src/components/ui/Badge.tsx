import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type BadgeTone =
  | "primary"
  | "secondary"
  | "success"
  | "danger"
  | "warning"
  | "neutral"
  | "dark";

export type BadgeAppearance = "solid" | "faded" | "outline";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  appearance?: BadgeAppearance;
  pill?: boolean;
  className?: string;
  children: ReactNode;
}

const TONE_APPEARANCE_CLASSES: Record<
  BadgeTone,
  Record<BadgeAppearance, string>
> = {
  primary: {
    solid: "bg-brand-primary text-white",
    faded: "bg-brand-pale text-brand-primary border border-primary-100",
    outline: "border border-brand-primary text-brand-primary",
  },
  secondary: {
    solid: "bg-brand-secondary text-white",
    faded: "bg-secondary-50 text-secondary-700 border border-secondary-200",
    outline: "border border-brand-secondary text-secondary-700",
  },
  success: {
    solid: "bg-success-600 text-white",
    faded: "bg-success-50 text-success-700 border border-success-200",
    outline: "border border-success-600 text-success-700",
  },
  danger: {
    solid: "bg-danger-500 text-white",
    faded: "bg-danger-50 text-danger-700 border border-danger-200",
    outline: "border border-danger-500 text-danger-600",
  },
  warning: {
    solid: "bg-warning-700 text-white",
    faded: "bg-warning-50 text-warning-800 border border-warning-200",
    outline: "border border-warning-600 text-warning-800",
  },
  neutral: {
    solid: "bg-neutral-700 text-white",
    faded: "bg-neutral-100 text-neutral-700 border border-border",
    outline: "border border-neutral-300 text-neutral-700",
  },
  dark: {
    solid: "bg-brand-dark text-white",
    faded: "bg-primary-900/10 text-brand-dark border border-primary-200",
    outline: "border border-brand-dark text-brand-dark",
  },
};

/**
 * Compact status or category indicator pill.
 */
export function Badge({
  tone = "primary",
  appearance = "faded",
  pill = true,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold leading-none whitespace-nowrap",
        pill ? "rounded-pill" : "rounded-sm",
        TONE_APPEARANCE_CLASSES[tone][appearance],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
