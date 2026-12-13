import { cn } from "@/lib/cn";

export interface LoaderProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  tone?: "primary" | "secondary" | "white";
  label?: string;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<LoaderProps["size"]>, string> = {
  xs: "h-3.5 w-3.5 border-2",
  sm: "h-4 w-4 border-2",
  md: "h-6 w-6 border-[2.5px]",
  lg: "h-8 w-8 border-[3px]",
  xl: "h-12 w-12 border-4",
};

const TONE_CLASSES: Record<NonNullable<LoaderProps["tone"]>, string> = {
  primary: "border-primary-200 border-t-brand-primary",
  secondary: "border-secondary-200 border-t-brand-secondary",
  white: "border-white/30 border-t-white",
};

export function Loader({
  size = "md",
  tone = "primary",
  label = "Loading...",
  className,
}: LoaderProps) {
  return (
    <span
      role="status"
      className={cn("inline-flex items-center justify-center", className)}
    >
      <span
        aria-hidden="true"
        className={cn(
          "animate-spin rounded-pill",
          SIZE_CLASSES[size],
          TONE_CLASSES[tone],
        )}
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}
