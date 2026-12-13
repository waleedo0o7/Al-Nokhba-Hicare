import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SearchFilterBar } from "@/components/SearchFilterBar";
import { StateNotice } from "@/components/StateNotice";
import { getArticlesForSearch } from "@/lib/cms";
import {
  getDictionary,
  getDirection,
  isValidLocale,
  type Locale,
} from "@/lib/i18n";
import { getSearchParam, matchesSearchQuery } from "@/lib/search";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

function formatDate(dateString: string | null | undefined, locale: Locale) {
  if (!dateString) return null;
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(parsed);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    return {};
  }
  const dict = getDictionary(locale);

  return buildPageMetadata({
    locale,
    pathname: "/articles",
    title: dict.articles.title,
    description: dict.articles.description,
  });
}

export default async function ArticlesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const queryParams = await searchParams;
  const query = getSearchParam(queryParams.q);
  const translationUnavailable =
    getSearchParam(queryParams.translation) === "unavailable";
  const articlesRes = await getArticlesForSearch(locale);
  const { items, bilingualFieldsById } = articlesRes.data;
  const articles = items.filter((article) =>
    matchesSearchQuery(query, bilingualFieldsById[article.id] ?? []),
  );
  const articlesPath = `/${locale}/articles`;

  return (
    <>
      <Breadcrumbs
        dict={dict}
        items={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.nav.articles },
        ]}
      />

      <h1>{dict.nav.articles}</h1>

      {translationUnavailable ? (
        <StateNotice message={dict.states.translationUnavailableNotice} />
      ) : null}

      <SearchFilterBar
        heading={dict.search.heading}
        action={articlesPath}
        resetHref={articlesPath}
        queryValue={query}
        queryLabel={dict.search.queryLabel}
        queryPlaceholder={dict.search.articlesPlaceholder}
        submitLabel={dict.search.submitLabel}
        clearLabel={dict.search.clearFilters}
        hasActiveFilters={Boolean(query)}
        resultsSummary={
          !articlesRes.sourceUnavailable
            ? `${dict.search.resultsSummaryPrefix} ${articles.length}`
            : undefined
        }
      />

      {articlesRes.sourceUnavailable ? (
        <StateNotice
          title={dict.states.sourceUnavailableTitle}
          message={dict.states.sourceUnavailableBody}
        />
      ) : items.length === 0 ? (
        <StateNotice message={dict.states.emptyList} />
      ) : articles.length === 0 ? (
        <StateNotice
          title={dict.search.noResultsTitle}
          message={dict.search.noResultsBody}
          actionHref={articlesPath}
          actionLabel={dict.search.clearFilters}
        />
      ) : (
        <section>
          <ul>
            {articles.map((article) => {
              const formattedDate = formatDate(article.publishedAt, locale);
              const contentLanguage =
                article.contentLocale === locale
                  ? undefined
                  : article.contentLocale;
              const contentDirection = contentLanguage
                ? getDirection(contentLanguage)
                : undefined;
              const articlePath = `${articlesPath}/${encodeURIComponent(article.slug)}`;
              return (
                <li key={article.id}>
                  <article>
                    <h2 lang={contentLanguage} dir={contentDirection}>
                      <Link href={articlePath}>{article.title}</Link>
                    </h2>
                    {formattedDate || article.category ? (
                      <p>
                        {formattedDate ? (
                          <time dateTime={article.publishedAt ?? undefined}>
                            {formattedDate}
                          </time>
                        ) : null}
                        {formattedDate && article.category ? " — " : null}
                        {article.category
                          ? dict.articles.categories[article.category]
                          : null}
                      </p>
                    ) : null}
                    <p lang={contentLanguage} dir={contentDirection}>
                      {article.excerpt}
                    </p>
                    <p>
                      <Link href={articlePath}>{dict.articles.readMore}</Link>
                    </p>
                  </article>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}
