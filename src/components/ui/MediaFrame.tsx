import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export type MediaFrameAspect =
  | "hero"
  | "16/9"
  | "4/3"
  | "portrait"
  | "square";

export type MediaFrameRadius = "card" | "photo" | "panel";

export interface MediaFrameProps {
  aspect?: MediaFrameAspect;
  radius?: MediaFrameRadius;
  src?: string;
  alt: string;
  placeholderLabel?: string;
  priority?: boolean;
  className?: string;
}

const ASPECT_CLASSES: Record<MediaFrameAspect, string> = {
  hero: "aspect-[16/10] lg:aspect-video",
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
  portrait: "aspect-[3/4]",
  square: "aspect-square",
};

const RADIUS_CLASSES: Record<MediaFrameRadius, string> = {
  card: "rounded-card",
  photo: "rounded-xl",
  panel: "rounded-lg",
};

/**
 * Aspect-locked media container rendering a Next.js Image or a styled placeholder surface.
 */
export function MediaFrame({
  aspect = "16/9",
  radius = "card",
  src,
  alt,
  placeholderLabel,
  priority = false,
  className,
}: MediaFrameProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden",
        ASPECT_CLASSES[aspect],
        RADIUS_CLASSES[radius],
        !src &&
          "flex flex-col items-center justify-center gap-2 border border-dashed border-primary-200 bg-brand-pale/80 p-6 text-center text-muted",
        className,
      )}
      role={!src ? "img" : undefined}
      aria-label={!src ? alt : undefined}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 640px"
          className="object-cover"
        />
      ) : (
        <>
          <ImageIcon className="size-8 text-primary-400" aria-hidden="true" />
          <span className="max-w-xs text-xs font-medium leading-relaxed text-muted">
            {placeholderLabel ?? alt}
          </span>
        </>
      )}
    </div>
  );
}
