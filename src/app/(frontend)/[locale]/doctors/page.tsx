import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SearchFilterBar } from "@/components/SearchFilterBar";
import { StateNotice } from "@/components/StateNotice";
import {
  extractPublishedRelations,
  getBranches,
  getDepartments,
  getDoctorsForSearch,
} from "@/lib/cms";
import { getDictionary, getDirection, isValidLocale } from "@/lib/i18n";
import { filterDoctors, getSearchParam, normalizeArabic } from "@/lib/search";
import { buildPageMetadata } from "@/lib/seo";
import type { Branch, Department } from "@/payload-types";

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
    pathname: "/doctors",
    title: dict.doctors.title,
    description: dict.doctors.description,
  });
}

export default async function DoctorsPage({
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
  const specialtyFilter = getSearchParam(resolvedSearchParams.specialty);
  const branchFilter = getSearchParam(resolvedSearchParams.branch);
  const translationUnavailable =
    getSearchParam(resolvedSearchParams.translation) === "unavailable";

  const dict = getDictionary(locale);
  const [doctorsRes, departmentsRes, branchesRes] = await Promise.all([
    getDoctorsForSearch(locale),
    getDepartments(locale),
    getBranches(locale),
  ]);

  const allDoctors = doctorsRes.data.items;

  const specialtyMap = new Map<string, string>();
  for (const doc of allDoctors) {
    const label = doc.specialty?.trim();
    if (!label) continue;
    const key = normalizeArabic(label);
    if (key && !specialtyMap.has(key)) {
      specialtyMap.set(key, label);
    }
  }
  const specialtyOptions = Array.from(specialtyMap.values())
    .sort((a, b) => a.localeCompare(b, locale))
    .map((spec) => ({ value: spec, label: spec }));

  const searchableDoctors = allDoctors.map((doc) => {
    const depts = extractPublishedRelations<Department>(
      doc.departments,
      "departments",
    );
    const branches = extractPublishedRelations<Branch>(
      doc.branches,
      "branches",
    );
    return {
      doc,
      depts,
      branches,
      id: doc.id,
      name: doc.name,
      title: doc.title,
      specialty: doc.specialty,
      scheduleSummary: doc.scheduleSummary,
      departmentSlugs: depts.map((d) => d.slug),
      departmentNames: depts.map((d) => d.name),
      branchSlugs: branches.map((b) => b.slug),
      branchNames: branches.map((b) => b.name),
      extraSearchFields: doctorsRes.data.bilingualFieldsById[doc.id] ?? [],
      specialtySearchValues:
        doctorsRes.data.specialtyValuesById?.[doc.id] ?? [],
    };
  });

  const departmentSlugs = new Set(
    searchableDoctors.flatMap((doc) => doc.departmentSlugs),
  );
  const branchSlugs = new Set(
    searchableDoctors.flatMap((doc) => doc.branchSlugs),
  );
  const departmentOptions = departmentsRes.data
    .filter((dept) => departmentSlugs.has(dept.slug))
    .map((dept) => ({ value: dept.slug, label: dept.name }));
  const branchOptions = branchesRes.data
    .filter((branch) => branchSlugs.has(branch.slug))
    .map((branch) => ({ value: branch.slug, label: branch.name }));

  const filteredDoctors = filterDoctors(searchableDoctors, {
    q: query,
    department: departmentFilter,
    specialty: specialtyFilter,
    branch: branchFilter,
  });

  const hasActiveFilters = Boolean(
    query || departmentFilter || specialtyFilter || branchFilter,
  );

  return (
    <>
      <Breadcrumbs
        dict={dict}
        items={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.nav.doctors },
        ]}
      />

      <h1>{dict.nav.doctors}</h1>

      {translationUnavailable ? (
        <StateNotice message={dict.states.translationUnavailableNotice} />
      ) : null}

      <SearchFilterBar
        heading={dict.doctors.searchSlotHeading}
        note={dict.doctors.searchSlotNote}
        action={`/${locale}/doctors`}
        resetHref={`/${locale}/doctors`}
        queryValue={query}
        queryLabel={dict.doctors.searchSlotLabel}
        queryPlaceholder={dict.doctors.searchSlotPlaceholder}
        submitLabel={dict.search.submitLabel}
        clearLabel={dict.search.clearFilters}
        hasActiveFilters={hasActiveFilters}
        resultsSummary={
          !doctorsRes.sourceUnavailable
            ? `${dict.search.resultsSummaryPrefix} ${filteredDoctors.length}`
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
          {
            name: "specialty",
            label: dict.search.specialtyFilterLabel,
            value: specialtyFilter,
            emptyOptionLabel: dict.search.allSpecialties,
            options: specialtyOptions,
          },
          {
            name: "branch",
            label: dict.search.branchFilterLabel,
            value: branchFilter,
            emptyOptionLabel: dict.search.allBranches,
            options: branchOptions,
          },
        ]}
      />

      {doctorsRes.sourceUnavailable ? (
        <StateNotice
          title={dict.states.sourceUnavailableTitle}
          message={dict.states.sourceUnavailableBody}
        />
      ) : allDoctors.length === 0 ? (
        <StateNotice message={dict.states.emptyList} />
      ) : filteredDoctors.length === 0 ? (
        <StateNotice
          title={dict.search.noResultsTitle}
          message={dict.search.noResultsBody}
          actionHref={`/${locale}/doctors`}
          actionLabel={dict.search.clearFilters}
        />
      ) : (
        <section>
          <ul>
            {filteredDoctors.map(({ doc, depts }) => {
              const lang =
                doc.contentLocale === locale ? undefined : doc.contentLocale;
              const dir = lang ? getDirection(lang) : undefined;
              const doctorPath = `/${locale}/doctors/${encodeURIComponent(doc.slug)}`;
              return (
                <li key={doc.id}>
                  <article>
                    <h2 lang={lang} dir={dir}>
                      <Link href={doctorPath}>{doc.name}</Link>
                    </h2>
                    <dl>
                      <dt>{dict.doctors.titleLabel}</dt>
                      <dd lang={lang} dir={dir}>
                        {doc.title}
                      </dd>
                      <dt>{dict.doctors.specialtyLabel}</dt>
                      <dd lang={lang} dir={dir}>
                        {doc.specialty}
                      </dd>
                      {depts.length > 0 ? (
                        <>
                          <dt>{dict.doctors.departmentsLabel}</dt>
                          <dd lang={lang} dir={dir}>
                            {depts.map((dept, index) => (
                              <span key={dept.id}>
                                {index > 0 ? "، " : ""}
                                <Link
                                  href={`/${locale}/departments/${encodeURIComponent(dept.slug)}`}
                                >
                                  {dept.name}
                                </Link>
                              </span>
                            ))}
                          </dd>
                        </>
                      ) : null}
                      {doc.scheduleSummary ? (
                        <>
                          <dt>{dict.doctors.scheduleLabel}</dt>
                          <dd lang={lang} dir={dir}>
                            {doc.scheduleSummary}
                          </dd>
                        </>
                      ) : null}
                    </dl>
                    <p>
                      <Link href={doctorPath}>{dict.doctors.viewProfile}</Link>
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
