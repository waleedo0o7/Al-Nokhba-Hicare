import type { Metadata } from "next";
import { LOCALES, type Locale } from "./i18n";

export interface BuildPageMetadataOptions {
  locale: Locale;
  pathname: string;
  title: string;
  description?: string | null;
  canonicalUrl?: string | null;
  noIndex?: boolean | null;
  canonicalLocale?: Locale;
  alternateLocales?: readonly Locale[];
}

export function getBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return raw.replace(/\/+$/, "");
}

export function getLocalizedUrl(locale: Locale, pathname: string): string {
  return `${getBaseUrl()}/${locale}${normalizePathname(pathname)}`;
}

export function getLanguageAlternates(
  pathname: string,
  locales: readonly Locale[],
) {
  const entries = locales.map((locale) => [
    locale,
    getLocalizedUrl(locale, pathname),
  ]);
  if (locales.includes("ar")) {
    entries.push(["x-default", getLocalizedUrl("ar", pathname)]);
  }
  return Object.fromEntries(entries);
}

export function isCanonicalPath(
  locale: Locale,
  pathname: string,
  canonicalUrl?: string | null,
) {
  if (!canonicalUrl?.trim()) return true;
  try {
    return (
      new URL(canonicalUrl.trim(), getBaseUrl()).href.replace(/\/+$/, "") ===
      getLocalizedUrl(locale, pathname)
    );
  } catch {
    return false;
  }
}

function normalizePathname(pathname: string): string {
  if (!pathname || pathname === "/") {
    return "";
  }
  const withLeading = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return withLeading.replace(/\/+$/, "");
}

export function buildPageMetadata({
  locale,
  pathname,
  title,
  description,
  canonicalUrl,
  noIndex,
  canonicalLocale = locale,
  alternateLocales = LOCALES,
}: BuildPageMetadataOptions): Metadata {
  const shouldNoIndex = Boolean(noIndex);

  return {
    title,
    description: description ?? undefined,
    alternates: {
      canonical:
        canonicalUrl?.trim() || getLocalizedUrl(canonicalLocale, pathname),
      languages: shouldNoIndex
        ? undefined
        : getLanguageAlternates(
            pathname,
            alternateLocales.filter((language) =>
              isCanonicalPath(language, pathname, canonicalUrl),
            ),
          ),
    },
    robots: {
      index: !shouldNoIndex,
      follow: !shouldNoIndex,
    },
  };
}
