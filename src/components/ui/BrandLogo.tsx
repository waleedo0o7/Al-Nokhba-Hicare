import Image from "next/image";
import { cn } from "@/lib/cn";

export type BrandLogoVariant = "color" | "white";
export type BrandLogoSize = "header" | "footer" | "compact";

export interface BrandLogoProps {
  variant?: BrandLogoVariant;
  size?: BrandLogoSize;
  alt?: string;
  className?: string;
}

const SIZE_CLASSES: Record<BrandLogoSize, string> = {
  compact: "h-9 w-auto",
  header: "h-11 sm:h-12 w-auto",
  footer: "h-12 sm:h-14 w-auto",
};

/**
 * Official Hi-Care Hospital brand mark rendered in full color or inverted pure white.
 */
export function BrandLogo({
  variant = "color",
  size = "header",
  alt = "Hi-Care Hospital",
  className,
}: BrandLogoProps) {
  return (
    <Image
      src="/brand/logo-color.png"
      alt={alt}
      width={260}
      height={80}
      priority={size === "header"}
      className={cn(
        "object-contain select-none",
        SIZE_CLASSES[size],
        variant === "white" && "brightness-0 invert",
        className,
      )}
    />
  );
}
