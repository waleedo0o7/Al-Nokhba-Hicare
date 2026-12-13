import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SectionSurface = "default" | "white" | "pale" | "gradient" | "dark";
export type SectionSpacing = "lg" | "md" | "sm" | "none";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  surface?: SectionSurface;
  spacing?: SectionSpacing;
  id?: string;
  className?: string;
  children: ReactNode;
}

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  default: "bg-page-bg text-body",
  white: "bg-surface text-body",
  pale: "bg-brand-pale text-body",
  gradient: "bg-linear-to-b from-brand-pale via-surface to-page-bg text-body",
  dark: "bg-brand-dark text-white",
};

const SPACING_CLASSES: Record<SectionSpacing, string> = {
  lg: "py-16 md:py-24",
  md: "py-12 md:py-16",
  sm: "py-8 md:py-12",
  none: "py-0",
};

/**
 * Semantic page section wrapper controlling background surface and vertical rhythm.
 */
export function Section({
  surface = "default",
  spacing = "lg",
  id,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        SURFACE_CLASSES[surface],
        SPACING_CLASSES[spacing],
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
