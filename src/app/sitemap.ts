import type { MetadataRoute } from "next";
import {
  getHomePage,
  getLegalPages,
  getNativePublicDetails,
  getSiteSettings,
} from "@/lib/cms";
import { LOCALES, type Locale } from "@/lib/i18n";
import {
  getLanguageAlternates,
  getLocalizedUrl,
  isCanonicalPath,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

const STATIC_PATHS = [
  "",
  "/about",
  "/departments",
  "/doctors",
  "/services",
  "/booking",
  "/emergency",
  "/articles",
  "/faq",
  "/contact",
  "/privacy",
] as const;

const DETAIL_COLLECTIONS = ["departments", "doctors", "articles"] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [globals, ...details] = await Promise.all([
    Promise.all(
      LOCALES.map(async (locale) => {
        const [home, site, legal] = await Promise.all([
          getHomePage(locale),
          getSiteSettings(locale),
          getLegalPages(locale),
        ]);
        return {
          locale,
          home: home.data?.seo,
          site: site.data?.seo,
          legal: legal.data,
        };
      }),
    ),
    ...DETAIL_COLLECTIONS.map(async (collection) => ({
      collection,
      byLocale: await Promise.all(
        LOCALES.map(async (locale) => ({
          locale,
          data: (await getNativePublicDetails(collection, locale)).data,
        })),
      ),
    })),
  ]);

  const entries: MetadataRoute.Sitemap = [];
  for (const path of STATIC_PATHS) {
    const locales = globals
      .filter(({ locale, home, site, legal }) => {
        if (path === "/privacy" && !legal?.privacyApproved) {
          return false;
        }
        const seo =
          path === ""
            ? home
            : path === "/about"
              ? site
              : path === "/privacy"
                ? legal?.seo
                : null;
        return (
          !seo?.noIndex && isCanonicalPath(locale, path, seo?.canonicalUrl)
        );
      })
      .map(({ locale }) => locale);
    for (const locale of locales) {
      entries.push({
        url: getLocalizedUrl(locale, path),
        changeFrequency: path === "" ? "daily" : "weekly",
        priority: path === "" ? 1 : 0.8,
        alternates: { languages: getLanguageAlternates(path, locales) },
      });
    }
  }

  for (const { collection, byLocale } of details) {
    const records = byLocale
      .flatMap(({ locale, data }) =>
        data.map((doc) => ({
          locale,
          doc,
          path: "/" + collection + "/" + encodeURIComponent(doc.slug),
        })),
      )
      .filter(
        ({ locale, doc, path }) =>
          !doc.seo?.noIndex &&
          isCanonicalPath(locale, path, doc.seo?.canonicalUrl),
      );
    const localesByPath = new Map<string, Locale[]>();
    for (const { locale, path } of records) {
      const locales = localesByPath.get(path) ?? [];
      locales.push(locale);
      localesByPath.set(path, locales);
    }
    for (const { locale, doc, path } of records) {
      entries.push({
        url: getLocalizedUrl(locale, path),
        lastModified: doc.updatedAt ? new Date(doc.updatedAt) : undefined,
        changeFrequency: collection === "articles" ? "monthly" : "weekly",
        priority: collection === "articles" ? 0.6 : 0.7,
        alternates: {
          languages: getLanguageAlternates(path, localesByPath.get(path) ?? []),
        },
      });
    }
  }

  return entries;
}
