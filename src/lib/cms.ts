import config from "@payload-config";
import {
  getPayload,
  type DataFromCollectionSlug,
  type Payload,
  type Where,
} from "payload";
import { cache } from "react";
import type {
  Branch,
  Department,
  HomePage,
  LegalPage,
  Navigation,
  Service,
  SiteSetting,
} from "../payload-types";
import { type Locale, LOCALES } from "./i18n";
import {
  hasPublicContent,
  type DetailCollection,
  type LocalizedPublicRecord,
  type PublicCollection,
} from "./public-content";

export interface CmsResult<T> {
  data: T;
  sourceUnavailable: boolean;
}

const FALLBACK_LOCALE: Locale = "ar";

export async function safeGetPayload(): Promise<Payload | null> {
  if (!process.env.DATABASE_URI || !process.env.PAYLOAD_SECRET) {
    return null;
  }

  try {
    return await getPayload({ config });
  } catch {
    return null;
  }
}

async function runCmsQuery<T>(
  fallback: T,
  queryFn: (payload: Payload) => Promise<T>,
): Promise<CmsResult<T>> {
  const payload = await safeGetPayload();
  if (!payload) {
    return { data: fallback, sourceUnavailable: true };
  }

  try {
    const data = await queryFn(payload);
    return { data, sourceUnavailable: false };
  } catch {
    return { data: fallback, sourceUnavailable: true };
  }
}

type PublicRecord<T extends PublicCollection> = DataFromCollectionSlug<T> &
  LocalizedPublicRecord;

interface PublicQueryOptions {
  depth?: number;
  conditions?: Where[];
}

const publicCollectionSort = {
  departments: "displayOrder",
  doctors: "-isFeatured",
  services: "id",
  branches: "-isPrimary",
  articles: "-publishedAt",
  faqs: "displayOrder",
} satisfies Record<PublicCollection, string>;

async function findNativePublicRecords<T extends PublicCollection>(
  payload: Payload,
  collection: T,
  locale: Locale,
  { depth = 1, conditions = [] }: PublicQueryOptions = {},
): Promise<PublicRecord<T>[]> {
  const sort = publicCollectionSort[collection];
  const result = await payload.find({
    collection,
    locale,
    fallbackLocale: false,
    draft: false,
    overrideAccess: false,
    depth,
    where: { and: [{ _status: { equals: "published" } }, ...conditions] },
    sort: sort === "id" ? sort : [sort, "id"],
    pagination: false,
  });
  return result.docs
    .filter((doc) => hasPublicContent(collection, doc))
    .map((doc) => ({ ...doc, contentLocale: locale }));
}

function mergeArabicFallback<T extends { id: number }>(
  primary: T[],
  arabic: T[],
  sort: string,
): T[] {
  const records = new Map(
    [...arabic, ...primary].map((item) => [item.id, item]),
  );
  const descending = sort.startsWith("-");
  const field = descending ? sort.slice(1) : sort;
  return [...records.values()].sort((left, right) => {
    const a: unknown = Reflect.get(left, field);
    const b: unknown = Reflect.get(right, field);
    if (a === b) return left.id - right.id;
    if (a == null) return 1;
    if (b == null) return -1;
    const order =
      typeof a === "string" && typeof b === "string"
        ? a.localeCompare(b)
        : Number(a) - Number(b);
    return order * (descending ? -1 : 1);
  });
}

async function getPublicRecords<T extends PublicCollection>(
  collection: T,
  locale: Locale,
  options?: PublicQueryOptions & { limit?: number },
): Promise<CmsResult<PublicRecord<T>[]>> {
  return runCmsQuery<PublicRecord<T>[]>([], async (payload) => {
    const [primary, arabic] = await Promise.all([
      findNativePublicRecords(payload, collection, locale, options),
      locale === "en"
        ? findNativePublicRecords(payload, collection, "ar", options)
        : [],
    ]);
    const records =
      locale === "en"
        ? mergeArabicFallback(primary, arabic, publicCollectionSort[collection])
        : primary;
    return records.slice(0, options?.limit);
  });
}

type PublicDetail<T extends DetailCollection> =
  CmsResult<PublicRecord<T> | null> & {
    nativeLocales: Locale[];
  };

async function getPublicDetail<T extends DetailCollection>(
  collection: T,
  locale: Locale,
  slug: string,
): Promise<PublicDetail<T>> {
  const result = await runCmsQuery(
    { data: null as PublicRecord<T> | null, nativeLocales: [] as Locale[] },
    async (payload) => {
      const [ar, en] = await Promise.all(
        LOCALES.map((language) =>
          findNativePublicRecords(payload, collection, language, {
            conditions: [{ slug: { equals: slug } }],
          }),
        ),
      );
      const variants = { ar: ar[0], en: en[0] };
      return {
        data: variants[locale] ?? variants.ar ?? null,
        nativeLocales: LOCALES.filter((language) => variants[language]),
      };
    },
  );
  return { ...result.data, sourceUnavailable: result.sourceUnavailable };
}

export async function hasPublishedDetail(
  collection: DetailCollection,
  locale: Locale,
  slug: string,
): Promise<CmsResult<boolean>> {
  return runCmsQuery(false, async (payload) => {
    const options = { depth: 0, conditions: [{ slug: { equals: slug } }] };
    const native = await findNativePublicRecords(
      payload,
      collection,
      locale,
      options,
    );
    if (native.length > 0 || locale === "ar") return native.length > 0;
    const fallback = await findNativePublicRecords(
      payload,
      collection,
      "ar",
      options,
    );
    return fallback.length > 0;
  });
}

export function getNativePublicDetails<T extends DetailCollection>(
  collection: T,
  locale: Locale,
): Promise<CmsResult<PublicRecord<T>[]>> {
  return runCmsQuery<PublicRecord<T>[]>([], (payload) =>
    findNativePublicRecords(payload, collection, locale, { depth: 0 }),
  );
}
export function extractPublishedRelation<
  T extends { id: number; _status?: ("draft" | "published") | null },
>(
  value: number | T | null | undefined,
  collection?: PublicCollection,
): T | null {
  if (!value || typeof value === "number") {
    return null;
  }
  if (value._status && value._status !== "published") {
    return null;
  }
  if (collection && !hasPublicContent(collection, value)) return null;
  return value;
}

export function extractPublishedRelations<
  T extends { id: number; _status?: ("draft" | "published") | null },
>(
  values: (number | T)[] | null | undefined,
  collection?: PublicCollection,
): T[] {
  if (!Array.isArray(values)) {
    return [];
  }
  const result: T[] = [];
  for (const item of values) {
    const resolved = extractPublishedRelation(item, collection);
    if (resolved) {
      result.push(resolved);
    }
  }
  return result;
}

export async function getSiteSettings(
  locale: Locale,
  fallbackLocale: Locale | false = FALLBACK_LOCALE,
): Promise<CmsResult<SiteSetting | null>> {
  return runCmsQuery<SiteSetting | null>(null, (payload) =>
    payload.findGlobal({
      slug: "site-settings",
      locale,
      fallbackLocale,
      overrideAccess: false,
      depth: 1,
    }),
  );
}

export async function getNavigation(
  locale: Locale,
): Promise<CmsResult<Navigation | null>> {
  return runCmsQuery<Navigation | null>(null, (payload) =>
    payload.findGlobal({
      slug: "navigation",
      locale,
      fallbackLocale: FALLBACK_LOCALE,
      overrideAccess: false,
      depth: 1,
    }),
  );
}

export async function getHomePage(
  locale: Locale,
): Promise<CmsResult<HomePage | null>> {
  return runCmsQuery<HomePage | null>(null, (payload) =>
    payload.findGlobal({
      slug: "home-page",
      locale,
      fallbackLocale: FALLBACK_LOCALE,
      overrideAccess: false,
      depth: 1,
    }),
  );
}

export async function getLegalPages(
  locale: Locale,
): Promise<CmsResult<LegalPage | null>> {
  return runCmsQuery<LegalPage | null>(null, (payload) =>
    payload.findGlobal({
      slug: "legal-pages",
      locale,
      fallbackLocale: FALLBACK_LOCALE,
      overrideAccess: false,
      depth: 1,
    }),
  );
}

export function getDepartments(
  locale: Locale,
  options?: { featuredOnly?: boolean; limit?: number },
) {
  return getPublicRecords("departments", locale, {
    conditions: options?.featuredOnly ? [{ isFeatured: { equals: true } }] : [],
    limit: options?.limit,
  });
}

export const getDepartmentBySlug = cache((locale: Locale, slug: string) =>
  getPublicDetail("departments", locale, slug),
);

export function getDoctors(
  locale: Locale,
  options?: { featuredOnly?: boolean; departmentId?: number; limit?: number },
) {
  const conditions: Where[] = [];
  if (options?.featuredOnly) {
    conditions.push({ isFeatured: { equals: true } });
  }
  if (typeof options?.departmentId === "number") {
    conditions.push({ departments: { equals: options.departmentId } });
  }
  return getPublicRecords("doctors", locale, {
    conditions,
    limit: options?.limit,
  });
}

export const getDoctorBySlug = cache((locale: Locale, slug: string) =>
  getPublicDetail("doctors", locale, slug),
);

export function getServices(
  locale: Locale,
  options?: { featuredOnly?: boolean; departmentId?: number; limit?: number },
) {
  const conditions: Where[] = [];
  if (options?.featuredOnly) {
    conditions.push({ isFeatured: { equals: true } });
  }
  if (typeof options?.departmentId === "number") {
    conditions.push({ department: { equals: options.departmentId } });
  }
  return getPublicRecords("services", locale, {
    conditions,
    limit: options?.limit,
  });
}

export async function getServiceBySlug(
  locale: Locale,
  slug: string,
): Promise<CmsResult<Service | null>> {
  const result = await getPublicRecords("services", locale, {
    conditions: [{ slug: { equals: slug } }],
    limit: 1,
  });
  return {
    data: result.data[0] ?? null,
    sourceUnavailable: result.sourceUnavailable,
  };
}

export function getBranches(locale: Locale) {
  return getPublicRecords("branches", locale);
}

export async function getBranchBySlug(
  locale: Locale,
  slug: string,
): Promise<CmsResult<Branch | null>> {
  const result = await getPublicRecords("branches", locale, {
    conditions: [{ slug: { equals: slug } }],
    limit: 1,
  });
  return {
    data: result.data[0] ?? null,
    sourceUnavailable: result.sourceUnavailable,
  };
}

export function getArticles(locale: Locale, options?: { limit?: number }) {
  return getPublicRecords("articles", locale, options);
}

export const getArticleBySlug = cache((locale: Locale, slug: string) =>
  getPublicDetail("articles", locale, slug),
);

export function getFaqs(locale: Locale) {
  return getPublicRecords("faqs", locale);
}

interface BilingualSearchDataset<T> {
  items: T[];
  bilingualFieldsById: Record<number, string[]>;
  specialtyValuesById: Record<number, string[]>;
}

async function getPublicSearchDataset<T extends PublicCollection>(
  collection: T,
  locale: Locale,
  fields: (doc: PublicRecord<T>) => string[],
  specialty?: (doc: PublicRecord<T>) => string,
): Promise<CmsResult<BilingualSearchDataset<PublicRecord<T>>>> {
  return runCmsQuery<BilingualSearchDataset<PublicRecord<T>>>(
    { items: [], bilingualFieldsById: {}, specialtyValuesById: {} },
    async (payload) => {
      const [ar, en] = await Promise.all(
        LOCALES.map((language) =>
          findNativePublicRecords(payload, collection, language),
        ),
      );
      const items =
        locale === "ar"
          ? ar
          : mergeArabicFallback(en, ar, publicCollectionSort[collection]);
      const bilingualFieldsById: Record<number, string[]> = {};
      const specialtyValuesById: Record<number, string[]> = {};
      for (const doc of [...ar, ...en]) {
        (bilingualFieldsById[doc.id] ??= []).push(...fields(doc));
        if (specialty)
          (specialtyValuesById[doc.id] ??= []).push(specialty(doc));
      }
      return { items, bilingualFieldsById, specialtyValuesById };
    },
  );
}

export function getDepartmentsForSearch(locale: Locale) {
  return getPublicSearchDataset("departments", locale, (doc) => [
    doc.name,
    doc.shortDescription,
  ]);
}

export function getDoctorsForSearch(locale: Locale) {
  return getPublicSearchDataset(
    "doctors",
    locale,
    (doc) => [
      doc.name,
      doc.title,
      doc.specialty,
      ...(doc.scheduleSummary ? [doc.scheduleSummary] : []),
      ...extractPublishedRelations<Department>(
        doc.departments,
        "departments",
      ).map((dept) => dept.name),
      ...extractPublishedRelations<Branch>(doc.branches, "branches").map(
        (branch) => branch.name,
      ),
    ],
    (doc) => doc.specialty,
  );
}

export function getServicesForSearch(locale: Locale) {
  return getPublicSearchDataset("services", locale, (doc) => {
    const department = extractPublishedRelation<Department>(
      doc.department,
      "departments",
    );
    return [
      doc.name,
      doc.shortDescription,
      ...(department ? [department.name] : []),
    ];
  });
}

export function getArticlesForSearch(locale: Locale) {
  return getPublicSearchDataset("articles", locale, (doc) => [
    doc.title,
    doc.excerpt,
  ]);
}
