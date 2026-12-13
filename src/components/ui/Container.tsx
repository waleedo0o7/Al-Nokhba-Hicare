import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ContainerSize = "fluid" | "default" | "xl" | "md" | "sm";

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
  className?: string;
  children: ReactNode;
}

const SIZE_CLASSES: Record<ContainerSize, string> = {
  fluid: "w-full",
  default: "mx-auto w-full max-w-[1536px]",
  xl: "mx-auto w-full max-w-[1280px]",
  md: "mx-auto w-full max-w-[960px]",
  sm: "mx-auto w-full max-w-[680px]",
};

/**
 * Responsive horizontal layout container with design-system width constraints.
 */
export function Container({
  size = "default",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        SIZE_CLASSES[size],
        "px-4 sm:px-6 md:px-10 xl:px-14 2xl:px-16",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
