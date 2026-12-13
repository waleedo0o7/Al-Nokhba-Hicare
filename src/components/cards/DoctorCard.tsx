import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MediaFrame } from "@/components/ui";

export interface DoctorCardProps {
  locale: "ar" | "en";
  slug: string;
  name: string;
  title?: string | null;
  specialty?: string | null;
  imageUrl?: string | null;
}

/**
 * Vertical doctor directory card linking to the localized doctor profile route.
 */
export function DoctorCard({
  locale,
  slug,
  name,
  title,
  specialty,
  imageUrl,
}: DoctorCardProps) {
  const ArrowIcon = locale === "ar" ? ArrowLeft : ArrowRight;
  const profileLabel =
    locale === "ar" ? "عرض ملف الطبيب" : "View Doctor Profile";

  return (
    <Link
      href={`/${locale}/doctors/${slug}`}
      className="group flex flex-col overflow-hidden rounded-card border border-border/60 bg-white shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card"
    >
      <MediaFrame
        aspect="portrait"
        src={imageUrl ?? undefined}
        alt={name}
        placeholderLabel={locale === "ar" ? "صورة الطبيب" : "Doctor Portrait"}
        className="h-[250px] rounded-none border-0 bg-brand-light/40"
      />

      <div className="flex flex-1 flex-col justify-between gap-3 p-5 text-center">
        <div>
          <h3 className="text-lg font-bold leading-snug text-heading">
            {name}
          </h3>
          {title ? (
            <p className="mt-1 text-sm leading-relaxed text-muted">{title}</p>
          ) : null}
          {specialty ? (
            <p className="mt-0.5 text-xs font-medium text-brand-secondary">
              {specialty}
            </p>
          ) : null}
        </div>

        <span className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-brand-primary">
          {profileLabel}
          <ArrowIcon
            className="size-3.5 transition-transform duration-200 ltr:group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
