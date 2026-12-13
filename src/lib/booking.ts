import { getDictionary, type Locale } from "./i18n";

export type PreferredPeriod = "morning" | "evening" | "any";
export type BookingRequestType = "appointment" | "inquiry";

export const VALID_PREFERRED_PERIODS: readonly PreferredPeriod[] = [
  "morning",
  "evening",
  "any",
] as const;

export function isValidPreferredPeriod(
  value: string | null | undefined,
): value is PreferredPeriod {
  return value === "morning" || value === "evening" || value === "any";
}

export function sanitizePhoneForWhatsApp(phone?: string | null): string {
  if (!phone || typeof phone !== "string") {
    return "";
  }
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("00") && digits.length > 4) {
    return digits.slice(2);
  }
  return digits;
}

export function isValidPhoneDigits(digits: string): boolean {
  return digits.length >= 7 && digits.length <= 15;
}

export function isValidCalendarDateString(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [yearStr, monthStr, dayStr] = value.split("-");
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  const parsed = new Date(`${value}T00:00:00Z`);
  return (
    year > 0 &&
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

export type WhatsAppUrlResult =
  | { ok: true; url: string; previewMessage: string }
  | { ok: false; reason: string };

export interface BuildWhatsAppAppointmentUrlParams {
  phone?: string | null;
  verified: boolean;
  locale: Locale;
  departmentName?: string | null;
  doctorName?: string | null;
  preferredPeriod?: string | null;
  preferredDate?: string | null;
}

export function buildWhatsAppAppointmentMessage({
  locale,
  departmentName,
  doctorName,
  preferredPeriod,
  preferredDate,
}: Omit<BuildWhatsAppAppointmentUrlParams, "phone" | "verified">):
  | { ok: true; previewMessage: string }
  | { ok: false; reason: string } {
  const dict = getDictionary(locale);

  const cleanDepartment = departmentName?.trim() ?? "";
  if (!cleanDepartment) {
    return { ok: false, reason: dict.booking.validation.departmentRequired };
  }

  const cleanDoctor = doctorName?.trim() ?? "";
  if (!cleanDoctor) {
    return { ok: false, reason: dict.booking.validation.doctorRequired };
  }

  if (!isValidPreferredPeriod(preferredPeriod)) {
    return { ok: false, reason: dict.booking.validation.preferredPeriodInvalid };
  }

  const cleanDate = preferredDate?.trim() ?? "";
  if (cleanDate && !isValidCalendarDateString(cleanDate)) {
    return { ok: false, reason: dict.booking.validation.preferredDateInvalid };
  }

  const periodLabel = dict.booking.periods[preferredPeriod];

  const lines: string[] =
    locale === "ar"
      ? [
          "مرحباً، أرغب في طلب موعد في مستشفى النخبة هايكير:",
          `- القسم: ${cleanDepartment}`,
          `- الطبيب: ${cleanDoctor}`,
          `- الفترة المفضلة: ${periodLabel}`,
          ...(cleanDate ? [`- التاريخ المفضل: ${cleanDate}`] : []),
          dict.booking.confirmationDisclaimer,
        ]
      : [
          "Hello, I would like to request an appointment at Hi-Care Elite Hospital:",
          `- Department: ${cleanDepartment}`,
          `- Doctor: ${cleanDoctor}`,
          `- Preferred Period: ${periodLabel}`,
          ...(cleanDate ? [`- Preferred Date: ${cleanDate}`] : []),
          dict.booking.confirmationDisclaimer,
        ];

  return { ok: true, previewMessage: lines.join("\n") };
}

export function buildWhatsAppAppointmentUrl({
  phone,
  verified,
  ...details
}: BuildWhatsAppAppointmentUrlParams): WhatsAppUrlResult {
  const dict = getDictionary(details.locale);
  if (!verified) {
    return { ok: false, reason: dict.booking.validation.unverifiedChannel };
  }

  const digits = sanitizePhoneForWhatsApp(phone);
  if (!isValidPhoneDigits(digits)) {
    return { ok: false, reason: dict.booking.validation.invalidPhoneChannel };
  }

  const message = buildWhatsAppAppointmentMessage(details);
  if (!message.ok) {
    return message;
  }

  return {
    ...message,
    url: `https://wa.me/${digits}?text=${encodeURIComponent(message.previewMessage)}`,
  };
}

export function buildWhatsAppInquiryUrl({
  phone,
  verified,
  locale,
}: {
  phone?: string | null;
  verified: boolean;
  locale: Locale;
}): WhatsAppUrlResult {
  const dict = getDictionary(locale);

  if (!verified) {
    return { ok: false, reason: dict.booking.validation.unverifiedChannel };
  }

  const digits = sanitizePhoneForWhatsApp(phone);
  if (!isValidPhoneDigits(digits)) {
    return { ok: false, reason: dict.booking.validation.invalidPhoneChannel };
  }

  const previewMessage =
    locale === "ar"
      ? "مرحباً، لدي استفسار عام لمستشفى النخبة هايكير."
      : "Hello, I have a general inquiry for Hi-Care Elite Hospital.";

  const url = `https://wa.me/${digits}?text=${encodeURIComponent(previewMessage)}`;
  return { ok: true, url, previewMessage };
}

export function buildWhatsAppEmergencyUrl({
  phone,
  verified,
  locale,
}: {
  phone?: string | null;
  verified: boolean;
  locale: Locale;
}): WhatsAppUrlResult {
  const dict = getDictionary(locale);

  if (!verified) {
    return { ok: false, reason: dict.booking.validation.unverifiedChannel };
  }

  const digits = sanitizePhoneForWhatsApp(phone);
  if (!isValidPhoneDigits(digits)) {
    return { ok: false, reason: dict.booking.validation.invalidPhoneChannel };
  }

  const previewMessage =
    locale === "ar"
      ? "مرحباً، أحتاج إلى إرشادات الطوارئ العاجلة من مستشفى النخبة هايكير."
      : "Hello, I need urgent emergency guidance from Hi-Care Elite Hospital.";

  const url = `https://wa.me/${digits}?text=${encodeURIComponent(previewMessage)}`;
  return { ok: true, url, previewMessage };
}

export function buildEmergencyTelHref({
  phone,
  verified,
}: {
  phone?: string | null;
  verified: boolean;
}): string | null {
  if (!verified) {
    return null;
  }

  const digits = sanitizePhoneForWhatsApp(phone);
  if (!isValidPhoneDigits(digits)) {
    return null;
  }

  return `tel:+${digits}`;
}

export interface BookingRequestInput {
  requestType?: unknown;
  patientName?: unknown;
  phone?: unknown;
  email?: unknown;
  departmentId?: unknown;
  doctorId?: unknown;
  branchId?: unknown;
  preferredPeriod?: unknown;
  preferredDate?: unknown;
}

export type BookingValidationField =
  | "requestType"
  | "patientName"
  | "phone"
  | "email"
  | "departmentId"
  | "doctorId"
  | "branchId"
  | "preferredPeriod"
  | "preferredDate";

export type BookingValidationErrors = Partial<
  Record<BookingValidationField, string>
>;

export interface SanitizedBookingRequestInput {
  requestType: BookingRequestType;
  patientName: string;
  phone: string;
  email?: string;
  department?: number;
  doctor?: number;
  branch?: number;
  preferredPeriod?: PreferredPeriod;
  preferredDate?: string;
}

export type BookingValidationResult =
  | {
      valid: true;
      errors: BookingValidationErrors;
      data: SanitizedBookingRequestInput;
    }
  | {
      valid: false;
      errors: BookingValidationErrors;
    };

function trimString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function parseBookingSelectionId(value: unknown): number | null | undefined {
  if (value === null || value === undefined || value === "") {
    return undefined;
  }

  const parsed = typeof value === "number"
    ? value
    : typeof value === "string" && /^[1-9]\d*$/.test(value)
      ? Number(value)
      : NaN;

  // Booking relationships refer to PostgreSQL serial IDs.
  return Number.isInteger(parsed) && parsed > 0 && parsed <= 2147483647 ? parsed : null;
}

export function validateBookingRequestInput(
  input: BookingRequestInput,
  locale: Locale,
): BookingValidationResult {
  const dict = getDictionary(locale);
  const errors: BookingValidationErrors = {};

  const requestTypeRaw = trimString(input.requestType);
  if (requestTypeRaw !== "appointment" && requestTypeRaw !== "inquiry") {
    errors.requestType = dict.booking.validation.requestTypeInvalid;
  }
  const requestType: BookingRequestType =
    requestTypeRaw === "inquiry" ? "inquiry" : "appointment";

  const patientName = trimString(input.patientName);
  if (!patientName) {
    errors.patientName = dict.booking.validation.patientNameRequired;
  } else if (patientName.length < 2) {
    errors.patientName = dict.booking.validation.patientNameTooShort;
  } else if (patientName.length > BOOKING_NAME_MAX_LENGTH || /[\r\n]/.test(patientName)) {
    errors.patientName = dict.booking.validation.patientNameInvalid;
  }

  const rawPhone = trimString(input.phone);
  const phone = rawPhone.replace(/[٠-٩۰-۹]/g, (digit) =>
    String(digit.charCodeAt(0) % 16),
  );
  const phoneDigits = sanitizePhoneForWhatsApp(phone);
  if (!rawPhone) {
    errors.phone = dict.booking.validation.phoneRequired;
  } else if (
    phone.length > BOOKING_PHONE_MAX_LENGTH ||
    !/^\+?[\d ()-]+$/.test(phone) ||
    !isValidPhoneDigits(phoneDigits)
  ) {
    errors.phone = dict.booking.validation.phoneInvalid;
  }

  const email = trimString(input.email);
  if (
    (input.email != null && typeof input.email !== "string") ||
    (email && (email.length > BOOKING_EMAIL_MAX_LENGTH || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)))
  ) {
    errors.email = dict.booking.validation.emailInvalid;
  }

  const department = parseBookingSelectionId(input.departmentId);
  const doctor = parseBookingSelectionId(input.doctorId);
  const branch = parseBookingSelectionId(input.branchId);

  if (department === null) {
    errors.departmentId = dict.booking.validation.departmentIneligible;
  } else if (department === undefined && requestTypeRaw === "appointment") {
    errors.departmentId = dict.booking.validation.departmentRequired;
  }
  if (doctor === null) {
    errors.doctorId = dict.booking.validation.doctorIneligible;
  } else if (doctor === undefined && requestTypeRaw === "appointment") {
    errors.doctorId = dict.booking.validation.doctorRequired;
  }
  if (branch === null) {
    errors.branchId = dict.booking.validation.branchIneligible;
  }

  const preferredPeriodRaw = trimString(input.preferredPeriod);
  let preferredPeriod: PreferredPeriod | undefined;
  if (requestType === "appointment") {
    if (!preferredPeriodRaw) {
      errors.preferredPeriod = dict.booking.validation.preferredPeriodRequired;
    } else if (!isValidPreferredPeriod(preferredPeriodRaw)) {
      errors.preferredPeriod = dict.booking.validation.preferredPeriodInvalid;
    } else {
      preferredPeriod = preferredPeriodRaw;
    }
  }

  const preferredDate = requestType === "appointment" ? trimString(input.preferredDate) : "";
  if (requestType === "appointment" && (
    (input.preferredDate != null && typeof input.preferredDate !== "string") ||
    (preferredDate && !isValidCalendarDateString(preferredDate))
  )) {
    errors.preferredDate = dict.booking.validation.preferredDateInvalid;
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: {
      requestType,
      patientName,
      phone,
      email: email || undefined,
      department: department ?? undefined,
      doctor: doctor ?? undefined,
      branch: branch ?? undefined,
      preferredPeriod,
      preferredDate: preferredDate || undefined,
    },
  };
}

export const BOOKING_NAME_MAX_LENGTH = 120;
export const BOOKING_PHONE_MAX_LENGTH = 32;
export const BOOKING_EMAIL_MAX_LENGTH = 254;
