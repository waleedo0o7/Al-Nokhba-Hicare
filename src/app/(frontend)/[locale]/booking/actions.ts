"use server";

import { refresh } from "next/cache";
import {
  buildWhatsAppAppointmentUrl,
  parseBookingSelectionId,
  type BookingValidationErrors,
  validateBookingRequestInput,
  type WhatsAppUrlResult,
} from "@/lib/booking";
import { BookingRequestValidationError, checkBookingSelections } from "@/lib/booking-data";
import { getSiteSettings, safeGetPayload } from "@/lib/cms";
import { getDictionary, isValidLocale, type Locale } from "@/lib/i18n";

export interface BookingFormState {
  status: "idle" | "validation_error" | "success" | "source_unavailable";
  errors: BookingValidationErrors;
  message: string;
}

function getStringField(formData: FormData, key: string): string {
  const raw = formData.get(key);
  return typeof raw === "string" ? raw : "";
}

function getFormLocale(formData: FormData): Locale {
  const rawLocale = getStringField(formData, "locale");
  return isValidLocale(rawLocale) ? rawLocale : "ar";
}

export async function submitBookingRequestAction(
  _prevState: BookingFormState,
  formData: FormData,
): Promise<BookingFormState> {
  const locale = getFormLocale(formData);
  const dict = getDictionary(locale);

  const validation = validateBookingRequestInput(
    {
      requestType: formData.get("requestType"),
      patientName: formData.get("patientName"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      departmentId: formData.get("departmentId"),
      doctorId: formData.get("doctorId"),
      branchId: formData.get("branchId"),
      preferredPeriod: formData.get("preferredPeriod"),
      preferredDate: formData.get("preferredDate"),
    },
    locale,
  );

  if (!validation.valid) {
    return {
      status: "validation_error",
      errors: validation.errors,
      message: dict.booking.formValidationSummary,
    };
  }

  const unavailable: BookingFormState = {
    status: "source_unavailable",
    errors: {},
    message: dict.booking.formSourceUnavailableMessage,
  };

  const payload = await safeGetPayload();
  if (!payload) return unavailable;

  try {
    await payload.create({
      collection: "booking-requests",
      data: { ...validation.data, locale },
      depth: 0,
      overrideAccess: false,
    });
    return { status: "success", errors: {}, message: dict.booking.formSuccessMessage };
  } catch (error) {
    if (error instanceof BookingRequestValidationError) {
      refresh();
      return {
        status: "validation_error",
        errors: error.formErrors,
        message: dict.booking.formValidationSummary,
      };
    }
    return unavailable;
  }
}

export async function resolveWhatsAppAppointmentAction(formData: FormData): Promise<WhatsAppUrlResult> {
  const locale = getFormLocale(formData);
  const dict = getDictionary(locale);
  const messages = dict.booking.validation;
  const unavailable = { ok: false as const, reason: dict.states.sourceUnavailableBody };
  const departmentId = parseBookingSelectionId(formData.get("departmentId"));
  const doctorId = parseBookingSelectionId(formData.get("doctorId"));

  if (departmentId == null) {
    return { ok: false, reason: departmentId === null ? messages.departmentIneligible : messages.departmentRequired };
  }
  if (doctorId == null) {
    return { ok: false, reason: doctorId === null ? messages.doctorIneligible : messages.doctorRequired };
  }
  const preferredDate = formData.get("preferredDate");
  if (preferredDate !== null && typeof preferredDate !== "string") {
    return { ok: false, reason: messages.preferredDateInvalid };
  }

  const payload = await safeGetPayload();
  if (!payload) return unavailable;

  try {
    const [selection, site] = await Promise.all([
      checkBookingSelections(payload, { department: departmentId, doctor: doctorId }, locale),
      getSiteSettings(locale),
    ]);
    if (site.sourceUnavailable) return unavailable;

    const { department, doctor, errors } = selection;
    if (errors.departmentId) return { ok: false, reason: errors.departmentId };
    if (errors.doctorId) return { ok: false, reason: errors.doctorId };
    if (department?.whatsappAvailable === false) {
      return { ok: false, reason: messages.departmentWhatsappDisabled };
    }

    return buildWhatsAppAppointmentUrl({
      locale,
      phone: site.data?.whatsappAppointments,
      verified: site.data?.whatsappAppointmentsVerified === true,
      departmentName: department?.name,
      doctorName: doctor?.name,
      preferredPeriod: getStringField(formData, "preferredPeriod"),
      preferredDate,
    });
  } catch {
    return unavailable;
  }
}
