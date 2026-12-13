"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { cn } from "@/lib/cn";
import { getAlternateLocale, type Locale } from "@/lib/i18n";

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
  fullWidth?: boolean;
  className?: string;
}

export function LanguageSwitcher({
  locale,
  label,
  fullWidth = false,
  className,
}: LanguageSwitcherProps) {
  const pathname = usePathname() || `/${locale}`;
  const altLocale = getAlternateLocale(locale);

  let targetHref = `/${altLocale}`;
  if (pathname === `/${locale}` || pathname === `/${locale}/`) {
    targetHref = `/${altLocale}`;
  } else if (pathname.startsWith(`/${locale}/`)) {
    targetHref = `/${altLocale}${pathname.slice(`/${locale}`.length)}`;
  }

  const switchesDetail =
    /^\/(ar|en)\/(departments|doctors|articles)\/[^/]+\/?$/.test(pathname);
  if (switchesDetail && altLocale === "ar") {
    targetHref += "?languageSwitch=1";
  }

  return (
    <Link
      href={targetHref}
      hrefLang={altLocale}
      lang={altLocale}
      prefetch={switchesDetail ? false : undefined}
      className={cn(
        "inline-flex h-9 items-center justify-center gap-2 rounded-md border border-border bg-surface px-3.5 text-sm font-semibold whitespace-nowrap text-heading select-none",
        "transition-colors duration-200 hover:bg-neutral-100",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary",
        fullWidth && "w-full",
        className,
      )}
    >
      <Globe className="size-4 shrink-0 text-brand-primary" aria-hidden="true" />
      <span>{label}</span>
    </Link>
  );
}
