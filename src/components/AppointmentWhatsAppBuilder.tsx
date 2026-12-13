"use client";

import { useRouter } from "next/navigation";
import { useId, useState, useTransition } from "react";
import { resolveWhatsAppAppointmentAction } from "@/app/(frontend)/[locale]/booking/actions";
import { trackInteractionIntent } from "@/lib/analytics";
import {
  buildWhatsAppAppointmentMessage,
  isValidPhoneDigits,
  isValidPreferredPeriod,
  sanitizePhoneForWhatsApp,
  type PreferredPeriod,
} from "@/lib/booking";
import type { Dictionary, Locale } from "@/lib/i18n";

export interface BookingDepartmentOption {
  id: number;
  name: string;
  slug: string;
  whatsappAvailable: boolean;
}

export interface BookingDoctorOption {
  id: number;
  name: string;
  slug: string;
  departmentIds: number[];
  branchIds?: number[];
  acceptingBookingRequests: boolean;
}

interface AppointmentWhatsAppBuilderProps {
  locale: Locale;
  dict: Dictionary;
  whatsappPhone?: string | null;
  channelsVerified: boolean;
  departments: BookingDepartmentOption[];
  doctors: BookingDoctorOption[];
  lockedDepartmentSlug?: string;
  lockedDoctorSlug?: string;
  headingId?: string;
}

export function AppointmentWhatsAppBuilder({
  locale,
  dict,
  whatsappPhone,
  channelsVerified,
  departments,
  doctors,
  lockedDepartmentSlug,
  lockedDoctorSlug,
  headingId,
}: AppointmentWhatsAppBuilderProps) {
  const baseId = useId();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [handoffError, setHandoffError] = useState<string | null>(null);

  const lockedDoctor = doctors.find((doctor) => doctor.slug === lockedDoctorSlug);
  const availableDepartments = lockedDoctor
    ? departments.filter((dept) => lockedDoctor.departmentIds.includes(dept.id))
    : departments;
  const lockedDepartment = availableDepartments.find((dept) => dept.slug === lockedDepartmentSlug);

  const [selectedDepartmentSlug, setSelectedDepartmentSlug] = useState(
    () => lockedDepartment?.slug ?? availableDepartments[0]?.slug ?? "",
  );
  const [selectedDoctorSlug, setSelectedDoctorSlug] = useState("");
  const [preferredPeriod, setPreferredPeriod] = useState<PreferredPeriod | "">("");
  const [preferredDate, setPreferredDate] = useState("");

  const activeDepartment = lockedDepartment ?? availableDepartments.find(
    (dept) => dept.slug === selectedDepartmentSlug,
  );
  const eligibleDoctors = doctors.filter((doctor) =>
    doctor.acceptingBookingRequests &&
    activeDepartment !== undefined &&
    doctor.departmentIds.includes(activeDepartment.id),
  );
  const activeDoctor = eligibleDoctors.find(
    (doctor) => doctor.slug === (lockedDoctor?.slug ?? selectedDoctorSlug),
  );

  const validation = dict.booking.validation;
  const preview = buildWhatsAppAppointmentMessage({
    locale,
    departmentName: activeDepartment?.name,
    doctorName: activeDoctor?.name,
    preferredPeriod,
    preferredDate,
  });
  let disabledReason: string | undefined;
  if (!channelsVerified) {
    disabledReason = validation.unverifiedChannel;
  } else if (!isValidPhoneDigits(sanitizePhoneForWhatsApp(whatsappPhone))) {
    disabledReason = validation.invalidPhoneChannel;
  } else if (lockedDoctor && !lockedDoctor.acceptingBookingRequests) {
    disabledReason = dict.booking.doctorNotAcceptingNotice;
  } else if (activeDepartment && !activeDepartment.whatsappAvailable) {
    disabledReason = validation.departmentWhatsappDisabled;
  } else if (activeDepartment && eligibleDoctors.length === 0) {
    disabledReason = dict.booking.noEligibleDoctorsNotice;
  } else if (!preview.ok) {
    disabledReason = preview.reason;
  }

  const deptFieldId = `${baseId}-department`;
  const doctorFieldId = `${baseId}-doctor`;
  const periodFieldId = `${baseId}-period`;
  const dateFieldId = `${baseId}-date`;
  const statusId = `${baseId}-whatsapp-status`;
  const resolvedHeadingId = headingId ?? `${baseId}-heading`;
  const statusMessage = handoffError ?? disabledReason;

  return (
    <section aria-labelledby={resolvedHeadingId}>
      <h2 id={resolvedHeadingId}>{dict.booking.whatsappSectionHeading}</h2>
      <p>{dict.booking.whatsappSectionIntro}</p>

      <form
        onChange={() => setHandoffError(null)}
        onSubmit={(event) => {
          event.preventDefault();
          if (disabledReason || isPending) return;

          const formData = new FormData(event.currentTarget);
          startTransition(async () => {
            setHandoffError(null);
            try {
              const result = await resolveWhatsAppAppointmentAction(formData);
              if (!result.ok) {
                setHandoffError(result.reason);
                router.refresh();
                return;
              }
              trackInteractionIntent("appointment_whatsapp_click", locale);
              window.location.assign(result.url);
            } catch {
              setHandoffError(dict.states.sourceUnavailableBody);
            }
          });
        }}
      >
        <input type="hidden" name="locale" value={locale} />
        <input type="hidden" name="departmentId" value={activeDepartment?.id ?? ""} />
        <input type="hidden" name="doctorId" value={activeDoctor?.id ?? ""} />

        <fieldset disabled={isPending}>
          <legend>{dict.booking.whatsappSectionHeading}</legend>

          <div>
            <label htmlFor={deptFieldId}>{dict.booking.departmentLabel}</label>
            <select
              id={deptFieldId}
              value={activeDepartment?.slug ?? ""}
              disabled={Boolean(lockedDepartment)}
              required
              onChange={(event) => {
                setSelectedDepartmentSlug(event.target.value);
                setSelectedDoctorSlug("");
              }}
            >
              <option value="">{dict.booking.selectDepartment}</option>
              {availableDepartments.map((dept) => (
                <option key={dept.id} value={dept.slug}>{dept.name}</option>
              ))}
            </select>
            {lockedDepartment ? <p>{dict.booking.lockedDepartmentNote}</p> : null}
          </div>

          <div>
            <label htmlFor={doctorFieldId}>{dict.booking.doctorLabel}</label>
            {lockedDoctor ? (
              <>
                <select id={doctorFieldId} value={lockedDoctor.slug} disabled>
                  <option value={lockedDoctor.slug}>{lockedDoctor.name}</option>
                </select>
                <p>{dict.booking.lockedDoctorNote}</p>
              </>
            ) : (
              <select
                id={doctorFieldId}
                value={activeDoctor?.slug ?? ""}
                required
                onChange={(event) => setSelectedDoctorSlug(event.target.value)}
              >
                <option value="">{dict.booking.selectDoctor}</option>
                {eligibleDoctors.map((doctor) => (
                  <option key={doctor.id} value={doctor.slug}>{doctor.name}</option>
                ))}
              </select>
            )}
          </div>

          <div>
            <label htmlFor={periodFieldId}>{dict.booking.preferredPeriodLabel}</label>
            <select
              id={periodFieldId}
              name="preferredPeriod"
              value={preferredPeriod}
              required
              onChange={(event) => {
                const value = event.target.value;
                if (value === "" || isValidPreferredPeriod(value)) setPreferredPeriod(value);
              }}
            >
              <option value="">{dict.booking.selectPreferredPeriod}</option>
              <option value="morning">{dict.booking.periods.morning}</option>
              <option value="evening">{dict.booking.periods.evening}</option>
              <option value="any">{dict.booking.periods.any}</option>
            </select>
          </div>

          <div>
            <label htmlFor={dateFieldId}>{dict.booking.preferredDateLabel}</label>
            <input
              id={dateFieldId}
              name="preferredDate"
              type="date"
              value={preferredDate}
              onChange={(event) => setPreferredDate(event.target.value)}
            />
            <p>{dict.booking.timezoneNote}</p>
          </div>
        </fieldset>

        <p>{dict.booking.confirmationDisclaimer}</p>
        <p>{dict.booking.whatsappOpensNotice}</p>

        {preview.ok && !disabledReason ? (
          <output aria-label={dict.booking.whatsappPreviewLabel}>{preview.previewMessage}</output>
        ) : null}

        <p role="status" id={statusId}>
          {statusMessage ? `${dict.booking.whatsappDisabledNotice} ${statusMessage}` : null}
        </p>

        <p>
          <button
            type="submit"
            disabled={Boolean(disabledReason) || isPending}
            aria-describedby={statusMessage ? statusId : undefined}
          >
            {isPending ? dict.booking.submittingLabel : dict.booking.whatsappActionLabel}
          </button>
        </p>
      </form>
    </section>
  );
}
