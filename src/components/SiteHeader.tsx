import type { Dictionary, Locale } from "@/lib/i18n";
import {
  SiteHeaderClient,
  type HeaderDepartmentLink,
} from "./SiteHeaderClient";

export type { HeaderDepartmentLink };

interface SiteHeaderProps {
  locale: Locale;
  dict: Dictionary;
  hospitalName: string;
  departments?: HeaderDepartmentLink[];
}

export function SiteHeader({
  locale,
  dict,
  hospitalName,
  departments = [],
}: SiteHeaderProps) {
  return (
    <SiteHeaderClient
      locale={locale}
      dict={dict}
      hospitalName={hospitalName}
      departments={departments}
    />
  );
}
