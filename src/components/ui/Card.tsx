import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type CardVariant = "white" | "pale" | "translucent" | "elevated";
export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  interactive?: boolean;
  padding?: CardPadding;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  white: "bg-surface border border-border shadow-soft",
  pale: "bg-brand-pale border border-primary-100",
  translucent:
    "bg-surface/85 backdrop-blur-md border border-white/60 shadow-soft",
  elevated: "bg-surface border border-border shadow-elevated",
};

const PADDING_CLASSES: Record<CardPadding, string> = {
  none: "p-0",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

/**
 * Surface card container with dark-teal ambient shadows and optional hover elevation.
 */
export function Card({
  variant = "white",
  interactive = false,
  padding = "md",
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card text-start",
        VARIANT_CLASSES[variant],
        PADDING_CLASSES[padding],
        interactive &&
          "transition-all duration-200 hover:-translate-y-0.5 hover:shadow-elevated",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
