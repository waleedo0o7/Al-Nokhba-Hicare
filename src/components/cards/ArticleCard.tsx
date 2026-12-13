import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar } from "lucide-react";
import { MediaFrame } from "@/components/ui";

export interface ArticleCardProps {
  locale: "ar" | "en";
  slug: string;
  title: string;
  publishedAt?: string | null;
  excerpt?: string | null;
  imageUrl?: string | null;
}

function formatPublishedDate(
  dateString: string | null | undefined,
  locale: "ar" | "en",
): string | null {
  if (!dateString) return null;
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return null;

  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(parsed);
}

/**
 * Vertical editorial article card linking to the localized article detail route.
 */
export function ArticleCard({
  locale,
  slug,
  title,
  publishedAt,
  imageUrl,
}: ArticleCardProps) {
  const formattedDate = formatPublishedDate(publishedAt, locale);
  const ArrowIcon = locale === "ar" ? ArrowLeft : ArrowRight;
  const readMoreLabel = locale === "ar" ? "قراءة المقال" : "Read Article";

  return (
    <Link
      href={`/${locale}/articles/${slug}`}
      className="group flex flex-col overflow-hidden rounded-card border border-border/60 bg-white shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card"
    >
      <MediaFrame
        aspect="16/9"
        src={imageUrl ?? undefined}
        alt={title}
        placeholderLabel={locale === "ar" ? "صورة المقال" : "Article Image"}
        className="rounded-none border-0"
      />

      <div className="flex flex-1 flex-col justify-between gap-4 p-6 text-start">
        <div className="space-y-2.5">
          {formattedDate ? (
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
              <Calendar
                className="size-3.5 text-brand-secondary"
                aria-hidden="true"
              />
              <time dateTime={publishedAt ?? undefined}>{formattedDate}</time>
            </div>
          ) : null}

          <h3 className="text-lg font-bold leading-snug text-heading">
            {title}
          </h3>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary">
          {readMoreLabel}
          <ArrowIcon
            className="size-3.5 transition-transform duration-200 ltr:group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
