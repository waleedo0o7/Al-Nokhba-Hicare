import { ValidationError, type Payload, type PayloadRequest } from "payload";
import type { BookingValidationErrors } from "./booking";
import { getDictionary, type Locale } from "./i18n";
import { hasPublicContent } from "./public-content";

type BookingCollection = "departments" | "doctors" | "branches";

const relationshipPaths: Record<string, string> = {
  departmentId: "department",
  doctorId: "doctor",
  branchId: "branch",
};

export class BookingRequestValidationError extends ValidationError {
  constructor(readonly formErrors: BookingValidationErrors) {
    super({
      collection: "booking-requests",
      errors: Object.entries(formErrors).map(([field, message]) => ({
        path: relationshipPaths[field] ?? field,
        message,
      })),
    });
  }
}

async function findBookingOption<Collection extends BookingCollection>(
  payload: Payload,
  collection: Collection,
  id: number | undefined,
  locale: Locale,
  req?: PayloadRequest,
) {
  if (id === undefined) {
    return undefined;
  }

  async function findNativeOption(contentLocale: Locale) {
    const result = await payload.find({
      collection,
      depth: 0,
      fallbackLocale: false,
      limit: 1,
      locale: contentLocale,
      overrideAccess: false,
      pagination: false,
      req,
      where: { id: { equals: id }, _status: { equals: "published" } },
    });
    return result.docs.find((doc) => hasPublicContent(collection, doc));
  }

  const native = await findNativeOption(locale);
  return native ?? (locale === "en" ? await findNativeOption("ar") : undefined);
}

export async function checkBookingSelections(
  payload: Payload,
  selections: { department?: number; doctor?: number; branch?: number },
  locale: Locale,
  req?: PayloadRequest,
) {
  const validation = getDictionary(locale).booking.validation;
  const [department, doctor, branch] = await Promise.all([
    findBookingOption(payload, "departments", selections.department, locale, req),
    findBookingOption(payload, "doctors", selections.doctor, locale, req),
    findBookingOption(payload, "branches", selections.branch, locale, req),
  ]);

  const errors: BookingValidationErrors = {};
  if (selections.department !== undefined && !department) {
    errors.departmentId = validation.departmentIneligible;
  }
  if (selections.branch !== undefined && !branch) {
    errors.branchId = validation.branchIneligible;
  }
  if (selections.doctor !== undefined) {
    const linkedDepartmentIds = doctor?.departments.map((value) =>
      typeof value === "number" ? value : value.id,
    ) ?? [];

    let hasMatchingDepartment = department !== undefined && linkedDepartmentIds.includes(department.id);
    if (doctor && selections.department === undefined) {
      const linkedDepartments = await Promise.all(linkedDepartmentIds.map((id) =>
        findBookingOption(payload, "departments", id, locale, req),
      ));
      hasMatchingDepartment = linkedDepartments.some(Boolean);
    }

    if (!doctor || doctor.acceptingBookingRequests === false || !hasMatchingDepartment) {
      errors.doctorId = validation.doctorIneligible;
    }
  }

  if (doctor && branch && !errors.branchId) {
    const linkedBranchIds = (doctor.branches ?? []).map((value) =>
      typeof value === "number" ? value : value.id,
    );
    if (linkedBranchIds.length > 0) {
      const publishedBranches = (
        await Promise.all(
          linkedBranchIds.map((id) =>
            id === branch.id ? branch : findBookingOption(payload, "branches", id, locale, req),
          ),
        )
      ).filter(Boolean);
      if (publishedBranches.length > 0 && !publishedBranches.some((item) => item?.id === branch.id)) {
        errors.branchId = validation.branchIneligible;
      }
    }
  }

  return { department, doctor, errors };
}
