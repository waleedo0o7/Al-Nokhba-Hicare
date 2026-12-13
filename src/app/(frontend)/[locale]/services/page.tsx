import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SearchFilterBar } from "@/components/SearchFilterBar";
import { StateNotice } from "@/components/StateNotice";
import {
  extractPublishedRelation,
  getDepartments,
  getServicesForSearch,
} from "@/lib/cms";
import { getDictionary, getDirection, isValidLocale } from "@/lib/i18n";
import { filterServices, getSearchParam } from "@/lib/search";
import { buildPageMetadata } from "@/lib/seo";
import type { Department } from "@/payload-types";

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
    pathname: "/services",
    title: dict.services.title,
    description: dict.services.description,
  });
}

export default async function ServicesPage({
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
  const departmentFilter = getSearchParam(resolvedSearchParams.department);

  const dict = getDictionary(locale);
  const [servicesRes, departmentsRes] = await Promise.all([
    getServicesForSearch(locale),
    getDepartments(locale),
  ]);

  const allServices = servicesRes.data.items;
  const searchableServices = allServices.map((service) => {
    const dept = extractPublishedRelation<Department>(
      service.department,
      "departments",
    );
    return {
      service,
      dept,
      id: service.id,
      name: service.name,
      shortDescription: service.shortDescription,
      departmentSlug: dept?.slug ?? null,
      departmentName: dept?.name ?? null,
      extraSearchFields: servicesRes.data.bilingualFieldsById[service.id] ?? [],
    };
  });

  const departmentSlugs = new Set(
    searchableServices.map((service) => service.departmentSlug),
  );
  const departmentOptions = departmentsRes.data
    .filter((dept) => departmentSlugs.has(dept.slug))
    .map((dept) => ({ value: dept.slug, label: dept.name }));

  const filteredServices = filterServices(searchableServices, {
    q: query,
    department: departmentFilter,
  });

  const hasActiveFilters = Boolean(query || departmentFilter);

  return (
    <>
      <Breadcrumbs
        dict={dict}
        items={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.nav.services },
        ]}
      />

      <h1>{dict.nav.services}</h1>

      <SearchFilterBar
        heading={dict.search.heading}
        action={`/${locale}/services`}
        resetHref={`/${locale}/services`}
        queryValue={query}
        queryLabel={dict.search.queryLabel}
        queryPlaceholder={dict.search.servicesPlaceholder}
        submitLabel={dict.search.submitLabel}
        clearLabel={dict.search.clearFilters}
        hasActiveFilters={hasActiveFilters}
        resultsSummary={
          !servicesRes.sourceUnavailable
            ? `${dict.search.resultsSummaryPrefix} ${filteredServices.length}`
            : undefined
        }
        filters={[
          {
            name: "department",
            label: dict.search.departmentFilterLabel,
            value: departmentFilter,
            emptyOptionLabel: dict.search.allDepartments,
            options: departmentOptions,
          },
        ]}
      />

      {servicesRes.sourceUnavailable ? (
        <StateNotice
          title={dict.states.sourceUnavailableTitle}
          message={dict.states.sourceUnavailableBody}
        />
      ) : allServices.length === 0 ? (
        <StateNotice message={dict.states.emptyList} />
      ) : filteredServices.length === 0 ? (
        <StateNotice
          title={dict.search.noResultsTitle}
          message={dict.search.noResultsBody}
          actionHref={`/${locale}/services`}
          actionLabel={dict.search.clearFilters}
        />
      ) : (
        <section>
          <ul>
            {filteredServices.map(({ service, dept }) => {
              const lang =
                service.contentLocale === locale
                  ? undefined
                  : service.contentLocale;
              const dir = lang ? getDirection(lang) : undefined;
              return (
                <li key={service.id}>
                  <article>
                    <h2 lang={lang} dir={dir}>
                      {service.name}
                    </h2>
                    <p lang={lang} dir={dir}>
                      {service.shortDescription}
                    </p>
                    {dept ? (
                      <p>
                        {dict.services.departmentLabel}:{" "}
                        <Link
                          href={`/${locale}/departments/${encodeURIComponent(dept.slug)}`}
                          lang={lang}
                          dir={dir}
                        >
                          {dept.name}
                        </Link>
                      </p>
                    ) : null}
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
