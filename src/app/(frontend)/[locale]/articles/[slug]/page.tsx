import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RichText, type RichTextData } from "@/components/RichText";
import { StateNotice } from "@/components/StateNotice";
import { extractPublishedRelation, getArticleBySlug } from "@/lib/cms";
import {
  getDictionary,
  getDirection,
  isValidLocale,
  type Locale,
} from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";
import type { Department, Doctor } from "@/payload-types";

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
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) {
    return {};
  }
  const dict = getDictionary(locale);
  const articleRes = await getArticleBySlug(locale, slug);
  const article = articleRes.data;

  return buildPageMetadata({
    locale,
    pathname: "/articles/" + encodeURIComponent(slug),
    title:
      article?.seo?.title ||
      (article
        ? `${article.title} | ${dict.nav.articles}`
        : dict.articles.title),
    description:
      article?.seo?.description ||
      article?.excerpt ||
      dict.articles.description,
    canonicalUrl: article?.seo?.canonicalUrl,
    noIndex:
      !articleRes.nativeLocales.includes(locale) || article?.seo?.noIndex,
    canonicalLocale: article?.contentLocale,
    alternateLocales: articleRes.nativeLocales,
  });
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const articleRes = await getArticleBySlug(locale, slug);

  if (articleRes.sourceUnavailable) {
    return (
      <>
        <Breadcrumbs
          dict={dict}
          items={[
            { label: dict.breadcrumbs.home, href: `/${locale}` },
            { label: dict.nav.articles, href: `/${locale}/articles` },
            { label: slug },
          ]}
        />
        <StateNotice
          title={dict.states.sourceUnavailableTitle}
          message={dict.states.sourceUnavailableBody}
        />
      </>
    );
  }

  const article = articleRes.data;
  if (!article) {
    notFound();
  }

  const contentLanguage =
    article.contentLocale === locale ? undefined : article.contentLocale;
  const contentDirection = contentLanguage
    ? getDirection(contentLanguage)
    : undefined;

  const formattedDate = formatDate(article.publishedAt, locale);
  const authorDoctor = extractPublishedRelation<Doctor>(
    article.authorDoctor,
    "doctors",
  );
  const relatedDepartment = extractPublishedRelation<Department>(
    article.relatedDepartment,
    "departments",
  );

  return (
    <>
      <Breadcrumbs
        dict={dict}
        items={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.nav.articles, href: `/${locale}/articles` },
          {
            label: (
              <span lang={contentLanguage} dir={contentDirection}>
                {article.title}
              </span>
            ),
          },
        ]}
      />

      {contentLanguage ? (
        <StateNotice message={dict.states.arabicFallbackNotice} />
      ) : null}

      <article>
        <h1 lang={contentLanguage} dir={contentDirection}>
          {article.title}
        </h1>

        <dl>
          {formattedDate ? (
            <>
              <dt>{dict.articles.publishedAtLabel}</dt>
              <dd>
                <time dateTime={article.publishedAt ?? undefined}>
                  {formattedDate}
                </time>
              </dd>
            </>
          ) : null}

          {article.category ? (
            <>
              <dt>{dict.articles.categoryLabel}</dt>
              <dd>{dict.articles.categories[article.category]}</dd>
            </>
          ) : null}

          {authorDoctor ? (
            <>
              <dt>{dict.articles.authorLabel}</dt>
              <dd>
                <Link href={`/${locale}/doctors/${authorDoctor.slug}`}>
                  <span lang={contentLanguage} dir={contentDirection}>
                    {authorDoctor.name}
                  </span>
                </Link>
              </dd>
            </>
          ) : null}

          {relatedDepartment ? (
            <>
              <dt>{dict.articles.departmentLabel}</dt>
              <dd>
                <Link href={`/${locale}/departments/${relatedDepartment.slug}`}>
                  <span lang={contentLanguage} dir={contentDirection}>
                    {relatedDepartment.name}
                  </span>
                </Link>
              </dd>
            </>
          ) : null}
        </dl>

        <p lang={contentLanguage} dir={contentDirection}>
          {article.excerpt}
        </p>
        <div lang={contentLanguage} dir={contentDirection}>
          <RichText data={article.content as RichTextData} />
        </div>
      </article>
    </>
  );
}
