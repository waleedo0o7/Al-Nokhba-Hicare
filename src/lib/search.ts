export function getSearchParam(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

export function normalizeArabic(text: string): string {
  if (!text) {
    return "";
  }

  return text
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
    .replace(/\u0640/g, "")
    .replace(/[\u0622\u0623\u0625]/g, "\u0627")
    .replace(/\u0629/g, "\u0647")
    .replace(/\u0649/g, "\u064A")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

export function matchesSearchQuery(
  query: string,
  fields: Array<string | null | undefined>,
): boolean {
  const normalizedQuery = normalizeArabic(query);
  if (!normalizedQuery) {
    return true;
  }

  const tokens = normalizedQuery.split(" ").filter(Boolean);
  if (tokens.length === 0) {
    return true;
  }

  const normalizedFields = fields
    .filter(
      (value): value is string =>
        typeof value === "string" && value.trim().length > 0,
    )
    .map((value) => normalizeArabic(value))
    .filter(Boolean);

  if (normalizedFields.length === 0) {
    return false;
  }

  return tokens.every((token) =>
    normalizedFields.some((field) => field.includes(token)),
  );
}

export interface SearchableDoctorItem {
  id: number;
  name: string;
  title: string;
  specialty: string;
  scheduleSummary?: string | null;
  departmentSlugs: string[];
  departmentNames: string[];
  branchSlugs: string[];
  branchNames: string[];
  extraSearchFields?: Array<string | null | undefined>;
  specialtySearchValues?: Array<string | null | undefined>;
}

export interface DoctorFilterParams {
  q?: string;
  department?: string;
  specialty?: string;
  branch?: string;
}

export function filterDoctors<T extends SearchableDoctorItem>(
  doctors: T[],
  filters: DoctorFilterParams,
): T[] {
  const q = filters.q?.trim() ?? "";
  const departmentSlug = filters.department?.trim() ?? "";
  const specialty = filters.specialty?.trim() ?? "";
  const branchSlug = filters.branch?.trim() ?? "";

  const normalizedTargetSpecialty = normalizeArabic(specialty);

  return doctors.filter((doc) => {
    if (departmentSlug && !doc.departmentSlugs.includes(departmentSlug)) {
      return false;
    }

    if (branchSlug && !doc.branchSlugs.includes(branchSlug)) {
      return false;
    }

    if (normalizedTargetSpecialty) {
      const specialtyCandidates = [
        doc.specialty,
        ...(doc.specialtySearchValues ?? []),
      ]
        .filter(
          (val): val is string =>
            typeof val === "string" && val.trim().length > 0,
        )
        .map((val) => normalizeArabic(val));

      if (!specialtyCandidates.includes(normalizedTargetSpecialty)) {
        return false;
      }
    }

    if (q) {
      const fields: Array<string | null | undefined> = [
        doc.name,
        doc.title,
        doc.specialty,
        doc.scheduleSummary,
        ...doc.departmentNames,
        ...doc.branchNames,
        ...(doc.extraSearchFields ?? []),
      ];

      if (!matchesSearchQuery(q, fields)) {
        return false;
      }
    }

    return true;
  });
}

export interface SearchableDepartmentItem {
  id: number;
  name: string;
  shortDescription: string;
  extraSearchFields?: Array<string | null | undefined>;
}

export function filterDepartments<T extends SearchableDepartmentItem>(
  departments: T[],
  filters: { q?: string },
): T[] {
  const q = filters.q?.trim() ?? "";
  if (!q) {
    return departments;
  }

  return departments.filter((dept) =>
    matchesSearchQuery(q, [
      dept.name,
      dept.shortDescription,
      ...(dept.extraSearchFields ?? []),
    ]),
  );
}

export interface SearchableServiceItem {
  id: number;
  name: string;
  shortDescription: string;
  departmentSlug?: string | null;
  departmentName?: string | null;
  extraSearchFields?: Array<string | null | undefined>;
}

export function filterServices<T extends SearchableServiceItem>(
  services: T[],
  filters: { q?: string; department?: string },
): T[] {
  const q = filters.q?.trim() ?? "";
  const departmentSlug = filters.department?.trim() ?? "";

  return services.filter((svc) => {
    if (departmentSlug && svc.departmentSlug !== departmentSlug) {
      return false;
    }

    if (q) {
      return matchesSearchQuery(q, [
        svc.name,
        svc.shortDescription,
        svc.departmentName,
        ...(svc.extraSearchFields ?? []),
      ]);
    }

    return true;
  });
}
