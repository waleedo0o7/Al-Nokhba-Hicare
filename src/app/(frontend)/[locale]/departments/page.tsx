import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SearchFilterBar } from "@/components/SearchFilterBar";
import { StateNotice } from "@/components/StateNotice";
import { getDepartmentsForSearch } from "@/lib/cms";
import { getDictionary, getDirection, isValidLocale } from "@/lib/i18n";
import { filterDepartments, getSearchParam } from "@/lib/search";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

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
    pathname: "/departments",
    title: dict.departments.title,
    description: dict.departments.description,
  });
}

export default async function DepartmentsPage({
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

  const resolvedSearchParams = await searchParams;
  const query = getSearchParam(resolvedSearchParams.q);
  const translationUnavailable =
    getSearchParam(resolvedSearchParams.translation) === "unavailable";
  const dict = getDictionary(locale);
  const deptRes = await getDepartmentsForSearch(locale);

  const allDepartments = deptRes.data.items;
  const filteredDepartments = filterDepartments(
    allDepartments.map((dept) => ({
      ...dept,
      extraSearchFields: deptRes.data.bilingualFieldsById[dept.id] ?? [],
    })),
    { q: query },
  );

  const hasActiveFilters = Boolean(query);

  return (
    <>
      <Breadcrumbs
        dict={dict}
        items={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.nav.departments },
        ]}
      />

      <h1>{dict.nav.departments}</h1>

      {translationUnavailable ? (
        <StateNotice message={dict.states.translationUnavailableNotice} />
      ) : null}

      <SearchFilterBar
        heading={dict.search.heading}
        action={`/${locale}/departments`}
        resetHref={`/${locale}/departments`}
        queryValue={query}
        queryLabel={dict.search.queryLabel}
        queryPlaceholder={dict.search.departmentsPlaceholder}
        submitLabel={dict.search.submitLabel}
        clearLabel={dict.search.clearFilters}
        hasActiveFilters={hasActiveFilters}
        resultsSummary={
          !deptRes.sourceUnavailable
            ? `${dict.search.resultsSummaryPrefix} ${filteredDepartments.length}`
            : undefined
        }
      />

      {deptRes.sourceUnavailable ? (
        <StateNotice
          title={dict.states.sourceUnavailableTitle}
          message={dict.states.sourceUnavailableBody}
        />
      ) : allDepartments.length === 0 ? (
        <StateNotice message={dict.states.emptyList} />
      ) : filteredDepartments.length === 0 ? (
        <StateNotice
          title={dict.search.noResultsTitle}
          message={dict.search.noResultsBody}
          actionHref={`/${locale}/departments`}
          actionLabel={dict.search.clearFilters}
        />
      ) : (
        <section>
          <ul>
            {filteredDepartments.map((dept) => {
              const lang =
                dept.contentLocale === locale ? undefined : dept.contentLocale;
              const dir = lang ? getDirection(lang) : undefined;
              const departmentPath = `/${locale}/departments/${encodeURIComponent(dept.slug)}`;
              return (
                <li key={dept.id}>
                  <article>
                    <h2 lang={lang} dir={dir}>
                      <Link href={departmentPath}>{dept.name}</Link>
                    </h2>
                    <p lang={lang} dir={dir}>
                      {dept.shortDescription}
                    </p>
                    <p>
                      <Link href={departmentPath}>
                        {dict.departments.viewDetails}
                      </Link>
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
