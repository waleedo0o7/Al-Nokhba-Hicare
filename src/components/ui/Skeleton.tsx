import { cn } from "@/lib/cn";

export interface SkeletonProps {
  variant?: "text" | "circle" | "rect" | "card";
  className?: string;
}

export function Skeleton({ variant = "rect", className }: SkeletonProps) {
  if (variant === "card") {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "space-y-3 rounded-card border border-border bg-surface p-5 shadow-soft",
          className,
        )}
      >
        <div className="hc-shimmer h-36 w-full rounded-md" />
        <div className="hc-shimmer h-5 w-2/3 rounded-sm" />
        <div className="hc-shimmer h-4 w-full rounded-sm" />
        <div className="hc-shimmer h-4 w-4/5 rounded-sm" />
      </div>
    );
  }

  const variantClasses: Record<
    Exclude<NonNullable<SkeletonProps["variant"]>, "card">,
    string
  > = {
    text: "h-4 w-full rounded-sm",
    circle: "h-12 w-12 rounded-pill",
    rect: "h-24 w-full rounded-md",
  };

  return (
    <div
      aria-hidden="true"
      className={cn("hc-shimmer", variantClasses[variant], className)}
    />
  );
}
