import Link from "next/link";
import type { ReactNode } from "react";
import type { Dictionary } from "@/lib/i18n";

export interface BreadcrumbItem {
  label: ReactNode;
  href?: string;
}

interface BreadcrumbsProps {
  dict: Dictionary;
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ dict, items }: BreadcrumbsProps) {
  return (
    <nav aria-label={dict.breadcrumbs.label}>
      <ol>
        {items.map((item, idx) => (
          <li key={item.href ?? idx}>
            {item.href ? (
              <Link href={item.href}>{item.label}</Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
