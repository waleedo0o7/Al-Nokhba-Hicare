import type { Locale } from "./i18n";

const requiredLocalizedFields = {
  departments: ["name", "shortDescription"],
  doctors: ["name", "title", "specialty"],
  services: ["name", "shortDescription"],
  branches: ["name", "address"],
  articles: ["title", "excerpt"],
  faqs: ["question", "answer"],
} as const;

export type PublicCollection = keyof typeof requiredLocalizedFields;
export type DetailCollection = "departments" | "doctors" | "articles";

function isNonemptyText(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function hasTextNode(value: unknown): boolean {
  if (typeof value !== "object" || value === null) return false;
  if ("text" in value && isNonemptyText(value.text)) return true;
  return (
    "children" in value &&
    Array.isArray(value.children) &&
    value.children.some(hasTextNode)
  );
}

function hasRichText(value: unknown): boolean {
  if (typeof value !== "object" || value === null || !("root" in value))
    return false;
  return hasTextNode(value.root);
}

export function hasPublicContent(
  collection: PublicCollection,
  doc: object,
): boolean {
  const fields = doc as Record<string, unknown>;
  const required = requiredLocalizedFields[collection];
  if (!required.every((key) => isNonemptyText(fields[key]))) return false;
  if (collection !== "faqs" && !isNonemptyText(fields.slug)) return false;

  if (collection === "articles") return hasRichText(fields.content);
  if (collection === "doctors") {
    return Array.isArray(fields.departments) && fields.departments.length > 0;
  }
  return true;
}

export interface LocalizedPublicRecord {
  contentLocale: Locale;
}
