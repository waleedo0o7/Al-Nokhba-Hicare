import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MediaFrame } from "@/components/ui";

export interface DepartmentCardProps {
  locale: "ar" | "en";
  slug: string;
  name: string;
  shortDescription?: string | null;
  imageUrl?: string | null;
  placeholderLabel?: string;
}

/**
 * Horizontal split department card linking to the localized department detail route.
 */
export function DepartmentCard({
  locale,
  slug,
  name,
  imageUrl,
  placeholderLabel,
}: DepartmentCardProps) {
  const ArrowIcon = locale === "ar" ? ArrowLeft : ArrowRight;
  const exploreLabel = locale === "ar" ? "اكتشف القسم" : "Explore";

  return (
    <Link
      href={`/${locale}/departments/${slug}`}
      className="group grid min-h-[185px] grid-cols-12 overflow-hidden rounded-card bg-brand-pale shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-light/60"
    >
      <MediaFrame
        aspect="square"
        radius="card"
        src={imageUrl ?? undefined}
        alt={name}
        placeholderLabel={placeholderLabel ?? name}
        className="col-span-5 h-full min-h-[185px] rounded-none border-0"
      />

      <div className="col-span-7 flex flex-col justify-between p-5 text-start">
        <h3 className="text-lg font-bold leading-snug text-heading">
          {name}
        </h3>

        <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary">
          <span>{exploreLabel}</span>
          <ArrowIcon
            className="size-4 transition-transform duration-200 ltr:group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}
