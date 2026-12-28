import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";

export interface BreadcrumbItem {
  label: ReactNode;
  href?: string;
}

interface BreadcrumbsProps {
  dict: Dictionary;
  items: BreadcrumbItem[];
  variant?: "plain" | "banner";
}

export function Breadcrumbs({
  dict,
  items,
  variant = "plain",
}: BreadcrumbsProps) {
  const inBanner = variant === "banner";

  return (
    <nav aria-label={dict.breadcrumbs.label}>
      <ol
        className={inBanner
          ? "flex flex-wrap items-center justify-center gap-2 text-sm font-medium text-primary-700"
          : undefined}
      >
        {items.map((item, idx) => (
          <li
            key={item.href ?? idx}
            className={inBanner ? "flex items-center gap-2" : undefined}
          >
            {inBanner && idx > 0 ? (
              <ChevronRight
                aria-hidden="true"
                className="size-3.5 shrink-0 text-primary-600 rtl:rotate-180"
              />
            ) : null}
            {item.href ? (
              <Link
                href={item.href}
                className={inBanner ? "underline-offset-4 hover:underline" : undefined}
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current="page"
                className={inBanner ? "font-bold text-heading" : undefined}
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
