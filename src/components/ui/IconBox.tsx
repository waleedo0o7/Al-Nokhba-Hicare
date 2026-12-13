import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type IconBoxSize = "sm" | "md" | "lg";
export type IconBoxVariant =
  | "pale"
  | "white"
  | "primary"
  | "emergency"
  | "outline";

export interface IconBoxProps extends HTMLAttributes<HTMLDivElement> {
  size?: IconBoxSize;
  variant?: IconBoxVariant;
  className?: string;
  children: ReactNode;
}

const SIZE_CLASSES: Record<IconBoxSize, string> = {
  sm: "size-9 rounded-sm [&_svg]:size-4",
  md: "size-12 rounded-md [&_svg]:size-5",
  lg: "size-14 rounded-lg [&_svg]:size-6",
};

const VARIANT_CLASSES: Record<IconBoxVariant, string> = {
  pale: "bg-brand-pale text-brand-primary border border-primary-100",
  white: "bg-surface text-brand-primary border border-border shadow-soft",
  primary: "bg-brand-primary text-white",
  emergency: "bg-danger-50 text-emergency border border-danger-200",
  outline: "bg-transparent text-brand-primary border border-primary-200",
};

/**
 * Consistent square framing container for feature, specialty, and status icons.
 */
export function IconBox({
  size = "md",
  variant = "pale",
  className,
  children,
  ...props
}: IconBoxProps) {
  return (
    <div
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        SIZE_CLASSES[size],
        VARIANT_CLASSES[variant],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
